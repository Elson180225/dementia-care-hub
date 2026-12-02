import { useCallback, useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from 'react-router-dom';
import { api, useTrainer } from "../../trainer-portal/TrainerContext";
import UploadField from "../../trainer-portal/UploadField";
import { Field, describe } from "../../trainer-portal/ui";
import { enquiryStatuses, enquiryTypes } from '../../../shared/enquiry.js';
import { serviceCategories } from '../../../shared/directory.js';
import { recordTypes } from "../../../shared/admin-records.js";
import { qaFolderCatalog, qaFolders } from "../../../shared/qa-folder-catalog.js";
import EmailInventory from '../EmailInventory';
import EnquiryReply from '../EnquiryReply';

// Fields always shown in "Basic info" (besides required ones); the rest of the
// optional fields are folded under "More options" to keep forms short.
const KEY_FIELDS = {
  learning_resources: ["title", "resource_type", "activity_id", "qa_folder", "url", "language"],
  directory_services: ["organisation_id", "category", "service_type", "city", "group_type"],
  organisations: ["name", "category", "city", "phone", "email"],
  dcs_certificates: ["programme", "status"],
  enquiries: ["status", "admin_comment"],
  faqs: ["category"],
};
// Short forms: only these fields are shown. Source and review details are
// filled in automatically when the item is saved (see simpleDefaults).
const SIMPLE_FORMS = {
  faqs: ["question", "answer", "publication_status"],
  organisations: ["is_example", "name", "category", "address", "city", "phone", "email", "website", "publication_status"],
  directory_services: ["organisation_id", "category", "service_type", "group_type", "description", "city", "languages", "opening_hours", "eligibility", "fees", "accepting_volunteers", "volunteer_details", "publication_status"],
};
function simpleDefaults(kind, values) {
  const out = { ...values };
  if (kind === "faqs" && !out.slug) {
    const base = String(out.question || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60) || "faq";
    out.slug = `${base}-${Date.now().toString(36)}`;
  }
  if (!out.language) out.language = "English";
  if (out.publication_status === "published") {
    out.source = out.source || "RCBC (entered in admin)";
    out.review_status = "current";
    out.last_reviewed_at = nowLocal();
    if (!out.next_review_at) out.next_review_at = toLocal(new Date(Date.now() + 365 * 86400000), "datetime-local");
  }
  return out;
}
// Where each type of item appears on the public website (shown under "Show").
const WHERE_SHOWN = {
  learning_resources: { text: "Education & Events → Online Education, under \"Approved Learning Material\". Resources whose topic is a caregiver code also appear in Caregiver Support. Only items set to Published (and reviewed as current) are shown.", link: "/learn-events/online-education" },
  faqs: { text: "Understanding Dementia → Frequently asked questions. All of the site's FAQs are listed here; edit, add or unpublish them and the page follows. Only FAQs set to Published are shown.", link: "/understand-dementia#understand-faq" },
  content_pages: { text: "Depends on the slug: about-… sections on About the Project, caregiver-… topics in Caregiver Support, advance-planning in Find Help & Support, home as \"Project updates\" on the Home page, and understand-dementia at the top of Understanding Dementia. Only Published items are shown.", link: "/about" },
  dcs_certificates: { text: "Not shown on the public website. This is the older certificate list; use Copy to registry to make a certificate searchable and verifiable in the DCS Training & Certification Registry." },
  organisations: { text: "Each organisation and the services it offers. Published services appear on Support Services and the Resource Finder; services in the Support group category also appear on Caregiver Support → Support groups.", link: "/find-help/resource-finder" },
  directory_services: { text: "Find Help & Support → Support Services, Support Groups (for support-group services) and the Resource Finder, once Published and linked to an organisation.", link: "/find-help/support-services" },
};
// Longer text shown in its own "Details" section.
const DESCRIPTION_FIELDS = ["description", "body", "answer", "address"];

const CAREGIVER_SECTIONS = Object.fromEntries([['home-safety','Home Safety'],['daily-care','Daily Care'],['communication','Communication'],['behaviour','Changes in Behaviour'],['activities','Activities at Home']].map(([id,title])=>['caregiver-guidance-'+id,title]).concat(['Caregiver Stress','Caregiver Burden','Emotional Wellbeing','Resilience','How Am I Coping','Rest and Support'].map((title,i)=>['caregiver-wellbeing-'+(i+1),title]),['Understanding Dementia as a Family','Family Communication','Shared Caregiving','Primary Caregiver','Family Care Planning','Family Relationships'].map((title,i)=>['caregiver-family-'+(i+1),title])));
const ABOUT_SECTIONS = { overview: 'About the project', mission: 'Mission and vision', objectives: 'Objectives', 'phase-1': 'Phase 1', 'phase-2': 'Phase 2', organiser: 'Organiser', partner: 'Partner roles', advisors: 'Advisors', supported: 'Supporting organisations', acknowledgements: 'Our thanks' };
const ADVANCE_PLANNING = {
  slug: "advance-planning",
  title: "Advance Planning",
};
const enquiryStatus = value => enquiryStatuses[value] || value;
const modules = {
  website: { title: 'Content & Resources', kinds: ['learning_resources', 'faqs', 'content_pages', 'dcs_certificates'] },
  directory: { title: 'Directory Management', kinds: ['organisations'] },
  communications: { title: 'Enquiries & Subscribers', kinds: ['enquiries', 'subscribers'] },
};
const legacyEnquiryTypes = ['Education & Events', 'Collaboration', 'Website & Resources', 'Others'];
const subscriberLocality = Object.entries({ country: 'Country', state: 'State / Province / Region', city: 'City / Town' });
const reviewStatuses = { published: 'Published', unpublished: 'Unpublished', 'needs review': 'Needs review', current: 'Current', archived: 'Archived' };

const localityHelp = {
  country: 'Enter the country. Example: Malaysia.',
  state: 'Enter the state, province or region. Example: Sarawak.',
  city: 'Enter the city or town. Example: Kuching.',
};

const recordHelp = {
  ...localityHelp,
  name: 'Enter the name as it appears in the record.',
  address: 'Enter the street address, including the building or unit number if applicable.',
  postcode: 'Enter the postal code for this address. Example: 93000.',
  contact_name: 'Enter the name of the person responsible for enquiries.',
  phone: 'Enter the contact number, including its country code. Example: +60 12 345 6789.',
  organisation_id: 'Choose the organisation that provides this service.',
  category: 'Choose the category that best describes this service.',
  service_type: 'Enter the name of the service provided. Example: Caregiver support group.',
  description: 'Briefly describe what this listing offers.',
  group_type: 'Choose the type of group, if this listing is for a group.',
  languages: 'Enter each language in which the service is available on its own line.',
  opening_hours: 'Enter the days and times the service is available. Example: Monday to Friday, 9 am to 5 pm.',
  eligibility: 'Describe who can use the service and any eligibility requirements.',
  fees: 'Enter the fee or indicate that the service is free.',
  volunteer_details: 'Describe how volunteers can get involved and any requirements.',
  source: 'Identify the source used to verify the record. Paste its web address in Source URL, if available.',
  language: 'Enter the language used in this record. Example: English.',
  last_reviewed_at: 'Enter when the record was last reviewed, in Malaysia time (UTC+8).',
  next_review_at: 'Enter when the record is due for its next review, in Malaysia time (UTC+8).',
  review_status: 'Choose Needs review, Current or Archived based on the state of the review.',
  publication_status: 'Choose Published to show the approved record on the website, or Unpublished to keep it hidden.',
  admin_comment: 'Record internal notes about this record or its review.',
  resource_type: 'Choose the format of the resource, such as a guide, recording or slides.',
  topic: 'Enter the topic this resource covers. Use the assigned topic key for a Caregiver Support resource.',
  audience: 'Enter who the resource is intended for. Example: Family caregivers.',
  copyright_permission: 'Record the licence, permission or other evidence that allows publication.',
  title: 'Enter the title readers should see.',
  slug: 'Enter the stable identifier for this item. Use lowercase words separated by hyphens.',
  question: 'Enter the question as readers would ask it.',
  answer: 'Enter the answer that will appear with the question.',
  body: 'Enter the approved page content as plain text.',
  reviewer: 'Enter the name of the person who reviewed the page.',
  consent_version: 'Enter the version of the subscription notice the person accepted or a reference to the consent evidence.',
  consent_at: 'Enter when the person agreed to receive updates, in Malaysia time (UTC+8).',
  confirmed_at: 'Enter when the subscription was confirmed, in Malaysia time (UTC+8).',
  unsubscribed_at: 'Enter when the person unsubscribed, in Malaysia time (UTC+8). Leave blank for an active subscriber.',
  provider_reference: 'Enter the reference assigned to this subscriber by the email platform, if available.',
  certificate_ref: 'Enter the reference exactly as printed on the certificate.',
  recipient_name: 'Enter the recipient’s name exactly as printed on the certificate.',
  programme: 'Choose the programme for which the certificate was issued.',
  issuer: 'Enter the organisation that issued the certificate.',
  issued_at: 'Enter the issue date printed on the certificate.',
  completion_date: 'Enter the date the recipient completed the training.',
  training_location: 'Enter where the training was held. Example: Kuching.',
  activity_id: 'Enter the ID of the activity linked to this certificate, if known.',
  verification_consent_at: 'Enter when the recipient agreed to public certificate verification, in Malaysia time (UTC+8).',
};

const recordHelpByKind = {
  organisations: {
    name: 'Enter the official name of the organisation or facility.',
    category: 'Enter the type of organisation. Example: Hospital or community organisation.',
  },
  learning_resources: { description: 'Summarise what readers will find in the resource.' },
  faqs: { category: 'Enter the topic that groups this FAQ with related questions.' },
  content_pages: { slug: 'Choose the identifier for the page section. Example: about-overview.' },
  subscribers: { name: 'Enter the name provided by the subscriber.' },
  dcs_certificates: { status: 'Choose whether the certificate is valid or revoked.' },
  enquiries: {
    status: 'Choose New, Follow-up or Closed to reflect progress on the enquiry.',
    admin_comment: 'Record the action taken or the next step. A note is required when the status is Follow-up or Closed.',
  },
};

const filterHelp = {
  country: 'Enter the full country name as recorded. Example: Malaysia.',
  state: 'Enter the full state, province or region as recorded. Example: Sarawak.',
  city: 'Enter the full city or town name as recorded. Example: Kuching.',
  from: 'Show enquiries received on or after this date in Malaysia time.',
  through: 'Show enquiries received on or before this date in Malaysia time.',
  name: 'Enter all or part of the organisation name.',
  category: 'Enter all or part of the organisation type.',
  location: 'Enter all or part of a city or state name.',
};

function RecordFilters({ kind, filters, onApply, onReset }) {
  const field = (key, label, type = 'search') => <Field key={key} id={`filter-${key}`} label={label} example={filterHelp[key]}>
    <input id={`filter-${key}`} type={type} name={key} defaultValue={filters[key] || ''} maxLength={254} />
  </Field>;
  const select = (key, label, options, any = 'All') => <Field id={`filter-${key}`} label={label} example={`Choose a ${label.toLowerCase()} to narrow the results, or leave ${any} selected.`}>
    <select id={`filter-${key}`} name={key} defaultValue={filters[key] || ''}>
      <option value="">{any}</option>
      {Object.entries(options).map(([value, text]) => <option key={value} value={value}>{text}</option>)}
    </select>
  </Field>;
  return <form className="tp-card" onSubmit={event => {
    event.preventDefault();
    onApply(Object.fromEntries(new FormData(event.currentTarget)));
  }} aria-label="Filter records">
    <div className="tp-toolbar">
      {kind === 'enquiries' ? <>
        {select('type', 'Enquiry type', Object.fromEntries([...enquiryTypes, ...legacyEnquiryTypes].map(type => [type, type])), 'All enquiry types')}
        {select('status', 'Status', enquiryStatuses, 'All statuses')}
        {field('from', 'Received from', 'date')}
        {field('through', 'Received through', 'date')}
      </> : kind === 'subscribers' ? <>
        {subscriberLocality.map(([key, label]) => field(key, label))}
        {select('status', 'Status', { active: 'Active', unsubscribed: 'Unsubscribed' }, 'All statuses')}
      </> : <>
        {field('name', 'Organisation name')}
        {kind === 'directory_services' ? select('category', 'Service category', Object.fromEntries(serviceCategories.map(key => [key, key])), 'All categories') : field('category', 'Organisation type')}
        {field('location', 'Location')}
        {select('status', 'Status', reviewStatuses, 'All statuses')}
      </>}
    </div>
    <div className="tp-actions">
      <button className="tp-btn" type="submit">Apply filters</button>
      <button className="tp-btn tp-btn-ghost" type="button" onClick={onReset}>Clear filters</button>
      {kind === 'subscribers' && <a className="tp-btn tp-btn-ghost" href={'/api/admin/subscribers/export?' + new URLSearchParams({ ...filters, records: '1' })}>Export records (CSV)</a>}
    </div>
  </form>;
}
const ZONE = { timeZone: "Asia/Kuala_Lumpur" };

// PostgreSQL returns timestamps as ISO strings; the form inputs need Malaysian local time.
const toLocal = (value, type) => {
  if (!value) return "";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "";
  return type === "date"
    ? d.toLocaleDateString("sv-SE", ZONE)
    : d.toLocaleString("sv-SE", ZONE).replace(" ", "T").slice(0, 16);
};
const nowLocal = () => toLocal(new Date(), "datetime-local");
const fmt = (d) => (d ? new Date(d).toLocaleDateString("en-MY", { ...ZONE, dateStyle: "medium" }) : "never");

// Convert a database row into the exact shape the server's field list expects.
function toForm(config, row = {}) {
  const values = {};
  for (const [name, , type] of config.fields) {
    const v = row[name];
    if (type === "checkbox") values[name] = Boolean(v);
    else if (type === "array") values[name] = Array.isArray(v) ? v.join("\n") : "";
    else if (name === "body") values[name] = v?.text ?? "";
    else if (type === "date" || type === "datetime-local") values[name] = toLocal(v, type);
    else if (Array.isArray(type)) values[name] = v ?? type[0];
    else if (name === "language") values[name] = v ?? "English";
    else values[name] = v ?? "";
  }
  return values;
}

function toPayload(config, values) {
  const out = { ...values };
  for (const [name, , type] of config.fields)
    if (type === "array") out[name] = String(values[name] || "").split("\n").map((x) => x.trim()).filter(Boolean);
  return out;
}

function validate(config, values, kind ) {
  const e = {};
  for (const [name, label, type, required] of config.fields) {
    const v = values[name];
    if (required && type !== "checkbox" && !String(v ?? "").trim()) e[name] = `${label} is required.`;
    if (type === "url" && v && !/^https?:\/\//i.test(v)) e[name] = "The link must start with http:// or https://";
  }
  if (values.publication_status === "published" && "source" in values && (!values.source?.trim() || !values.last_reviewed_at))
    e.publication_status = "Add a source and last-reviewed date before publishing.";
  if (kind === "learning_resources" && values.publication_status === "published") {
    if (!values.activity_id?.trim()) e.activity_id = "Link the original activity before publishing.";
    if (!values.copyright_permission?.trim()) e.copyright_permission = "Record copyright / permission evidence before publishing.";
    if (values.resource_type === "Q&A" && !values.url?.trim() && !values.qa_folder?.trim())
      e.url = "Choose a Grouped Q&A folder or provide an uploaded file / HTTPS link.";
  }
  return e;
}

const reviewDue = (r) =>
  r.review_status === "needs review" ||
  (r.review_status !== "archived" && r.next_review_at && new Date(r.next_review_at) <= new Date());

export default function Records({ module = 'website' }) {
  const { title, kinds } = modules[module];
  const {state} = useTrainer();
  const {search} = useLocation();
  const navigate = useNavigate();
  const requestedKind = new URLSearchParams(search).get('kind');
  const [kind, setKind] = useState(() => kinds.includes(requestedKind) ? requestedKind : kinds[0]);
  const [filters, setFilters] = useState({});
  const [filterReset, setFilterReset] = useState(0);
  const filterQuery = new URLSearchParams(filters).toString();
  const [organisations, setOrganisations] = useState([]);
  const config = recordTypes[kind];
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null); // { id?, values }
  const [errors, setErrors] = useState({});
  const [notice, setNotice] = useState("");
  const [history, setHistory] = useState([]);
  const [historyError, setHistoryError] = useState("");
  const [busy, setBusy] = useState(false);
  const [replyingTo, setReplyingTo] = useState(null);
  // Organisation edit form also edits that organisation's service listing(s).
  const [orgServices, setOrgServices] = useState([]);
  const [allServices, setAllServices] = useState([]);
  const SERVICE_CATEGORY_LABEL = { healthcare: "Healthcare", services: "Care service", "support-group": "Support group", financial: "Financial help", equipment: "Equipment & products", information: "Information" };
  const SERVICE_FIELDS = [["service_type", "Type of support / service name"], ["description", "Service description", "textarea"], ["opening_hours", "Opening hours"], ["eligibility", "Who it is for (eligibility)", "textarea"], ["fees", "Fees"]];

  // Browser Back should step back inside this page (close the form, then the
  // previous "Show" type) before leaving it, so these steps are kept in history.
  const formParam = new URLSearchParams(search).get('form');
  const formPushed = useRef(false);
  useEffect(() => {
    const wanted = kinds.includes(requestedKind) ? requestedKind : kinds[0];
    if (wanted === kind) return;
    setKind(wanted); setRows([]); setLoading(true); setFilters({}); setNotice(""); setEditing(null);
  }, [requestedKind]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (editing && !formParam) {
      formPushed.current = true;
      navigate({ search: `?kind=${kind}&form=1` }, { state: window.history.state?.usr });
    } else if (!editing && formParam) {
      if (formPushed.current) { formPushed.current = false; navigate(-1); }
      else navigate({ search: `?kind=${kind}` }, { replace: true, state: window.history.state?.usr });
    }
  }, [editing]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!formParam && editing && formPushed.current) { formPushed.current = false; setEditing(null); }
  }, [formParam]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (kind !== 'directory_services') return;
    let active = true;
    api('/api/admin/records/organisations?choices=1').then(rows => {
      if (active) setOrganisations(rows);
    }).catch(error => { if (active) setNotice(error.message); });
    return () => { active = false; };
  }, [kind]);
  const load = useCallback(async (live = () => true) => {
    try {
      const next = await api(`/api/admin/records/${kind}?${filterQuery}`);
      if (live()) setRows(next);
    } catch (e) {
      if (live()) { setRows([]); setNotice(e.message); }
    } finally {
      if (live()) setLoading(false);
    }
  }, [kind, filterQuery]);

  useEffect(() => {
    let active = true;
    load(() => active);
    return () => { active = false; };
  }, [load]);

  useEffect(() => {
    if (kind !== 'enquiries' || !editing?.id) return;
    let live = true;
    queueMicrotask(() => { if (live) { setHistory([]); setHistoryError(''); } });
    api('/api/admin/enquiry-history?id=' + encodeURIComponent(editing.id)).then(rows => { if (live) setHistory(rows); }).catch(() => { if (live) setHistoryError('Follow-up history could not be loaded.'); });
    return () => { live = false; };
  }, [kind, editing?.id]);

  function applyFilters(values) {
    if (new URLSearchParams(values).toString() === filterQuery) return;
    setLoading(true);
    setFilters(values);
  }

  async function send(data, done) {
    setBusy(true);
    setNotice("");
    try {
      await api(`/api/admin/records/${kind}`, data);
      setNotice(done);
      await load();
      return true;
    } catch (e) {
      setNotice(e.message);
      return false;
    } finally {
      setBusy(false);
    }
  }

  useEffect(() => {
    if (kind !== "organisations" || !editing) { setOrgServices([]); return; }
    const svc = recordTypes.directory_services;
    const blankService = () => ({ id: null, values: { ...toForm(svc), category: "services", publication_status: editing.values.publication_status || "unpublished" }, changed: false });
    if (!editing.id) { setOrgServices([blankService()]); return; }
    let live = true;
    api("/api/admin/records/directory_services").then(all => {
      if (!live) return;
      const mine = all.filter(r => r.organisation_id === editing.id).map(r => ({ id: r.id, values: toForm(svc, r), changed: false }));
      setOrgServices(mine.length ? mine : [blankService()]);
    }).catch(() => { if (live) setOrgServices([]); });
    return () => { live = false; };
  }, [kind, editing?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (kind !== "organisations") return;
    let live = true;
    api("/api/admin/records/directory_services").then(list => { if (live) setAllServices(list); }).catch(() => {});
    return () => { live = false; };
  }, [kind, rows]);

  async function saveOrgServices(organisationId) {
    const svc = recordTypes.directory_services;
    for (const item of orgServices) {
      if (!item.changed) continue;
      if (!item.id && !String(item.values.service_type || "").trim()) continue; // nothing entered for a new listing
      const values = simpleDefaults("directory_services", { ...item.values, organisation_id: organisationId });
      await api("/api/admin/records/directory_services", { id: item.id || undefined, values: toPayload(svc, values) });
    }
  }

  async function save() {
    const values = SIMPLE_FORMS[kind] ? simpleDefaults(kind, editing.values) : editing.values;
    const found = validate(config, values, kind );
    if (kind === 'subscribers' && !editing.id && !editing.values.country.trim()) found.country = 'Country is required.';
    setErrors(found);
    if (Object.keys(found).length) return;
    if (kind === 'enquiries' && editing.values.status !== 'new' && !editing.values.admin_comment?.trim()) {
      setErrors({ admin_comment: 'Describe the follow-up or outcome before saving.' }); return;
    }
    if (kind === "organisations" && orgServices.some(item => item.changed && (item.id || String(item.values.service_type || "").trim()))) {
      setBusy(true); setNotice("");
      try {
        const result = await api(`/api/admin/records/${kind}`, { id: editing.id, values: toPayload(config, values) });
        await saveOrgServices(editing.id || result?.id);
        setNotice("Record and service details saved."); await load(); setEditing(null);
      } catch (e) { setNotice(e.message); }
      finally { setBusy(false); }
      return;
    }
    const ok = await send({ id: editing.id, values: toPayload(config, values) }, "Record saved.");
    if (ok) setEditing(null);
  }

  // Quick actions resend the full record with one or two fields changed.
  const quick = (row, changes, done) =>
    send({ id: row.id, values: toPayload(config, { ...toForm(config, row), ...changes }) }, done);

  const removeDraft = (row) => {
    if (window.confirm("Delete this unpublished draft? This cannot be undone."))
      send({ id: row.id, remove: true }, "Draft deleted.");
  };

  /* ---------- Form ---------- */
  if (editing) {
    const v = editing.values;
    const set = (name, value) => setEditing({ ...editing, values: { ...v, [name]: value } });
    const isMandatory = (name, required) => Boolean(required ||
              (kind === 'subscribers' && name === 'country' && (!editing.id || Boolean(rows.find(row => row.id === editing.id)?.country))) ||
              (name === 'admin_comment' && kind === 'enquiries' && v.status !== 'new') ||
              (name === 'last_reviewed_at' && (v.review_status === 'current' || v.publication_status === 'published')) ||
              (name === 'source' && v.publication_status === 'published') ||
              (name === 'reviewer' && kind === 'content_pages' && /^(about|caregiver)-/.test(v.slug || '') && v.publication_status === 'published') ||
              (name === 'copyright_permission' && kind === 'learning_resources' && v.publication_status === 'published') ||
              (name === 'url' && kind === 'learning_resources' && v.publication_status === 'published' && !(v.resource_type === 'Q&A' && v.qa_folder)));
    const renderOne = ([name, label, type, required]) => {
            const id = `rec-${name}`;
            const mandatory = isMandatory(name, required);
            const common = {
              id, value: v[name], onChange: (e) => set(name, e.target.value),
              required: Boolean(mandatory),
              "aria-invalid": Boolean(errors[name]), "aria-describedby": describe(id, errors[name]),
            };
            const text = label;
            if(kind==='learning_resources'&&name==='activity_id')return <Field key={name} id={id} label="Original activity" example="Choose the webinar or event this resource came from." required={v.publication_status==='published'} error={errors[name]}><select {...common} onChange={e=>{const activityId=e.target.value;const match=qaFolderCatalog.find(row=>row.activityId===activityId);set('activity_id',activityId);if(match?.folder&&!v.qa_folder)set('qa_folder',match.folder);}}><option value="">Choose the original activity</option>{state.activities.map(a=><option key={a.id} value={a.id}>{a.title} — {a.date.slice(0,10)} ({a.content_approval_status||'pending'} publication review)</option>)}</select></Field>;
            if(kind==='learning_resources'&&name==='qa_folder')return <Field key={name} id={id} label="Grouped Q&A folder" example="Choose the folder that contains the Q&A images for this activity. Leave it blank if there are no bundled images." error={errors[name]}><select {...common}><option value="">No bundled Q&amp;A images</option>{qaFolders.map(folder=><option key={folder} value={folder}>{folder}</option>)}</select><p className="tp-note">Displayed from <code>Grouped_Q&amp;A/{v.qa_folder || '…'}</code> on the public site when published.</p></Field>;
            if(kind==='learning_resources'&&name==='url')return <div key={name}><UploadField kind="document" label="Upload resource file" value={v[name] || ''} onChange={(val)=>set(name,val)} disabled={busy} help="Upload a PDF, slide image, or poster file for this learning resource."/><Field id={id} label="Or paste an HTTPS resource link" example="Paste the full HTTPS link to the resource if it is hosted elsewhere." required={Boolean(mandatory)} error={errors[name]}><input type="url" {...common} /></Field></div>;
            if (type === "checkbox")
              return (
                <Field key={name} id={id} label={label} example={name === 'is_example' ? 'Tick for a fictional demonstration record.' : 'Tick if this service is currently accepting volunteers.'}>
                  <input id={id} type="checkbox" checked={v[name]} onChange={(e) => set(name, e.target.checked)} />
                </Field>
              );
            return (
              <Field key={name} id={id} label={text} example={recordHelpByKind[kind]?.[name] ?? recordHelp[name]} required={Boolean(mandatory)} error={errors[name]}>
                {type === 'organisation' ? (
                  <select {...common}><option value="">Choose an organisation</option>{organisations.map(row => <option key={row.id} value={row.id}>{row.name}</option>)}</select>
                ) : Array.isArray(type) ? (
                  <select {...common}>{type.map((o) => <option key={o} value={o}>{kind === "enquiries" && name === "status" ? enquiryStatus(o) : o || 'Choose if applicable'}</option>)}</select>
                ) : type === "textarea" || type === "array" ? (
                  <textarea rows={name === "body" ? 8 : 3} {...common} />
                ) : (
                  <><input type={type} {...common} list={kind === 'content_pages' && name === 'slug' ? 'about-sections' : undefined} />{kind === 'content_pages' && name === 'slug' && <datalist id="about-sections">{Object.entries(ABOUT_SECTIONS).map(([id,title]) => <option key={id} value={`about-${id}`}>{title}</option>)}{Object.entries(CAREGIVER_SECTIONS).map(([slug,title])=><option key={slug} value={slug}>{title}</option>)}</datalist>}</>
                )}
              </Field>
            );
    };
    return (
      <>
        <h1>{editing.id ? `Edit ${config.label.toLowerCase()}` : `Add ${config.label.toLowerCase()}`}</h1>
        {kind === 'enquiries' && (() => { const row = rows.find(r => r.id === editing.id); return row && <article className="tp-card"><h2>Visitor message</h2><p>{row.name} · <a href={`mailto:${row.email}`}>{row.email}</a></p><p>{row.type}</p><p style={{whiteSpace:'pre-wrap'}}>{row.message}</p><p>Received: {fmt(row.received_at)}</p></article>; })()}
        {kind === 'content_pages' && <p>RCBC supplies and approves About text. Save as unpublished until approved, then record the approver, source and review date before publishing.</p>}
        {kind === 'learning_resources' && <p>Link each item to the webinar or event it came from. For Q&amp;A images, choose the matching folder. You can also upload a PDF or image instead of pasting a link.</p>}
        <form className="tp-card" noValidate onSubmit={(e) => { e.preventDefault(); save(); }}>
          {(() => {
            // Clean layout: key and required fields first, then the longer text,
            // and everything optional folded away under "More options".
            const simple = SIMPLE_FORMS[kind];
            const visible = config.fields.filter(([name, , type, required]) => simple ? simple.includes(name) :
              isMandatory(name, required) || (KEY_FIELDS[kind] || []).includes(name) || name === "publication_status" || (type === "textarea" && DESCRIPTION_FIELDS.includes(name)) || type === "checkbox");
            const basic = visible.filter(([name, , type]) => !(type === "textarea" && DESCRIPTION_FIELDS.includes(name)));
            const description = visible.filter(([name, , type]) => type === "textarea" && DESCRIPTION_FIELDS.includes(name));
            const more = simple ? [] : config.fields.filter(field => !visible.includes(field));
            const cell = field => {
              const [name, , type] = field;
              const wide = type === "textarea" || type === "array" || type === "checkbox" || (kind === "learning_resources" && name === "url");
              return <div key={field[0]} className={"rec-cell" + (wide ? " is-wide" : "")}>{renderOne(field)}</div>;
            };
            const moreHasError = more.some(([name]) => errors[name]);
            const defaults = toForm(config);
            const filled = more.filter(([name]) => JSON.stringify(v[name] ?? "") !== JSON.stringify(defaults[name] ?? "")).length;
            return <>
              <section className="rec-section"><h2>Basic info</h2><div className="rec-grid">{basic.map(cell)}</div></section>
              {description.length > 0 && <section className="rec-section"><h2>Details</h2><div className="rec-grid">{description.map(cell)}</div></section>}
              {more.length > 0 && <details className="rec-section rec-more" open={moreHasError || undefined}>
                <summary>More options{filled ? ` (${filled} filled in)` : ""}</summary>
                <div className="rec-grid">{more.map(cell)}</div>
              </details>}
            </>;
          })()}
          {kind === "organisations" && <section className="rec-section">
            <h2>Services offered</h2>
            <p className="tp-dev">Each service appears in the directory with this organisation's contact details. Choose Support group to show it on Caregiver Support → Support groups.</p>
          </section>}
          {kind === "organisations" && orgServices.map((item, index) => {
            const update = (name, value) => setOrgServices(list => list.map((x, i) => i === index ? { ...x, changed: true, values: { ...x.values, [name]: value } } : x));
            const sv = item.values;
            return <fieldset className="rec-section org-service" key={item.id || `new-${index}`}>
              <legend>{sv.service_type?.trim() || (item.id ? `Service ${index + 1}` : "New service")}</legend>
              <div className="rec-grid">
                <div className="rec-cell"><Field id={`svc-${index}-category`} label="Category">
                  <select id={`svc-${index}-category`} value={sv.category || "services"} onChange={e => update("category", e.target.value)}>
                    {Object.entries(SERVICE_CATEGORY_LABEL).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                  </select></Field></div>
                {sv.category === "support-group" && <div className="rec-cell"><Field id={`svc-${index}-group`} label="Group type">
                  <select id={`svc-${index}-group`} value={sv.group_type || ""} onChange={e => update("group_type", e.target.value)}>
                    <option value="">Choose</option>{["Government-led", "NGO / private", "Community-led"].map(g => <option key={g} value={g}>{g}</option>)}
                  </select></Field></div>}
                {SERVICE_FIELDS.map(([name, label, type]) => {
                  const id = `svc-${index}-${name}`;
                  return <div className={`rec-cell${type === "textarea" ? " is-wide" : ""}`} key={name}>
                    <Field id={id} label={label}>{type === "textarea"
                      ? <textarea id={id} rows={3} value={sv[name] || ""} onChange={e => update(name, e.target.value)} />
                      : <input id={id} value={sv[name] || ""} onChange={e => update(name, e.target.value)} />}</Field>
                  </div>;
                })}
                <div className="rec-cell"><label className="org-service-publish"><input type="checkbox" checked={sv.publication_status === "published"} onChange={e => update("publication_status", e.target.checked ? "published" : "unpublished")} /> Show this service on the website</label></div>
              </div>
              {!item.id && orgServices.length > 1 && <button type="button" className="tp-btn tp-btn-ghost" onClick={() => setOrgServices(list => list.filter((_, i) => i !== index))}>Remove this new service</button>}
            </fieldset>;
          })}
          {kind === "organisations" && <button type="button" className="tp-btn tp-btn-ghost org-add-service" onClick={() => setOrgServices(list => [...list, { id: null, changed: true, values: { ...toForm(recordTypes.directory_services), category: "services", publication_status: "published" } }])}>+ Add another service</button>}
          {kind === 'content_pages' && <aside className="tp-card"><h2>Text preview</h2><h3>{v.title || 'Page title'}</h3><p style={{whiteSpace:'pre-wrap'}}>{v.body || 'Your text will appear here.'}</p></aside>}
          <div className="tp-actions">
            <button className="tp-btn" disabled={busy}>{busy ? "Saving..." : "Save"}</button>
            <button type="button" className="tp-btn tp-btn-ghost" onClick={() => setEditing(null)}>Cancel</button>
          </div>
          <p role="status" aria-live="polite">{notice}</p>
        </form>
        {kind === 'enquiries' && <section className="tp-card"><h2>Follow-up history</h2>{historyError && <p role="alert">{historyError}</p>}{history.map((entry,index) => <article key={index}><p>{new Date(entry.changed_at).toLocaleString('en-MY', ZONE)} · {enquiryStatus(entry.to_status) || entry.decision}</p><p style={{whiteSpace:'pre-wrap'}}>{entry.admin_comment}</p></article>)}{!history.length && !historyError && <p>No recorded follow-up yet.</p>}</section>}
      </>
    );
  }

  /* ---------- List ---------- */
  const reviewed = "review_status" in toForm(config);
  return (
    <>
      <h1>{title}</h1>
      {module === 'website' && <EmailInventory />}
      {module === 'directory' && <p>Add an organisation once, then list each service it offers (day care, support group, training…) inside its Edit form.</p>}
      <div className="tp-toolbar">
        {kinds.length > 1 && <Field id="kind" label="Show" example="Choose which kind of item to list and edit.">
          <select id="kind" value={kind} onChange={(e) => navigate({ search: `?kind=${e.target.value}` })}>
            {kinds.map((k) => <option key={k} value={k}>{recordTypes[k].label}</option>)}
          </select>
        </Field>}
        {!config.readonlyCreate && (
          <button className="tp-btn" onClick={() => { setErrors({}); setEditing({ values: toForm(config) }); }}>
            Add item
          </button>
        )}
      </div>
      {WHERE_SHOWN[kind] && <p className="rec-where"><strong>Where it appears:</strong> {WHERE_SHOWN[kind].text}{WHERE_SHOWN[kind].link && <> <a href={WHERE_SHOWN[kind].link} target="_blank" rel="noopener noreferrer">View page ↗</a></>}</p>}
      {/* Content pages: one compact "Quick edit" box instead of a stack of instruction cards. */}
      {kind === 'content_pages' && (
        <section className="tp-card admin-quick-edit">
          <h2>Quick edit</h2>
          <p>Pick the section you want to update. Only publish text that RCBC has approved.</p>
          <div className="tp-actions">
            <button type="button" className="tp-btn" onClick={() => {
              const existing = rows.find(row => row.slug === ADVANCE_PLANNING.slug && row.language === "English");
              setErrors({});
              setEditing(existing
                ? { id: existing.id, values: toForm(config, existing) }
                : { values: { ...toForm(config), ...ADVANCE_PLANNING, language: "English" } });
            }}>Edit Advance Planning</button>
          </div>
          <details>
            <summary>Caregiver Support topics ({Object.keys(CAREGIVER_SECTIONS).length})</summary>
            <p>Use professionally reviewed text with its source and review date.</p>
            <div className="tp-actions">{Object.entries(CAREGIVER_SECTIONS).map(([slug,title])=><button type="button" className="tp-btn tp-btn-ghost" key={slug} onClick={()=>{setErrors({});setEditing({values:{...toForm(config),slug,title}});}}>{title}</button>)}</div>
          </details>
          <details>
            <summary>About the Project sections ({Object.keys(ABOUT_SECTIONS).length})</summary>
            <p>Published text replaces the matching section in the chosen language. Add partners and contributors as separate entries.</p>
            <div className="tp-actions">{Object.entries(ABOUT_SECTIONS).map(([id,title]) => <button type="button" className="tp-btn tp-btn-ghost" key={id} onClick={() => { setErrors({}); setEditing({values:{...toForm(config),slug:`about-${id}`,title}}); }}>{title}</button>)}</div>
          </details>
        </section>
      )}
      {kind === 'learning_resources' && <section className="tp-card"><h3>Caregiver resources</h3><p>Use topic caregiver-family-resource-1 through -5, or caregiver-wellbeing-resource-1 through -3. Publish only professionally approved resources with permissions.</p></section>}


      {module !== 'website' && !['enquiries', 'subscribers'].includes(kind) && <RecordFilters key={kind + filterReset} kind={kind} filters={filters} onApply={applyFilters}
        onReset={() => { applyFilters({}); setFilterReset(current => current + 1); }} />}
      {kind === 'subscribers' && <p className="rec-where">New sign-ups are added to Brevo automatically, and people who unsubscribe are removed. Write and send newsletters in Brevo.</p>}
      {notice && <p className="tp-note" role="status">{notice}</p>}
      {loading && <p role="status">Loading records…</p>}

      <ul className="tp-cards">
        {!loading && rows.map((r) => (
          <li key={r.id} className="tp-card">
            <h2>{r[config.title] || "(untitled)"}</h2>
            {r.category && <p className="tp-dev">{r.organisation_name ? `${r.organisation_name} · ` : ''}{r.category}</p>}
            {kind === "organisations" && (() => {
              const mine = allServices.filter(svc => svc.organisation_id === r.id);
              return <p className="org-services-summary"><strong>Services:</strong> {mine.length ? mine.map(svc => `${svc.service_type} (${SERVICE_CATEGORY_LABEL[svc.category] || svc.category}${svc.publication_status === "published" ? "" : ", hidden"})`).join(" · ") : "none yet — add one in Edit"}</p>;
            })()}
            {kind === 'subscribers' && <>
              <p>{r.email}</p>
              <p>{[r.country || 'Country not recorded', r.state, r.city].filter(Boolean).join(' · ')}</p>
              <p>{r.unsubscribed_at ? `Unsubscribed ${fmt(r.unsubscribed_at)}` : 'Active'} · Subscribed {fmt(r.consent_at)}</p>
              <p>Consent recorded {new Date(r.consent_at).toLocaleString('en-MY', ZONE)} · {r.consent_version}</p>
              <p>Brevo: {r.brevo_status === 'synced' ? (r.unsubscribed_at ? 'removed from the email list' : 'on the email list') : r.brevo_status === 'failed' ? `could not be updated (${r.brevo_error || 'see Brevo'})` : 'waiting to update'}</p>
            </>}
            {kind === "enquiries" && <><p><a href={`mailto:${r.email}`}>{r.email}</a> · {r.type}</p><p style={{whiteSpace:'pre-wrap'}}>{r.message}</p><p>Received: {fmt(r.received_at)}{r.followed_up_at && ` · Followed up: ${fmt(r.followed_up_at)}`}{r.closed_at && ` · Closed: ${fmt(r.closed_at)}`}</p><p>Email notification: {r.notification_status === 'sent' ? 'Sent to RCBC' : r.notification_status || 'Pending'}</p>{r.notification_error && <p>{r.notification_error}</p>}{r.replies_sent > 0 && <p>Replied by email: {r.replies_sent === 1 ? 'once' : `${r.replies_sent} times`}, last on {fmt(r.last_reply_at)}</p>}{r.notification_status === 'failed' && <button className="tp-btn tp-btn-ghost" disabled={busy} onClick={async () => { setBusy(true); try { await api('/api/admin/enquiry-notification-retry',{id:r.id}); setNotice('Email queued for another delivery attempt.'); await load(); } catch(e) { setNotice(e.message); } finally { setBusy(false); } }}>Retry notification</button>}</>}
            {reviewed ? (
              <>
                <p>Source: {r.source || <em>none yet</em>} · Last reviewed: {fmt(r.last_reviewed_at)}</p>
                <p>
                  <span className={`tp-chip tp-chip-${r.publication_status === "published" ? "green" : "grey"}`}>
                    {r.publication_status === "published" ? "Published" : "Not public"}
                  </span>{" "}
                  <span className="tp-chip tp-chip-grey">{r.review_status}</span>{" "}
                  {kind === "learning_resources" && r.publication_status === "published" && r.review_status !== "current" && (
                    <span className="tp-chip tp-chip-amber">Not on public site until reviewed</span>
                  )}
                  {reviewDue(r) && <span className="tp-chip tp-chip-amber">Review due</span>}
                </p>
              </>
            ) : (
              r.status && <p><span className="tp-chip tp-chip-grey">{kind === "enquiries" ? enquiryStatus(r.status) : r.status}</span></p>
            )}
            <div className="tp-actions">
              {kind !== "enquiries" && (
                <button className="tp-btn tp-btn-ghost" disabled={busy}
                  onClick={() => { setErrors({}); setEditing({ id: r.id, values: toForm(config, r) }); }}>
                  Edit / correct
                </button>
              )}
              {kind === "enquiries" && replyingTo !== r.id && (
                <button className="tp-btn" disabled={busy} onClick={() => setReplyingTo(r.id)}>Reply by email</button>
              )}
              {kind === "enquiries" && replyingTo !== r.id && r.status !== "closed" && (
                <button className="tp-btn tp-btn-ghost" disabled={busy} onClick={async () => {
                  const reason = window.prompt("Close this enquiry without sending an email? Optional reason (for example: Spam, Answered by phone):", "");
                  if (reason === null) return;
                  setBusy(true);
                  try { await api("/api/admin/enquiry-close", { id: r.id, reason }); setNotice("Enquiry closed without a reply and marked Responded."); await load(); }
                  catch (e) { setNotice(e.message); }
                  finally { setBusy(false); }
                }}>Close without reply</button>
              )}
              {kind === "enquiries" && replyingTo !== r.id && r.status === "closed" && (
                <button className="tp-btn tp-btn-ghost" disabled={busy} onClick={async () => {
                  if (!window.confirm(`Delete the enquiry from ${r.name || r.email}? This removes it and its replies permanently and cannot be undone.`)) return;
                  setBusy(true);
                  try { await api("/api/admin/enquiry-delete", { id: r.id }); setNotice("Enquiry deleted."); await load(); }
                  catch (e) { setNotice(e.message); }
                  finally { setBusy(false); }
                }}>Delete</button>
              )}
              {kind === "dcs_certificates" && (r.status === "valid"
                ? <button className="tp-btn tp-btn-ghost" disabled={busy} title="Copy this certificate into the DCS Training & Certification Registry"
                    onClick={() => navigate("/admin/dcs-registry?tab=advanced", { state: { legacyCertificate: {
                      id: r.id, certificate_ref: r.certificate_ref, recipient_name: r.recipient_name, programme: r.programme,
                      training_location: r.training_location || "", activity_id: r.activity_id || "",
                      completion_date: String(r.completion_date || "").slice(0, 10),
                    } } })}>
                    Copy to registry
                  </button>
                : <span className="tp-chip tp-chip-grey">Revoked certificates can't be copied</span>)}
              {reviewed && r.review_status !== "archived" && (
                <>
                  <button className="tp-btn tp-btn-ghost" disabled={busy}
                    onClick={() => quick(r, { review_status: "current", last_reviewed_at: nowLocal() }, "Marked as reviewed.")}>
                    Mark as reviewed
                  </button>
                  {r.publication_status === "published" ? (
                    <button className="tp-btn tp-btn-ghost" disabled={busy}
                      onClick={() => quick(r, { publication_status: "unpublished" }, "Record unpublished.")}>
                      Unpublish
                    </button>
                  ) : (
                    <button className="tp-btn" disabled={busy}
                      onClick={() => quick(r, {
                        publication_status: "published",
                        review_status: "current",
                        last_reviewed_at: r.last_reviewed_at || nowLocal(),
                      }, "Record published.")}>
                      Publish
                    </button>
                  )}
                  <button className="tp-btn tp-btn-ghost" disabled={busy}
                    onClick={() => quick(r, { review_status: "archived" }, "Record archived.")}>
                    Archive
                  </button>
                  {r.publication_status !== "published" && (
                    <button className="tp-btn tp-btn-ghost" disabled={busy} onClick={() => removeDraft(r)}>
                      Delete draft
                    </button>
                  )}
                </>
              )}
              {reviewed && r.review_status === "archived" && (
                <button className="tp-btn tp-btn-ghost" disabled={busy}
                  onClick={() => quick(r, { review_status: "needs review", publication_status: "unpublished" }, "Restored as a draft for review.")}>
                  Restore as draft
                </button>
              )}
            </div>
            {kind === "enquiries" && replyingTo === r.id && (
              <EnquiryReply enquiry={r} onClose={() => setReplyingTo(null)}
                onSent={async (message) => { setReplyingTo(null); setNotice(message); await load(); }} />
            )}
          </li>
        ))}
        {!loading && rows.length === 0 && <li className="tp-card">No {config.label.toLowerCase()} records yet.</li>}
      </ul>
    </>
  );
}
