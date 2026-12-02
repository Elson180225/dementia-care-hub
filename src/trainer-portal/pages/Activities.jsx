import {teachingPermission,activityTiming,organiserRecord} from "../../../shared/trainer-governance";
import UploadField from "../UploadField";
import {validateEventPricing,normaliseRegistrationType} from "../../../shared/event-registration";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTrainer } from "../TrainerContext";
import { ACTIVITY_TYPES, LANGUAGES, MODES, STATUS_LABEL } from "../constants";
import { timeStatus } from "../activityTime";
import { fmtDate } from "../selectors";
import { Field, StatusChip, describe } from "../ui";
import EventCard from "../EventCard";
import EventPriceLabel from "../../components/EventPriceLabel";
import TrainerDisclaimer from "../../components/TrainerDisclaimer";

const ALL_ADMIN_TYPES = [
  ...ACTIVITY_TYPES,
  "RCBC Webinar",
  "CT Webinar",
  "DCS-Family",
  "DCS-TTT",
  "Expo",
  "Dialogue",
  "Forum",
  "Public Talk",
  "Other",
];

const SARAWAK_DIVISIONS = [
  "Online",
  "Kuching",
  "Bintulu",
  "Miri",
  "Sibu",
  "Kota Samarahan",
  "Sarikei",
  "Mukah",
  "Kapit",
  "Betong",
  "Sri Aman",
  "Limbang",
  "Serian",
];

const blank = {
  endDate: "",
  organiserKind: "rcbc",
  organiserName: "RCBC",
  title: "",
  date: "",
  type: "Workshop",
  mode: "Online",
  venue: "",
  language: "English",
  audience: "",
  description: "",
  registrationLink: "",
  registrationType: "",
  programmeId: "",
  registrationFee: "",
  registrationMethod: "closed",
  registrationGoogleUrl: "",
  registrationInstructions: "",
  registrationPhone: false,
  registrationNotes: false,
  paymentInstructions: "",
  plannedHours: "",
  city: "",
  posterUrl: "",
  registrationDeadline: "",
  capacity: "",
  status: "",
};

function validate(v) {
  const e = {};
  try{activityTiming(v.date,v.endDate,v.plannedHours);}catch(error){e.endDate=error.message;}
  try{organiserRecord(v.organiserKind,v.organiserName);}catch(error){e.organiserName=error.message;}
  if (!v.title?.trim()) e.title = "Please enter a title.";
  if (!v.date || Number.isNaN(Date.parse(v.date))) e.date = "Please choose a valid date and time.";
  if (v.mode === "Physical" && !v.venue?.trim()) e.venue = "Please enter the venue.";
  if (!v.audience?.trim()) e.audience = "Please say who this is suitable for.";
  if (!v.description?.trim()) e.description = "Please describe what participants will learn.";
  if (!Number.isFinite(Number(v.plannedHours)) || !(Number(v.plannedHours) > 0)) {
    e.plannedHours = "Please enter planned hours greater than 0.";
  }
  if (v.registrationLink) {
    try {
      const url = new URL(v.registrationLink);
      if (!["http:", "https:"].includes(url.protocol)) throw new Error();
    } catch {
      e.registrationLink = "Please enter a valid registration link starting with http:// or https://.";
    }
  }
  if (v.registrationDeadline) {
    if (Number.isNaN(Date.parse(v.registrationDeadline))) {
      e.registrationDeadline = "Please choose a valid registration deadline.";
    } else if (v.date && new Date(v.registrationDeadline) > new Date(v.date)) {
      e.registrationDeadline = "Please choose a registration deadline on or before the event starts.";
    }
  }
  if (v.capacity && (!Number.isInteger(Number(v.capacity)) || Number(v.capacity) <= 0)) {
    e.capacity = "Please enter a whole number greater than 0 for capacity.";
  }
  return e;
}

// Published activities show whether they are still to come or already held.

const publicationFields = [
  ['source_url','Original source / Facebook post'], ['speaker_name','Speaker name'],
  ['speaker_intro','Speaker introduction'], ['recording_url','Recording link'],
  ['qa_url','Reviewed Q&A document link'], ['qa_text','Reviewed Q&A'],
];

