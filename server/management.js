import { certificateFileId } from './certificate-evidence.js';
import { randomBytes, randomUUID } from "node:crypto";
import { pool, transaction } from "./db.js";
import { body, currentUser, digest, fail } from "./auth.js";
import { isAllowedOrigin } from "./origin.js";
import { decision } from "./decisions.js";
import { closeEnquiryWithoutReply, deleteEnquiry, listEnquiryReplies, sendEnquiryReply } from "./enquiry-reply.js";
import { adminProfile, saveAdminProfile } from "./admin-profile.js";
import { setTrainerControl } from "./trainer-controls.js";
import { recordTypes } from "../shared/admin-records.js";
import { adminRecordQuery } from "./admin-record-filters.js";
import { contactSettings, saveContactSettings } from "./contact-settings.js";
import {
    subscriberAuditTable,
    subscriberPool,
    subscriberTransaction,
} from "./subscriber-db.js";
import {
    audienceQuery,
    subscriberCsv,
    syncBrevo,
} from "./subscriber-export.js";
import { finalHours, lastCallHours, reminderSettings } from "./reminders.js";

function validUrl(value) {
    if (!value) return;
    try {
        const u = new URL(value);
        if (!["http:", "https:"].includes(u.protocol)) throw new Error();
    } catch {
        fail("Links must be valid HTTP or HTTPS URLs");
    }
}
function resourceUrl(value) {
    if (!value) return;
    if (/^\/api\/files\/[a-f0-9-]{36}$/.test(value)) return;
    validUrl(value);
}
export async function managementHandler(req, res, url, send) {
    const user = await currentUser(req);
    if (user?.role !== "admin") fail("Admin access required", user ? 403 : 401);
    if (req.method === "POST" && !isAllowedOrigin(req.headers.origin)) {
        fail("Origin not allowed", 403);
    }
    if (url.pathname === "/api/admin/contact-settings") {
        if (req.method === "GET") return send(res, 200, await contactSettings(pool));
        if (req.method === "POST") return send(res, 200, await saveContactSettings(pool, await body(req), user.id));
        fail("Method not allowed", 405);
    }
    if (
        url.pathname === "/api/admin/subscribers/export" && req.method === "GET"
    ) {
        const admin = url.searchParams.get("records") === "1";
        const rows =
            (await subscriberPool.query(
                admin
                    ? adminRecordQuery("subscribers", "subscribers", url.searchParams, { exportAll: true })
                    : audienceQuery(Object.fromEntries(url.searchParams)),
            )).rows;
        res.writeHead(200, {
            "Content-Type": "text/csv; charset=utf-8",
            "Content-Disposition": admin ? 'attachment; filename="subscriber-records.csv"' : 'attachment; filename="get-updated-brevo.csv"',
            "Cache-Control": "no-store",
        });
        return res.end(subscriberCsv(rows, { admin }));
    }
    if (
        url.pathname === "/api/admin/subscribers/sync" && req.method === "POST"
    ) {
        const rows =
            (await subscriberPool.query(audienceQuery(await body(req)))).rows;
        const suppressed =
            (await subscriberPool.query(
                "SELECT email FROM subscribers WHERE unsubscribed_at IS NOT NULL",
            )).rows;
        return send(res, 200, await syncBrevo(rows, suppressed));
    }
    if (
        url.pathname === "/api/admin/subscribers/reminders" &&
        req.method === "GET"
    ) {
        const deliveries =
            (await subscriberPool.query(
                "SELECT activity_id,starts_at,stage,status,attempts,attempted_at,sent_at,provider_message_id,error FROM reminder_deliveries ORDER BY attempted_at DESC LIMIT 50",
            )).rows;
        const settings = reminderSettings();
        return send(res, 200, {
            enabled: process.env.REMINDERS_ENABLED === "true",
            leadHours: settings.hours,
            lastCallHours: settings.lastCall ? lastCallHours : null,
            finalHours,
            deliveries,
        });
    }
    if (url.pathname === "/api/admin/invitations" && req.method === "POST") {
        const data = await body(req);
        const email = String(data.email || "").trim().toLowerCase();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            fail("Enter a valid administrator email");
        }
        const token = randomBytes(32).toString("hex");
        await transaction(async (db) => {
            await db.query(
                "INSERT INTO admin_invitations(email,token_hash,created_by) VALUES($1,$2,$3)",
                [email, digest(token), user.id],
            );
            await decision(
                db,
                user,
                "admin_invitations",
                email,
                "created",
                "Internal administrator invitation issued",
            );
        }, user.id);
        return send(res, 201, {
            link: `${
                process.env.APP_BASE_URL || "http://localhost:5173"
            }/admin/signup?invitation=${token}`,
        });
    }
    // Users page: turn a trainer's sign-in on or off without touching anything else.
    if (url.pathname === "/api/admin/users/sign-in" && req.method === "POST") {
        const data = await body(req);
        if (typeof data?.enabled !== "boolean") fail("Choose enabled or disabled");
        await transaction(async (db) => {
            const old = (await db.query("SELECT id,role,enabled FROM users WHERE id=$1 FOR UPDATE", [data.id])).rows[0];
            if (!old) fail("Account not found", 404);
            if (old.role !== "trainer") fail("Admin accounts cannot be changed from the Users page", 403);
            await db.query("UPDATE users SET enabled=$2 WHERE id=$1", [data.id, data.enabled]);
            if (!data.enabled) await db.query("DELETE FROM sessions WHERE user_id=$1", [data.id]);
            await decision(db, user, "users", data.id, data.enabled ? "enabled" : "disabled", data.enabled ? "Sign-in allowed" : "Sign-in turned off", String(old.enabled), String(data.enabled));
        }, user.id);
        return send(res, 200, { ok: true });
    }
    if (url.pathname === "/api/admin/users" && req.method === "POST") {
        const data = await body(req);
        await transaction(async (db) => {
            // Serialize admin access changes to protect the last enabled administrator.
            await db.query(
                "SELECT id FROM users WHERE role='admin' ORDER BY id FOR UPDATE",
            );
            const old =
                (await db.query("SELECT * FROM users WHERE id=$1 FOR UPDATE", [
                    data.id,
                ])).rows[0];
            if (!old) fail("Account not found", 404);
            if (old.role !== "trainer") {
                fail(
                    "Admin accounts cannot be changed from the Users page",
                    403,
                );
            }
            if (typeof data.enabled !== "boolean") {
                fail("Choose enabled or disabled");
            }
            await db.query("UPDATE users SET enabled=$2 WHERE id=$1", [
                data.id,
                data.enabled,
            ]);
            if (!data.enabled) {
                await db.query("DELETE FROM sessions WHERE user_id=$1", [
                    data.id,
                ]);
            }
            if (old.role === "trainer") {
                if (
                    !["pending", "certified", "suspended"].includes(
                        data.certifiedStatus,
                    )
                ) fail("Invalid certification status");
                if (
                    data.certifiedStatus === "certified" &&
                    !data.certificateRef?.trim()
                ) fail("Official certificate reference is required");
                await db.query(
                    "UPDATE trainer_profiles SET certified_status=$2,certificate_ref=$3 WHERE id=$1",
                    [
                        data.id,
                        data.certifiedStatus,
                        data.certificateRef?.trim() || null,
                    ],
                );
                if (data.certificateEvidenceUrl !== undefined) {
                    const fileId = await certificateFileId(db, user, data.certificateEvidenceUrl);
                    await db.query('UPDATE trainer_profiles SET certificate_file_id=$2 WHERE id=$1', [data.id, fileId]);
                }
                const details = (await db.query('SELECT * FROM trainer_profiles WHERE id=$1 FOR UPDATE', [data.id])).rows[0];
                data.assessmentResult ??= details.assessment_result;
                if (data.healthcareProfessional === undefined) data.healthcareProfessional = details.healthcare_professional;
                data.independentTeachingScope ??= details.independent_teaching_scope;
                if (typeof data.assessmentResult !== 'string' || data.assessmentResult.length > 5000 || ![true, false, null].includes(data.healthcareProfessional) || typeof data.independentTeachingScope !== 'string' || data.independentTeachingScope.length > 5000) fail('Enter valid trainer assessment and professional details');
                await db.query('UPDATE trainer_profiles SET assessment_result=$2,healthcare_professional=$3,independent_teaching_scope=$4 WHERE id=$1', [data.id, data.assessmentResult.trim(), data.healthcareProfessional, data.independentTeachingScope.trim()]);
                                data.assessmentStatus ??= details.assessment_status;
                if (!['not_assessed', 'completed', 'pass', 'independent', 'unsuccessful'].includes(data.assessmentStatus)) fail('Choose a valid assessment status');
                await db.query('UPDATE trainer_profiles SET assessment_status=$2,revision=revision+1 WHERE id=$1', [data.id, data.assessmentStatus]);
                if (data.certifiedStatus !== "certified") {
                    await db.query("DELETE FROM sessions WHERE user_id=$1", [
                        data.id,
                    ]);
                }
            }
            await decision(
                db,
                user,
                "users",
                data.id,
                data.enabled ? "enabled" : "disabled",
                data.comment || "",
                String(old.enabled),
                String(data.enabled),
            );
        }, user.id);
        return send(res, 200, { ok: true });
    }
    if (
        url.pathname === "/api/admin/enquiry-notification-retry" &&
        req.method === "POST"
    ) {
        const data = await body(req);
        await transaction(async (db) => {
            const result = await db.query(
                "UPDATE enquiries SET notification_status='pending',notification_error=NULL WHERE id=$1 AND notification_status='failed' RETURNING id",
                [data.id],
            );
            if (!result.rowCount) {
                fail(
                    "Only confirmed failed deliveries can be retried. Check Brevo logs for uncertain deliveries.",
                );
            }
            await decision(
                db,
                user,
                "enquiries",
                data.id,
                "notification retry",
                "Admin requested another email delivery attempt",
            );
        }, user.id);
        return send(res, 200, { ok: true });
    }
    if (url.pathname === "/api/admin/trainer-controls" && req.method === "POST") {
        const data = await body(req);
        return send(res, 200, await setTrainerControl({ user, id: data?.id, control: data?.control, value: data?.value }));
    }
    if (url.pathname === "/api/admin/profile") {
        if (req.method === "GET") return send(res, 200, await adminProfile(user));
        if (req.method === "POST") return send(res, 200, await saveAdminProfile({ user, data: await body(req) }));
        fail("Method not allowed", 405);
    }
    if (url.pathname === "/api/admin/enquiry-reply" && req.method === "POST") {
        const data = await body(req);
        return send(res, 200, await sendEnquiryReply({ user, id: data?.id, message: data?.message }));
    }
    if (url.pathname === "/api/admin/enquiry-delete" && req.method === "POST") {
        const data = await body(req);
        return send(res, 200, await deleteEnquiry({ user, id: data?.id }));
    }
    if (url.pathname === "/api/admin/enquiry-close" && req.method === "POST") {
        const data = await body(req);
        return send(res, 200, await closeEnquiryWithoutReply({ user, id: data?.id, reason: data?.reason }));
    }
    if (url.pathname === "/api/admin/enquiry-replies" && req.method === "GET") {
        return send(res, 200, await listEnquiryReplies(url.searchParams.get("id")));
    }
    if (url.pathname === "/api/admin/enquiry-history" && req.method === "GET") {
        const id = url.searchParams.get("id");
        if (!/^[a-f0-9-]{36}$/i.test(id || "")) {
            fail("Invalid enquiry reference");
        }
        return send(
            res,
            200,
            (await pool.query(
                "SELECT changed_at,decision,admin_comment,from_status,to_status FROM audit_log WHERE entity='enquiries' AND record_id=$1 AND operation='DECISION' ORDER BY changed_at DESC",
                [id],
            )).rows,
        );
    }
    const kind = url.pathname.split("/")[4];
    const config = recordTypes[kind];
    if (!config || url.pathname !== `/api/admin/records/${kind}`) {
        fail("Not found", 404);
    }
    const recordsPool = kind === "subscribers" ? subscriberPool : pool;
    const recordsTransaction = kind === "subscribers"
        ? subscriberTransaction
        : transaction;
    if (req.method === "GET") {
        if (kind === "organisations" && url.searchParams.get("choices") === "1") {
            const { rows } = await recordsPool.query("SELECT id,name FROM organisations ORDER BY name,id");
            return send(res, 200, rows);
        }
        return send(
            res,
            200,
            (await recordsPool.query(
                adminRecordQuery(kind, config.table, url.searchParams),
            )).rows,
        );
    }
    if (req.method !== "POST") fail("Method not allowed", 405);
    const data = await body(req);
    const id = data.id || randomUUID();
    await recordsTransaction(async (db) => {
        const old =
            (await db.query(
                `SELECT * FROM ${config.table} WHERE id=$1 FOR UPDATE`,
                [id],
            )).rows[0];
        if (config.readonlyCreate && !old) {
            fail(config.table === "subscribers" ? "Subscribers are added when people sign up on the website" : "Enquiries are created through the contact form");
        }
        if (data.remove) {
            if (!old) fail("Record not found", 404);
            if (
                ![
                    "organisations",
                    "directory_services",
                    "learning_resources",
                    "faqs",
                    "content_pages",
                ].includes(kind) || old.publication_status === "published" ||
                old.review_status === "archived"
            ) fail("Unpublish and archive this record to retain its history");
            if (
                (await db.query(
                    "SELECT 1 FROM audit_log WHERE entity=$1 AND record_id=$2 AND operation='DECISION' AND decision='published'",
                    [kind, id],
                )).rowCount
            ) fail("Previously published records must be archived");
            if (kind === "organisations" && (await db.query(
                "SELECT 1 FROM directory_services WHERE organisation_id=$1 LIMIT 1", [id],
            )).rowCount) fail("This organisation has service listings. Archive the organisation to retain them.");
            await db.query(`DELETE FROM ${config.table} WHERE id=$1`, [id]);
            await decision(
                db,
                user,
                kind,
                id,
                "deleted",
                data.comment || "Removed unpublished draft",
            );
            return;
        }
        const values = {};
        for (const [name, label, type, required] of config.fields) {
            let v = data.values?.[name];
            if (v === undefined) v = old?.[name];
            if (type === "checkbox") v = !!v;
            else if (type === "array") {
                if (!Array.isArray(v)) fail(label + " must be a list");
                v = v.map((x) => String(x).trim()).filter(Boolean);
            } else if (name === "body") {
                v = typeof v === "object" ? v : { text: String(v || "") };
                if (!v?.text?.trim()) fail("Content is required");
            } else {
                if (v !== null && v !== undefined && typeof v !== "string") {
                    fail(label + " must be text");
                }
                v = String(v || "").trim();
                if (required && !v) fail(label + " is required");
                if (Array.isArray(type) && !type.includes(v)) {
                    fail("Choose a valid " + label);
                }
                if (type === "url") {
                    if (kind === "learning_resources") resourceUrl(v);
                    else validUrl(v);
                }
                if (
                    type === "email" && v &&
                    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
                ) fail("Enter a valid email");
                if (type === "date" || type === "datetime-local") {
                    if (v && Number.isNaN(Date.parse(v))) {
                        fail("Enter a valid " + label);
                    }
                    if (
                        v && type === "datetime-local" &&
                        !/(Z|[+-]\d\d:\d\d)$/.test(v)
                    ) v += "+08:00";
                }
                if (
                    !v &&
                    (name.endsWith("_at") || name === "activity_id" ||
                        name.endsWith("_date"))
                ) v = null;
            }
            values[name] = v;
        }
        if (kind === "directory_services") {
            if (!/^[a-f\d]{8}(?:-[a-f\d]{4}){3}-[a-f\d]{12}$/i.test(values.organisation_id) ||
                !(await db.query("SELECT 1 FROM organisations WHERE id=$1 FOR KEY SHARE", [values.organisation_id])).rowCount) {
                fail("Choose an existing organisation");
            }
            values.group_type = values.category === "support-group" ? values.group_type || null : null;
        }
        if ("review_status" in values) {
            if (values.review_status === "archived") {
                values.publication_status = "unpublished";
            }
            if (
                values.review_status === "current" && !values.last_reviewed_at
            ) fail("A current record needs a last-reviewed date");
            if (values.publication_status === "published") {
                if (!values.source || !values.last_reviewed_at) {
                    fail(
                        "Verify source and last-reviewed date before publishing",
                    );
                }
                if (
                    kind === "content_pages" &&
                    values.slug?.startsWith("about-") &&
                    (values.review_status !== "current" || !values.reviewer)
                ) {
                    fail(
                        "Record the RCBC approver and mark the text as reviewed before publishing",
                    );
                }
                if (
                    kind === "learning_resources" &&
                    (!values.copyright_permission ||
                        (!values.url && !(values.resource_type === "Q&A" && values.qa_folder)))
                ) {
                    fail(
                        "Permission evidence is required. Published Q&A may use a Grouped Q&A folder instead of an external link, or provide an uploaded file or HTTPS URL.",
                    );
                }
                if(kind==='learning_resources'){
                    if(!values.activity_id)fail('Choose the original webinar or event this material belongs to.');
                    const activity=(await db.query("SELECT id,content_approval_status,title FROM activities WHERE id=$1",[values.activity_id])).rows[0];
                    if(!activity)fail('The linked activity was not found.');
                    if(activity.content_approval_status!=='approved')fail('Complete publication review for the linked activity (“'+activity.title+'”) under Publication & webinar library before publishing this resource.');
                    if(!(await db.query('SELECT id FROM activities WHERE id=$1 AND published_at IS NOT NULL',[values.activity_id])).rows[0])fail('The linked activity must have a publication date before this resource can go public.');
                    if(values.review_status!=='current'){
                        if(!values.last_reviewed_at)fail('Add a last-reviewed date before publishing.');
                        values.review_status='current';
                    }
                }
            }
            if (!["faqs", "directory_services"].includes(kind)) {
                values.status = values.review_status === "archived"
                    ? "archived"
                    : values.publication_status === "published"
                    ? "published"
                    : kind === "organisations"
                    ? "verified"
                    : "approved";
            }
        }
        if (
            kind === "subscribers" &&
            (!values.consent_at || !values.name || !values.city ||
                !values.state)
        ) fail("Name, locality and opt-in consent evidence are required");
        if (kind === "subscribers" && !values.country && (!old || old.country)) fail("Country is required");
        if (kind === "enquiries") {
            if (values.status !== "new" && !values.admin_comment?.trim()) {
                fail(
                    "Add a follow-up note before marking an enquiry in progress or responded",
                );
            }
            if (values.status === "follow-up" && old.status !== "follow-up") {
                values.followed_up_at = new Date().toISOString();
            }
            if (values.status === "closed" && old.status !== "closed") {
                values.closed_at = new Date().toISOString();
            }
            if (values.status !== "closed") values.closed_at = null;
        }
        const names = Object.keys(values);
        const params = [
            id,
            ...names.map((k) =>
                k === "body" ? JSON.stringify(values[k]) : values[k]
            ),
        ];
        const sql = old
            ? `UPDATE ${config.table} SET ${
                names.map((n, i) => `${n}=$${i + 2}`).join(",")
            } WHERE id=$1`
            : `INSERT INTO ${config.table}(id,${names.join(",")}) VALUES(${
                params.map((_, i) => "$" + (i + 1)).join(",")
            })`;
        await db.query(sql, params);
        const action = values.review_status === "archived"
            ? "archived"
            : values.publication_status === "published"
            ? "published"
            : old?.publication_status === "published"
            ? "unpublished"
            : kind === "subscribers" && values.unsubscribed_at
            ? "unsubscribed"
            : kind === "dcs_certificates" && values.status === "revoked"
            ? "revoked"
            : "corrected";
        await decision(
            db,
            user,
            kind,
            id,
            action,
            values.admin_comment || "",
            old?.review_status || old?.status || null,
            values.review_status || values.status || null,
            kind === "subscribers" ? subscriberAuditTable : "audit_log",
        );
    }, user.id);
    return send(res, 200, { ok: true, id });
}