export default function Activities({
  admin = false,
  programmeId = null,
  initialFilterType = "all",
  initialFilterMode = "all",
  fixedMode,
  defaultValues = null,
  pageTitle,
  pageSubtitle,
  newButtonLabel,
}) {
  const { state, dispatch } = useTrainer();
  const [params,setParams]=useSearchParams();
  const addLabel = newButtonLabel || (admin ? "+ New event / workshop" : "+ New training activity");
  const [uploading, setUploading] = useState(0);
  const [view, setView] = useState("cards");
  const uploadBusy = (busy) => setUploading((n) => n + (busy ? 1 : -1));
  const [editing, setEditing] = useState(null); // { id?, values }
  const [errors, setErrors] = useState({});
  const [availableTrainers, setAvailableTrainers] = useState([]);
  const [programmes,setProgrammes]=useState([]);
  useEffect(()=>{if(!admin)return;let active=true;fetch('/api/admin/learn-events-content').then(r=>{if(!r.ok)throw Error();return r.json();}).then(c=>{if(active)setProgrammes(c.physicalEducation?.programmes||[]);}).catch(()=>{});return()=>{active=false;};},[admin]);
  const [assigned, setAssigned] = useState([]);
  const [cancelling, setCancelling] = useState(null); // { id, reason, error }

  // Opening the form adds a browser history step, so Back closes the form
  // (returning to the listing) instead of leaving the page.
  const navigate = useNavigate();
  const formOpen = params.get("form") === "1";
  const formPushed = useRef(false);
  useEffect(() => {
    if (editing && !formOpen) {
      formPushed.current = true;
      setParams(previous => { const next = new URLSearchParams(previous); next.set("form", "1"); return next; }, { state: window.history.state?.usr });
    } else if (!editing && formOpen) {
      if (formPushed.current) { formPushed.current = false; navigate(-1); }
      else setParams(previous => { const next = new URLSearchParams(previous); next.delete("form"); return next; }, { replace: true, state: window.history.state?.usr });
    }
  }, [editing]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!formOpen && editing && formPushed.current) { formPushed.current = false; setEditing(null); }
  }, [formOpen]); // eslint-disable-line react-hooks/exhaustive-deps
  const [deletingActivity, setDeletingActivity] = useState(null);

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState(initialFilterType || "all");
  const [filterMode, setFilterMode] = useState(fixedMode || initialFilterMode || "all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterCity, setFilterCity] = useState("all");
  const [page, setPage] = useState(1);
  // Multiples of 12 fill complete rows whether the grid shows 2, 3 or 4 cards across.
  const [pageSize, setPageSize] = useState(12);

  useEffect(() => {
    fetch("/api/portal/trainers")
      .then((r) => r.json())
      .then(setAvailableTrainers)
      .catch(() => {});
  }, []);

  const review = (id, decision, comment = "") =>
    dispatch({ type: "ADMIN_REVIEW", target: "activity", id, decision, comment });

  async function confirmCancel() {
    const reason = cancelling.reason.trim();
    if (!reason) {
      setCancelling({ ...cancelling, error: "Please give a short reason. It is shown on the public listing." });
      return;
    }
    if (await review(cancelling.id, "cancelled", reason)) {
      setCancelling(null);
    }
  }

  const open = (a) => {
    setErrors({});
    setAssigned(a?.trainers || (admin ? [] : [{ trainerId: state.session?.id, role: "Trainer" }]));
    setEditing(
      a
        ? {
            id: a.id,
            values: {
              ...Object.fromEntries(Object.keys(blank).map((k) => [k, a[k] ?? ""])),
              endDate:a.endDate||new Date(new Date(a.date+'+08:00').getTime()+Number(a.plannedHours)*3600000+28800000).toISOString().slice(0,16),
              // Admins only choose Publish or Draft; the stored workflow status is kept on save.
              status: admin ? (a.status === "draft" ? "draft" : "published") : a.status || "published",
              registrationType: normaliseRegistrationType(a.registrationType),
              ...Object.fromEntries(publicationFields.map(([key])=>[key,a[key]||""])),
            },
          }
        : { values: { ...blank, status: admin ? "published" : "draft", ...(defaultValues || {}) } }
    );
  };

  const activityToReview=admin && state.activities.find(a=>a.id===params.get('activity'));
  useEffect(()=>{
    if(!activityToReview)return;
    open(activityToReview);
    setParams(previous=>{
      const next=new URLSearchParams(previous);
      next.delete('activity');
      return next;
    },{replace:true});
  },[activityToReview]);

  const change = (e) => {
    const { name, value } = e.target;
    let nextValues = { ...editing.values, [name]: value };
    if (name === "mode") {
      if (value === "Online") {
        nextValues.venue = "Online";
        if (!nextValues.city || nextValues.city === "") nextValues.city = "Online";
      } else if (value === "Physical" && nextValues.venue === "Online") {
        nextValues.venue = "";
        if (nextValues.city === "Online") nextValues.city = "";
      }
    }
    setEditing({ ...editing, values: nextValues });
    const found = validate(nextValues);
    setErrors((previous) =>
      Object.fromEntries(
        Object.keys(previous)
          .filter((f) => found[f])
          .map((f) => [f, found[f]])
      )
    );
  };

  const checkField = (e) => {
    const name = e.target.name;
    if (!name || !(name in blank)) return;
    setErrors((previous) => ({ ...previous, [name]: validate(editing.values)[name] }));
  };

  async function save(saveMode = "draft") {
    const found = validate(editing.values);
    if(admin){try{validateEventPricing(editing.values.registrationType,editing.values.mode);}catch(e){found.registrationType=e.message;}}
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(Object.keys(found)[0])?.focus();
      return;
    }
    const id = editing.id ?? crypto.randomUUID();
    const venue = editing.values.mode === "Online" ? "Online" : editing.values.venue;
    const currentActivity = state.activities.find((a) => a.id === id);
    let resolvedStatus = editing.values.status || (currentActivity?.status ?? (saveMode === "publish" ? "published" : "draft"));
    // Publishing an activity that is already finished keeps its completed record.
    if (admin && resolvedStatus === "published" && ["completed", "verified", "archived"].includes(currentActivity?.status)) resolvedStatus = currentActivity.status;
    const payload = {
      id,
      ...editing.values,
      status: admin ? (saveMode === "draft" ? "draft" : resolvedStatus) : editing.values.status,
      venue,
      trainers: assigned,
      ...(admin && {publicationReview:{
        ...Object.fromEntries(publicationFields.map(([key])=>[key,editing.values[key]])),
        content_approval_status:saveMode!=="draft"&&resolvedStatus==="published"?"approved":"pending",
        // Choosing to publish is RCBC's confirmation; drafts are never approved.
        rightsConfirmed:saveMode!=="draft"&&resolvedStatus==="published",
      }}),
    };

    const ok = await dispatch({ type: "ACTIVITY_SAVE", activity: payload });
    if (!ok) return;

    if (saveMode === "submit") {
      await dispatch({ type: "ACTIVITY_SUBMIT", id });
    }
    setEditing(null);
  }

  async function confirmDeleteActivity() {
    if (!deletingActivity) return;
    const ok = await dispatch({ type: "ACTIVITY_DELETE", id: deletingActivity.id });
    if (ok) setDeletingActivity(null);
  }

  // Filter and pagination computations
  const allCities = useMemo(() => {
    const set = new Set();
    state.activities.forEach((a) => {
      if (a.city?.trim()) set.add(a.city.trim());
    });
    return [...set].sort();
  }, [state.activities]);

  const filteredActivities = useMemo(() => {
    return state.activities.filter((a) => {
      if (programmeId !== null && (a.programmeId || "") !== programmeId) return false;
      if (filterType !== "all" && a.type !== filterType) return false;
      if (filterMode !== "all" && a.mode !== filterMode) return false;
      if (filterStatus !== "all") {
        if (filterStatus === "cancelled") {
          if (!a.cancelledAt) return false;
        } else if (a.status !== filterStatus && timeStatus(a) !== filterStatus) {
          return false;
        }
      }
      if (filterCity !== "all" && a.city !== filterCity) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const match =
          a.title?.toLowerCase().includes(q) ||
          a.venue?.toLowerCase().includes(q) ||
          a.city?.toLowerCase().includes(q) ||
          a.language?.toLowerCase().includes(q) ||
          a.description?.toLowerCase().includes(q) ||
          a.audience?.toLowerCase().includes(q);
        if (!match) return false;
      }
      return true;
    });
  }, [state.activities, programmeId, filterType, filterMode, filterStatus, filterCity, searchQuery]);

  const totalCount = filteredActivities.length;
  const totalPages = Math.ceil(totalCount / pageSize) || 1;
  const safePage = Math.min(page, totalPages);
  const pagedActivities = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return filteredActivities.slice(start, start + pageSize);
  }, [filteredActivities, safePage, pageSize]);

  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    filterType !== "all" ||
    (!fixedMode && filterMode !== "all") ||
    filterStatus !== "all" ||
    filterCity !== "all";

  const resetFilters = () => {
    setSearchQuery("");
    setFilterType("all");
    setFilterMode(fixedMode || "all");
    setFilterStatus("all");
    setFilterCity("all");
    setPage(1);
  };

  const v = editing?.values;
  const input = (name, label, { example, hint, ...props } = {}) => (
    <Field id={name} label={label} error={errors[name]} hint={hint} example={example}>
      <input
        id={name}
        name={name}
        value={v[name]}
        onChange={change}
        aria-invalid={Boolean(errors[name])}
        aria-describedby={describe(name, errors[name], hint)}
        {...props}
      />
    </Field>
  );

  // EDIT / CREATE FORM VIEW
  if (editing) {
    return (
      <>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem", flexWrap: "wrap", gap: "0.5rem" }}>
          <h1 style={{ margin: 0 }}>
            {editing.id ? (admin ? "Edit Event / Workshop" : "Edit training activity") : (admin ? "New Event / Workshop" : "New training activity")}
          </h1>
          <button type="button" className="tp-btn tp-btn-ghost" onClick={() => setEditing(null)}>
            ← Back to Listing
          </button>
        </div>

        <form className="tp-card" noValidate onBlur={checkField} onSubmit={(e) => e.preventDefault()}>
          {/* Clean layout: label-left rows in two columns, grouped into sections. */}
          <section className="rec-section"><h2>Basic info</h2><div className="rec-grid">
          {input("title", "Title", { example: "Enter the activity name. Example: Dementia Care Skill Course (Family).", placeholder: "e.g. Dementia Care Skill Course (Family)" })}
          {input("date", "Date & time", { type: "datetime-local", example: "Enter when the activity is scheduled to start, in Malaysia time (UTC+8)." })}

          {admin && (
            <Field id="status" label="Status" hint="Publish shows it on the website; Draft keeps it private. Upcoming, In progress and Completed follow the event date automatically.">
              <select id="status" name="status" value={v.status === "draft" ? "draft" : "published"} onChange={change}>
                <option value="published">Publish</option>
                <option value="draft">Draft</option>
              </select>
            </Field>
          )}

          <Field id="endDate" label="End date and time (Malaysia)" example="Enter when the activity is scheduled to finish, in Malaysia time (UTC+8)." error={errors.endDate}><input id="endDate" name="endDate" type="datetime-local" value={v.endDate} onChange={change}/></Field>
          <Field id="organiserKind" label="Organiser" example="Choose who is running the activity: RCBC, RCBC with a partner, or an independent organiser."><select id="organiserKind" name="organiserKind" value={v.organiserKind} onChange={change}><option value="rcbc">RCBC</option><option value="joint">Joint organiser</option><option value="independent">Independent organiser</option></select></Field>
          <Field id="organiserName" label="Organiser / partner name" example="Enter the name of the organising partner or independent organiser." error={errors.organiserName}><input id="organiserName" name="organiserName" value={v.organiserName} onChange={change}/></Field>
          <Field id="type" label="Activity type" example="Choose the category that best describes the activity.">
            <select id="type" name="type" value={v.type} onChange={change}>
              {(admin ? ALL_ADMIN_TYPES : ACTIVITY_TYPES).map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </Field>

          <Field id="mode" label="Online or physical" example="Choose how participants will attend the activity.">
            <select id="mode" name="mode" value={v.mode} onChange={change}>
              {MODES.map((m) => (
                <option key={m}>{m}</option>
              ))}
            </select>
          </Field>

          {v.mode === "Physical" && input("venue", "Venue / location", { example: "Enter the venue name and location. Example: Hock Lee Hotel, Kuching.", placeholder: "e.g. Hock Lee Hotel, Kuching" })}

          <Field id="language" label="Language" example="Choose the language in which the activity will be delivered.">
            <select id="language" name="language" value={v.language} onChange={change}>
              {LANGUAGES.map((l) => (
                <option key={l}>{l}</option>
              ))}
            </select>
          </Field>

          {input("audience", "Suitable for (Target Audience)", {
            placeholder: "e.g. Family caregivers, frontline nurses, general public",
            hint: "Specifies who this programme is designed for. Displayed on public event cards, details modal, and calendar.",
          })}

          </div></section>
          <section className="rec-section"><h2>Description</h2>
          <Field id="description" label="What participants will learn" example="Summarise the topics covered and what attendees will learn or practise." error={errors.description}>
            <textarea
              id="description"
              name="description"
              rows="4"
              value={v.description}
              onChange={change}
              aria-invalid={Boolean(errors.description)}
              aria-describedby={describe("description", errors.description)}
              placeholder="Detailed description of topics, learning outcomes, and schedule..."
            />
          </Field>

          </section>
          <section className="rec-section"><h2>Programme &amp; registration</h2><div className="rec-grid">
          {admin&&<label className="tp-field">Physical Education programme (optional)<select disabled={Boolean(programmeId)} value={editing.values.programmeId||''} onChange={e=>setEditing({...editing,values:{...editing.values,programmeId:e.target.value}})}><option value="">Standalone event — no programme</option>{programmes.map(p=><option key={p.id} value={p.id} disabled={!teachingPermission(p,editing.values)}>{p.code||p.title} — {p.title}</option>)}</select><small>Link this dated intake to a programme so visitors can register from its overview page.</small></label>}
          {admin&&<fieldset className="tp-field"><legend>Registration</legend><label htmlFor="registrationType">Registration fee (required)</label><select id="registrationType" value={editing.values.registrationType||''} aria-invalid={!!errors.registrationType} onChange={e=>setEditing({...editing,values:{...editing.values,registrationType:e.target.value,...(e.target.value==='free'?{registrationFee:'',paymentInstructions:''}:{})}})}><option value="">Choose Free or Paid</option><option value="free">Free — no payment required</option><option value="paid">Paid — payment required</option></select>{errors.registrationType&&<p className="tp-error">{errors.registrationType}</p>}{editing.values.registrationType==='paid'?<><label>Fee description<input maxLength={100} value={editing.values.registrationFee||''} onChange={e=>setEditing({...editing,values:{...editing.values,registrationFee:e.target.value}})}/></label><label>Payment instructions<textarea maxLength={4000} value={editing.values.paymentInstructions||''} onChange={e=>setEditing({...editing,values:{...editing.values,paymentInstructions:e.target.value}})}/></label></>:<p>{editing.values.registrationType==='free'?'Free — no payment required, for either online or physical delivery.':'Choose whether participants need to pay.'}</p>}<label>Registration method<select value={editing.values.registrationMethod||'closed'} onChange={e=>setEditing({...editing,values:{...editing.values,registrationMethod:e.target.value}})}><option value="closed">Registration closed</option><option value="both">Website and Google Form</option><option value="google">Google Form</option><option value="website">Website registration</option></select></label>{['google','both'].includes(editing.values.registrationMethod)&&<label>Google Form link (required) — include a required WhatsApp number and optional questions / notes<input type="url" value={editing.values.registrationGoogleUrl||''} onChange={e=>setEditing({...editing,values:{...editing.values,registrationGoogleUrl:e.target.value}})}/></label>}{['website','both'].includes(editing.values.registrationMethod)&&<><p>Visitors register directly on the website. No external link or account is required.</p><p>A WhatsApp phone number is required. Optional questions / notes are always available.</p></>}<label>General registration instructions (optional)<textarea maxLength={4000} value={editing.values.registrationInstructions||''} onChange={e=>setEditing({...editing,values:{...editing.values,registrationInstructions:e.target.value}})}/></label><small>Changing the registration method affects new submissions only. Existing participant records are preserved. Paid bookings require RCBC payment verification.</small></fieldset>}
          {!admin&&input("registrationLink", "External registration link (optional)", {
            type: "url",
            placeholder: "https://forms.google.com/...",
            hint: "Google Form or external ticketing URL. If blank, 'Registration coming soon' is shown.",
          })}

          {input("plannedHours", "Net planned hours (excluding breaks)", { example: "Enter the planned session length in hours after subtracting breaks. Example: 2.5.", type: "number", min: "0", step: "0.5" })}

          </div></section>
          <fieldset className="tp-field">
            <legend>Assigned Activity Trainers</legend>
            <p style={{ margin: "0.25rem 0 0.75rem", fontSize: "0.9rem", color: "var(--color-purple-600)" }}>
              Assign certified trainers responsible for leading or facilitating this session.
            </p>
            {assigned.map((t, i) => (
              <div key={i} className="tp-actions" style={{ marginBottom: "0.5rem" }}>
                <select
                  aria-label="Trainer"
                  value={t.trainerId}
                  onChange={(e) =>
                    setAssigned(
                      assigned.map((x, j) => (i === j ? { ...x, trainerId: e.target.value } : x))
                    )
                  }
                >
                  {availableTrainers.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({p.city || "Sarawak"}){!teachingPermission(p,editing.values)?" — not approved for this scope":""}
                    </option>
                  ))}
                </select>
                <input aria-label="Trainer topic" placeholder="Topic taught" maxLength={300} value={t.topic||''} onChange={e=>setAssigned(assigned.map((x,j)=>i===j?{...x,topic:e.target.value}:x))}/>
                <select
                  aria-label="Activity role"
                  value={t.role}
                  onChange={(e) =>
                    setAssigned(
                      assigned.map((x, j) => (i === j ? { ...x, role: e.target.value } : x))
                    )
                  }
                >
                  {["Trainer", "Co-Trainer", "Speaker"].map((r) => (
                    <option key={r}>{r}</option>
                  ))}
                </select>
                <button
                  type="button"
                  className="tp-btn tp-btn-ghost"
                  style={{ minHeight: "44px", padding: "6px 14px" }}
                  onClick={() => setAssigned(assigned.filter((_, j) => i !== j))}
                >
                  Remove
                </button>
              </div>
            ))}
            <button
              type="button"
              className="tp-btn tp-btn-ghost"
              style={{ minHeight: "44px", padding: "6px 16px", marginTop: "0.5rem" }}
              onClick={() =>
                setAssigned([
                  ...assigned,
                  { trainerId: availableTrainers[0]?.id || state.session?.id, role: "Co-Trainer" },
                ])
              }
            >
              + Add Trainer
            </button>
            {(() => {
              // Only shown when an assigned trainer may teach this programme for certain modules only.
              const scope = editing.values.programmeId || editing.values.type;
              const modules = [...new Set(assigned.flatMap(t => (availableTrainers.find(p => p.id === t.trainerId)?.teaching_permissions || [])
                .filter(p => p.scope === scope && p.modules?.length).flatMap(p => p.modules)))];
              const current = editing.values.teachingModule || "";
              if (!modules.length && !current) return null;
              return <label className="tp-field" style={{ marginTop: "0.75rem" }}>Module taught (needed for a trainer limited to certain modules)
                <select name="teachingModule" value={current} onChange={change}>
                  <option value="">Choose a module</option>
                  {[...new Set([...modules, ...(current ? [current] : [])])].map(m => <option key={m} value={m}>{m}</option>)}
                </select>
              </label>;
            })()}
          </fieldset>

          <Field
            id="city"
            label="City / Division"
            error={errors.city}
            hint="Select a standard Sarawak division or enter custom locality. For online webinars, select 'Online'."
          >
            <input
              id="city"
              name="city"
              list="sarawak-divisions-list"
              value={v.city}
              onChange={change}
              placeholder="e.g. Kuching, Bintulu, Miri, Sibu, Online"
            />
            <datalist id="sarawak-divisions-list">
              {SARAWAK_DIVISIONS.map((div) => (
                <option key={div} value={div} />
              ))}
            </datalist>
          </Field>
          {input("registrationDeadline", "Registration deadline", {
            type: "datetime-local",
            hint: "Optional. Enter the deadline in Malaysia time (UTC+8), on or before the activity starts. Registration closes after this time.",
          })}
          {input("capacity", "Planned capacity (advisory, optional)", {
            type: "number",
            min: "1",
            step: "1",
            placeholder: "e.g. 50, 100",
            hint: "Enter the planned number of participants. This number is shown publicly as a guide.",
          })}

          <UploadField
            onBusyChange={uploadBusy}
            label="Activity poster"
            kind="poster"
            value={v.posterUrl}
            onChange={(posterUrl) => setEditing({ ...editing, values: { ...v, posterUrl } })}
          />

          {admin&&<aside className="tp-card" aria-label="Intake preview"><h3>Public intake preview</h3><h4>{v.title||"Intake title"}</h4><p>{v.date||"Choose a date"} · {v.venue||"Venue to be confirmed"} {v.city}</p><p>{v.registrationType?<EventPriceLabel event={{mode:v.mode,registration_settings:{paid:v.registrationType==="paid",fee:v.registrationFee}}}/>:"Choose Free or Paid to preview pricing"}</p><p>{v.registrationMethod==="website"?"Register directly on the website":v.registrationMethod==="google"?"Register through Google Form":"Registration closed"}</p><p>Paid submissions require RCBC payment verification and approval. This preview does not create a booking.</p></aside>}
          {admin && v.status === "published" && <p className="tp-note">Saving publishes this activity on the website. It confirms RCBC has checked the details and has permission to publish them.</p>}
          <div className="tp-actions" style={{ marginTop: "1.5rem" }}>
            {admin ? (
              <>
                <button
                  type="button"
                  className="tp-btn"
                  disabled={uploading > 0}
                  onClick={() => save("publish")}

                >
                  {v.status==="published" ? "Review and publish" : "Save activity"}
                </button>
                <button
                  type="button"
                  className="tp-btn tp-btn-ghost"
                  disabled={uploading > 0}
                  onClick={() => save("draft")}
                >
                  Save as Draft
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  className="tp-btn"
                  disabled={uploading > 0}
                  onClick={() => save("submit")}
                >
                  Submit for Admin review
                </button>
                <button
                  type="button"
                  className="tp-btn tp-btn-ghost"
                  disabled={uploading > 0}
                  onClick={() => save("draft")}
                >
                  Save as draft
                </button>
              </>
            )}
            <button
              type="button"
              className="tp-btn tp-btn-ghost"
              onClick={() => setEditing(null)}
            >
              Cancel
            </button>
          </div>
        </form>
      </>
    );
  }

  // Action buttons for one activity, shared by the card and table views.
  function renderActions(a) {
    return (
      <>
        <div className="tp-activity-actions">
          <span className="tp-activity-reference">{a.activityReference} · {a.organiserKind || 'rcbc'} · {a.organiserName || 'RCBC'}{a.postponedAt?' · Postponed':''}</span>
          {admin && <Link className="tp-btn tp-btn-ghost" to={'/admin/participants?activity='+a.id}>View participants</Link>}
          {(admin ||
            (!a.cancelledAt &&
              ["draft", "returned"].includes(a.status) &&
              a.created_by === state.session?.id)) && (
            <button
              type="button"
              className="tp-btn tp-btn-ghost"
              style={{ minHeight: "36px", padding: "4px 12px", fontSize: "0.85rem" }}
              onClick={() => open(a)}
            >
              Edit
            </button>
          )}

          <details className="tp-more-actions"><summary>More actions</summary><div className="tp-more-actions-content">
          {admin && !a.cancelledAt && ['approved','published'].includes(a.status) && <button type="button" className="tp-btn tp-btn-ghost" onClick={async()=>{if(a.postponedAt){const date=window.prompt('New start date and time (YYYY-MM-DDTHH:mm)',a.date);if(!date)return;const endDate=window.prompt('New end date and time (YYYY-MM-DDTHH:mm)',a.endDate);if(endDate)await dispatch({type:'ACTIVITY_RESUME',id:a.id,date,endDate});}else{const comment=window.prompt('Reason for postponement');if(comment?.trim())await dispatch({type:'ACTIVITY_POSTPONE',id:a.id,comment});}}}>{a.postponedAt?'Reschedule':'Postpone'}</button>}
          {(admin ||
            (["draft", "returned"].includes(a.status) &&
              a.created_by === state.session?.id)) && (
            <button
              type="button"
              className="tp-btn tp-btn-ghost"
              style={{ minHeight: "36px", padding: "4px 12px", fontSize: "0.85rem", color: "#b91c1c", borderColor: "#fca5a5" }}
              onClick={() => setDeletingActivity(a)}
              title="Permanently delete this activity"
            >
              Delete
            </button>
          )}

          {admin && (
            <>
              {a.status === "approved" && !a.cancelledAt && (
                <button
                  type="button"
                  className="tp-btn"
                  style={{ minHeight: "36px", padding: "4px 12px", fontSize: "0.85rem" }}
                  onClick={() => review(a.id, "published")}
                >
                  Publish
                </button>
              )}

              {a.status === "published" && !a.cancelledAt && (
                <button
                  type="button"
                  className="tp-btn tp-btn-ghost"
                  style={{ minHeight: "36px", padding: "4px 12px", fontSize: "0.85rem" }}
                  onClick={() => review(a.id, "unpublished")}
                >
                  Unpublish
                </button>
              )}

              {["approved", "published"].includes(a.status) &&
                !a.cancelledAt &&
                cancelling?.id !== a.id && (
                  <button
                    type="button"
                    className="tp-btn tp-btn-ghost"
                    style={{ minHeight: "36px", padding: "4px 12px", fontSize: "0.85rem", color: "#b91c1c", borderColor: "#fca5a5" }}
                    onClick={() => setCancelling({ id: a.id, reason: "", error: "" })}
                  >
                    Cancel
                  </button>
                )}

              {(a.status === "verified" || (a.cancelledAt && a.status !== "archived")) && (
                <button
                  type="button"
                  className="tp-btn tp-btn-ghost"
                  style={{ minHeight: "36px", padding: "4px 12px", fontSize: "0.85rem" }}
                  onClick={() => review(a.id, "archived")}
                >
                  Archive
                </button>
              )}
            </>
          )}
          </div></details>
        </div>

        {/* Cancel prompt sub-row */}
        {cancelling?.id === a.id && (
          <div style={{ marginTop: "10px", textAlign: "left", background: "#fef2f2", border: "1px solid #fecaca", padding: "10px", borderRadius: "8px" }}>
            <Field id={`cancel-${a.id}`} label="Reason for cancellation" example="Briefly explain why this activity is being cancelled." error={cancelling.error}>
              <textarea
                id={`cancel-${a.id}`}
                rows="2"
                value={cancelling.reason}
                onChange={(e) =>
                  setCancelling({ ...cancelling, reason: e.target.value, error: "" })
                }
                aria-invalid={Boolean(cancelling.error)}
                aria-describedby={describe(`cancel-${a.id}`, cancelling.error)}
                placeholder="e.g. Rescheduled due to speaker availability..."
              />
            </Field>
            <div className="tp-actions" style={{ marginTop: "8px" }}>
              <button
                type="button"
                className="tp-btn"
                style={{ minHeight: "36px", padding: "4px 12px", fontSize: "0.85rem", background: "#b91c1c" }}
                onClick={confirmCancel}
              >
                Confirm
              </button>
              <button
                type="button"
                className="tp-btn tp-btn-ghost"
                style={{ minHeight: "36px", padding: "4px 12px", fontSize: "0.85rem" }}
                onClick={() => setCancelling(null)}
              >
                Keep Activity
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  // LISTING VIEW
  return (
    <>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem", flexWrap: "wrap", gap: "1rem" }}>
        <div>
          <h1 style={{ margin: 0 }}>{pageTitle || (admin ? "Events & workshops" : "My Training Activities")}</h1>
          {(admin || pageSubtitle) && (
            <p style={{ margin: "0.25rem 0 0", color: "var(--color-neutral-600)", fontSize: "0.95rem" }}>
              {pageSubtitle || "Add and manage community events, workshops, dialogues and online sessions."}
            </p>
          )}
        </div>
        <button
          className="tp-btn"
          onClick={() => open(null)}
          style={{ minWidth: "180px", whiteSpace: "nowrap" }}
        >
          {addLabel}
        </button>
      </div>
      {!admin && <TrainerDisclaimer />}

      {/* Metric Stats Cards */}
      <div className="tp-stats">
        <div className="tp-stat">
          <span>Matching activities</span>
          <strong>{totalCount}</strong>
        </div>
        <div className="tp-stat">
          <span>On the website</span>
          <strong style={{ color: "var(--color-purple-600)" }}>
            {filteredActivities.filter((a) => admin ? a.isPublic : a.status === "published" && !a.cancelledAt).length}
          </strong>
        </div>
        <div className="tp-stat">
          <span>{admin ? "Needs publication review" : "Draft or waiting for review"}</span>
          <strong style={{ color: "#b45309" }}>
            {filteredActivities.filter((a) => !a.cancelledAt && (admin ? a.contentApprovalStatus === "pending" : ["draft", "submitted", "returned"].includes(a.status))).length}
          </strong>
        </div>
        <div className="tp-stat">
          <span>Finished or archived</span>
          <strong style={{ color: "var(--color-neutral-600)" }}>
            {filteredActivities.filter((a) => ["completed", "verified", "archived"].includes(a.status) || Boolean(a.cancelledAt)).length}
          </strong>
        </div>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="tp-filter-bar">
        <input
          type="text"
          className="tp-search-input"
          placeholder="🔍 Search events by title, venue, city, description..."
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setPage(1);
          }}
          aria-label="Search activities"
        />

        <select
          className="tp-select-filter"
          value={filterType}
          onChange={(e) => {
            setFilterType(e.target.value);
            setPage(1);
          }}
          aria-label="Filter by type"
        >
          <option value="all">All Types</option>
          {(admin ? ALL_ADMIN_TYPES : ACTIVITY_TYPES).map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>

        {!fixedMode && <select
          className="tp-select-filter"
          value={filterMode}
          onChange={(e) => {
            setFilterMode(e.target.value);
            setPage(1);
          }}
          aria-label="Filter by mode"
        >
          <option value="all">All Modes</option>
          <option value="Online">Online</option>
          <option value="Physical">Physical</option>
        </select>}

        <select
          className="tp-select-filter"
          value={filterStatus}
          onChange={(e) => {
            setFilterStatus(e.target.value);
            setPage(1);
          }}
          aria-label="Filter by status"
        >
          <option value="all">All Statuses</option>
          <option value="upcoming">Upcoming</option>
          <option value="inprogress">In progress</option>
          <option value="completed">Completed</option>
          <option value="draft">Draft</option>
          <option value="submitted">Waiting for RCBC review</option>
          <option value="returned">Returned</option>
          <option value="archived">Archived</option>
          <option value="cancelled">Cancelled</option>
        </select>

        {allCities.length > 0 && (
          <select
            className="tp-select-filter"
            value={filterCity}
            onChange={(e) => {
              setFilterCity(e.target.value);
              setPage(1);
            }}
            aria-label="Filter by city"
          >
            <option value="all">All Cities</option>
            {allCities.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        )}

        {hasActiveFilters && (
          <button
            type="button"
            className="tp-btn tp-btn-ghost"
            style={{ minHeight: "42px", padding: "6px 14px", fontSize: "0.88rem" }}
            onClick={resetFilters}
          >
            Reset Filters
          </button>
        )}
      </div>

      {/* Results Header & Items Per Page */}
      <div className="tp-table-meta">
        <div>
          Showing <strong>{totalCount === 0 ? 0 : (safePage - 1) * pageSize + 1}</strong>–
          <strong>{Math.min(safePage * pageSize, totalCount)}</strong> of{" "}
          <strong>{totalCount}</strong> activities
          {hasActiveFilters && " (filtered)"}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <div className="ev-view-toggle" role="group" aria-label="Choose view">
            <button type="button" aria-pressed={view === "cards"} onClick={() => setView("cards")}>Cards</button>
            <button type="button" aria-pressed={view === "table"} onClick={() => setView("table")}>Table</button>
          </div>
          <label htmlFor="tp-page-size-select" style={{ fontSize: "0.88rem" }}>Rows per page:</label>
          <select
            id="tp-page-size-select"
            value={pageSize}
            onChange={(e) => {
              setPageSize(Number(e.target.value));
              setPage(1);
            }}
            style={{ padding: "4px 8px", borderRadius: "6px", border: "1px solid var(--color-purple-400)" }}
          >
            <option value="12">12</option>
            <option value="24">24</option>
            <option value="48">48</option>
          </select>
        </div>
      </div>

      {/* Main Data Table */}
      {totalCount === 0 ? (
        <div className="tp-card" style={{ textAlign: "center", padding: "40px 20px" }}>
          <p style={{ fontSize: "1.1rem", color: "var(--color-purple-600)", margin: 0 }}>
            {hasActiveFilters
              ? "No activities matched your search or filters."
              : `Nothing here yet. Click "${addLabel}" to add your first one.`}
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              className="tp-btn tp-btn-ghost"
              style={{ marginTop: "1rem" }}
              onClick={resetFilters}
            >
              Clear Filters
            </button>
          )}
        </div>
      ) : view === "cards" ? (
        <ul className="ev-grid">
          {pagedActivities.map((a) => (
            <EventCard key={a.id} activity={a} wide={cancelling?.id === a.id}
              status={<StatusChip status={timeStatus(a)} labels={STATUS_LABEL} />}>
              {renderActions(a)}
            </EventCard>
          ))}
        </ul>
      ) : (
        <div className="tp-table-wrap">
          <table className="tp-table">
            <thead>
              <tr>
                <th style={{ minWidth: "220px" }}>Title &amp; Type</th>
                <th style={{ minWidth: "150px" }}>Date &amp; Schedule</th>
                <th style={{ minWidth: "140px" }}>Mode &amp; Location</th>
                <th style={{ minWidth: "150px" }}>Capacity &amp; Deadline</th>
                <th style={{ minWidth: "110px" }}>Status</th>
                <th style={{ minWidth: "180px", textAlign: "right" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {pagedActivities.map((a) => {
                const isDeadlinePassed =
                  a.registrationDeadline && new Date() > new Date(a.registrationDeadline);
                return (
                  <tr key={a.id}>
                    <td>
                      <div style={{ fontWeight: 700, color: "var(--color-neutral-900)", marginBottom: "4px" }}>
                        {a.title}
                      </div>
                      <div style={{ display: "flex", gap: "6px", alignItems: "center", flexWrap: "wrap", marginBottom: "4px" }}>
                        <span style={{ fontSize: "0.78rem", fontWeight: 700, background: "var(--color-purple-100)", color: "var(--color-purple-600)", padding: "2px 8px", borderRadius: "4px" }}>
                          {a.type}
                        </span>
                        {(a.audience || a.suitableFor) && (
                          <span style={{ fontSize: "0.82rem", color: "var(--color-neutral-600)" }}>
                            🎯 Suitable for: <strong>{a.audience || a.suitableFor}</strong>
                          </span>
                        )}
                      </div>
                      {a.trainers?.length > 0 && (
                        <div style={{ fontSize: "0.82rem", color: "var(--color-purple-600)", marginTop: "3px" }}>
                          👤 Assigned Trainers:{" "}
                          <strong>
                            {a.trainers
                              .map((t) =>
                                t.name
                                  ? (t.role ? `${t.name} (${t.role})` : t.name)
                                  : availableTrainers.find((p) => p.id === t.trainerId)?.name || "Trainer"
                              )
                              .join(", ")}
                          </strong>
                        </div>
                      )}
                      {a.cancelledAt && (
                        <div style={{ color: "#991b1b", fontSize: "0.82rem", marginTop: "4px" }}>
                          ⚠️ Cancelled: {a.cancellation_reason}
                        </div>
                      )}
                      {a.status === "returned" && a.adminComment && (
                        <div style={{ color: "#b45309", fontSize: "0.82rem", marginTop: "4px" }}>
                          Admin Note: {a.adminComment}
                        </div>
                      )}
                    </td>

                    <td>
                      <div style={{ fontWeight: 600, color: "var(--color-neutral-700)" }}>
                        {fmtDate(a.date)}
                      </div>
                      {a.plannedHours && (
                        <div style={{ fontSize: "0.82rem", color: "var(--color-neutral-500)" }}>
                          ⏱️ {a.plannedHours} hrs
                        </div>
                      )}
                    </td>

                    <td>
                      <span className={`tp-badge-mode ${a.mode === "Online" ? "tp-badge-online" : "tp-badge-physical"}`}>
                        {a.mode}
                      </span>
                      <div style={{ fontSize: "0.85rem", color: "var(--color-neutral-600)", marginTop: "4px" }}>
                        {a.mode === "Online"
                          ? "Online"
                          : a.venue && a.city && a.venue !== a.city && !a.venue.toLowerCase().includes(a.city.toLowerCase())
                          ? `${a.venue}, ${a.city}`
                          : a.venue || a.city || "—"}
                      </div>
                    </td>

                    <td>
                      <div style={{ fontSize: "0.88rem" }}>
                        👥 {a.capacity ? `${a.capacity} seats` : "No limit"}
                      </div>
                      {a.registrationDeadline ? (
                        <div style={{ fontSize: "0.82rem", color: isDeadlinePassed ? "#dc2626" : "var(--color-neutral-500)", marginTop: "2px" }}>
                          ⏳ {fmtDate(a.registrationDeadline)}
                          {isDeadlinePassed && <span style={{ fontWeight: 700 }}> (Closed)</span>}
                        </div>
                      ) : (
                        <div style={{ fontSize: "0.82rem", color: "var(--color-neutral-500)" }}>No deadline</div>
                      )}
                    </td>

                    <td>
                      <StatusChip status={timeStatus(a)} labels={STATUS_LABEL} />
                    </td>

                    <td style={{ textAlign: "right" }}>{renderActions(a)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="tp-pagination">
          <button
            type="button"
            className="tp-page-btn"
            disabled={safePage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            aria-label="Previous page"
          >
            ‹ Prev
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => {
            // Show first page, last page, and pages around current page
            if (num === 1 || num === totalPages || (num >= safePage - 2 && num <= safePage + 2)) {
              return (
                <button
                  key={num}
                  type="button"
                  className={`tp-page-btn ${num === safePage ? "active" : ""}`}
                  onClick={() => setPage(num)}
                  aria-label={`Page ${num}`}
                  aria-current={num === safePage ? "page" : undefined}
                >
                  {num}
                </button>
              );
            }
            if (num === safePage - 3 || num === safePage + 3) {
              return <span key={num} style={{ padding: "0 4px", color: "var(--color-purple-600)" }}>…</span>;
            }
            return null;
          })}

          <button
            type="button"
            className="tp-page-btn"
            disabled={safePage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            aria-label="Next page"
          >
            Next ›
          </button>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deletingActivity && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 99999, padding: "1rem" }}>
          <div style={{ background: "#fff", borderRadius: "10px", maxWidth: "480px", width: "100%", padding: "1.5rem", boxShadow: "0 20px 25px -5px rgba(0,0,0,0.2)" }}>
            <h3 style={{ margin: "0 0 0.5rem", color: "#991b1b" }}>Confirm Activity Deletion</h3>
            <p style={{ margin: "0 0 1rem", color: "var(--color-neutral-600)", fontSize: "0.95rem" }}>
              Are you sure you want to permanently delete <strong>{deletingActivity.title}</strong>? This will remove the event, its trainer assignments, and any linked attendance records. This action cannot be undone.
            </p>
            <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.75rem" }}>
              <button type="button" className="tp-btn tp-btn-ghost" onClick={() => setDeletingActivity(null)}>
                Cancel
              </button>
              <button type="button" className="tp-btn" style={{ background: "#dc2626", borderColor: "#dc2626", color: "#fff" }} onClick={confirmDeleteActivity}>
                Yes, Delete Permanently
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
