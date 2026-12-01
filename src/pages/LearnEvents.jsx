import Trans from "../i18n/Trans";
import { WhatsAppShare, LastReviewed } from '../components/PublicFeatures';
import { eventPath, eventSchema } from '../../shared/public-features';
import PublishedRecords from "../components/PublishedRecords";
import {publicTrainer} from '../../shared/trainer-governance';
import {ASSESSMENT_LABEL} from '../../shared/teaching-eligibility';
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { mapApprovedLearningResource, orderWebinars, publicLink, resourceQaExternalLink, resourceQaFolder, topicDateFields } from '../../shared/online-education';
import { qaFolderCatalog } from '../../shared/qa-folder-catalog.js';
import { onlineHeadingText } from '../../shared/online-headings';
import EventRegistration from '../components/EventRegistration';
import EventPriceLabel from '../components/EventPriceLabel';
import ProgrammeIntakes from '../components/ProgrammeIntakes';
import {DcsCourseDetails, AdfmPartnership, DcsPathwayLine, pathwayRole} from '../components/DcsProgrammeGuidance';
import {dcsProgrammeRecords, programmeLink} from '../../shared/programme-intakes';
import '../components/EventDetails.css';
import {lockDialogScroll} from '../components/dialogScroll';
import {eventDate,eventTime,eventDateTime,eventTimeRange} from '../../shared/event-dates';
import {isPlannedProgramme} from '../../shared/programme-intakes';
import { createPortal } from "react-dom";
import { Link, useLocation, useParams } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import TrainerDisclaimer from "../components/TrainerDisclaimer";

import educationImage from "../assets/understand-dementia.jpg";
import trainingImage from "../assets/Group_Photo_2.png";
import webinarImage from "../assets/learning-events.jpg";
import eventImage from "../assets/Get-involved-hero.png";
import beachImage from "../assets/Adelaide-Beach-volunteers.png";
import cataractsPoster from "../assets/Online_webinar/A_Practical_Webinar_on_Cataracts.jpg";
import alzheimers101Poster from "../assets/Online_webinar/Alzheimer's_101_Eye-Opening_Facts_About.jpg";
import earlyDetectionPoster from "../assets/Online_webinar/Early_Detection&Monitoring_of_Dementia(Chinese).jpg";
import wellnessPoster from "../assets/Online_webinar/Embracing_Wellness_Aging_with_Dignity_in_Sarawak.jpg";
import caregiverPoster from "../assets/Online_webinar/Essential_Care_Practical_Tips_for_Alzheimer's_Caregivers.jpg";
import toothLossPoster from "../assets/Online_webinar/Is_Tooth_Loss_Really_Part_of_Getting_Older_Webinar.jpg";
import TrainerPortalCallout from "../components/TrainerPortalCallout/TrainerPortalCallout";
import decisionPoster from "../assets/Online_webinar/Making_the_most_Suitable_Decision.jpg";
import womenCarePoster from "../assets/Online_webinar/Peranan_Wanita_Dalam_Penjagaan_Alzheimer(Malay).jpg";
import awarenessPoster from "../assets/Online_webinar/Poster_Alzheimer's_Awareness_Webinar.jpg";
import safeHomePoster from "../assets/Online_webinar/Safe_Space_Adapting_the_Home_for_Alzheimer's_Care.jpg";
import osteoporosisPoster from "../assets/Online_webinar/Silent_but_Serious_Understanding_and_Preventing_OSTEOPOROSIS.jpg";
import caregiverSupportImg from "../assets/caregiver-support.jpg";
import healthcareSupportImg from "../assets/healthcare-support.jpg";
import dcsFamilyPoster from "../assets/Certified_Trainer_Webinar/What_is_DCS-Family_16th_May_2026_Poster.jpg";
import dcsFamilyImage from "../assets/Certified_Trainer_Webinar/What_is_DCS-Family_16th_May_2026.jpg";
import oralHealthQa from "../assets/Grouped_Q&A/Oral Health Webinar/page1.jpg";
import preventionQa from "../assets/Grouped_Q&A/Prevention&Early Detection (Chinese)/page1.jpg";
import missingPiecesQa from "../assets/Grouped_Q&A/Understanding the Missing Pieces/page1.jpg";

import yearlyCalendar2026Poster from "../assets/Yearly_Activities(Past&Future)/1st_Half_Yearly_Activity_Calender_2026(Finding the missing pieces).jpg";
import dialogueImg1 from "../assets/Dialogue/2025_8_16.jpg";
import dialogueImg2 from "../assets/Dialogue/2025_8_16(1).jpg";
import newsSinChew from "../assets/News/Malaysia_Sin_Chew_Daily.jpg";
import newsSeeHua from "../assets/News/See_Hua_Daily_News.jpg";
import adfmPoster from "../assets/Certified_Trainer_Webinar/ADFM_Certified_Trainers_Poster.jpg";
import facilitatorInfo from "../assets/Certified_Trainer_Webinar/Facilitator_Certified_ADFM_Trainer/Facilitator_Information.jpg";

import {
  pageInfo,
  sectionOrder,
  pathFor,
  activityTypes,
  modes,
  cities,
  languages,
} from "../data/learn-events-data";
import "./LearnEvents.css";
import ReadMore from "../components/ReadMore/ReadMore";

function formatActivityDate(val) { return val ? eventDate(val) : ''; }
function formatActivityTime(start,end,plannedHours) { return start ? eventTimeRange(start,end,plannedHours) : ''; }
function formatDeadlineDate(val) { return val ? eventDateTime(val)+' (Malaysia time)' : ''; }

function isEventClosed(event) {
  if (!event) return false;
  if (event.status === "cancelled" || event.status === "completed") return false;
  if (event.isClosed) return true;
  if (event.registrationDeadline) {
    const dl = new Date(event.registrationDeadline);
    if (!Number.isNaN(dl.getTime()) && new Date() > dl) return true;
  }
  return false;
}

function usePublicActivities() {
  const {translateContent}=useLanguage();
  const [rows, setRows] = useState([]);
  const [loadError,setLoadError]=useState('');
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    let active = true;
    fetch('/api/activities')
      .then(r => { if (!r.ok) throw new Error('Activities unavailable'); return r.json(); })
      .then(data => {
        if(!Array.isArray(data))throw new Error('Invalid event response');
        if (active) {
          setLoaded(true);
          setRows(data.map(a => {
            const isCancelled = Boolean(a.cancelled_at);
            const isCompleted = ['completed', 'verified', 'archived'].includes(a.status);
            const dl = a.registration_deadline ? new Date(a.registration_deadline) : null;
            const isClosed = !isCancelled && !isCompleted && dl && !Number.isNaN(dl.getTime()) && (new Date() > dl);
            const trainerList = a.trainers || [];
            const speakerNames = trainerList
              .map(t => t.name ? (t.role ? `${t.name} (${t.role})` : t.name) : '')
              .filter(Boolean)
              .join(', ');
            const primaryTrainerId = a.trainerId || (trainerList[0]?.trainerId ?? null);
            const primarySpeaker = a.speaker || speakerNames || "RCBC Hope Care Facilitators";
            const audienceVal = a.suitableFor || a.audience || "General public, caregivers and families";
            const cityVal = a.city || (a.mode === "Online" ? "Online" : "Sarawak");
            const venueVal = a.venue || a.location || (a.mode === "Online" ? "Online" : "");
            const fullLoc = a.mode === "Online"
              ? "Online"
              : (venueVal && cityVal && venueVal !== cityVal && !venueVal.toLowerCase().includes(cityVal.toLowerCase())
                  ? `${venueVal}, ${cityVal}`
                  : (venueVal || cityVal || "Sarawak"));

            return {
              ...a,
              rawDate: a.starts_at,
              endDate: a.ends_at,
              plannedHours: a.planned_hours,
              date: formatActivityDate(a.starts_at),
              time: formatActivityTime(a.starts_at, a.ends_at, a.planned_hours),
              registrationLink: a.registration_link,
              poster: resolveMediaImage(a.poster_url, webinarImage),
              location: fullLoc,
              venue: venueVal,
              city: cityVal,
              fullLocation: fullLoc,
              suitableFor: audienceVal,
              audience: audienceVal,
              speaker: primarySpeaker,
              trainerId: primaryTrainerId,
              trainers: trainerList,
              registrationDeadline: a.registration_deadline,
              registrationDeadlineFormatted: formatDeadlineDate(a.registration_deadline),
              capacity: a.capacity,
              isClosed,
              status: isCancelled ? 'cancelled' : a.postponed_at ? 'postponed' : isCompleted ? 'completed' : isClosed ? 'registration-closed' : 'upcoming'
            };
          }));
        }
      })
      .catch(() => { if(active)setLoadError('Unable to load events. Please refresh to try again.'); });
    return () => { active = false; };
  }, []);
  const result=translateContent(rows,'activities').map(row=>{
    const location=row.mode==='Online'?'Online':row.venue&&row.city&&!row.venue.toLowerCase().includes(row.city.toLowerCase())?row.venue+', '+row.city:row.venue||row.city||row.location;
    return {...row,suitableFor:row.audience||row.suitableFor,location,fullLocation:location};
  });
  result.loadError=loadError;
  result.loaded=loaded || Boolean(loadError);
  return result;
}

function useLearnEventsContent() {
  const {translateContent}=useLanguage();
  const [content, setContent] = useState({});
  useEffect(() => {
    let active = true;
    const refresh = () => fetch('/api/public/learn-events-content', {cache:'no-store'})
      .then(r => { if (!r.ok) throw new Error('CMS unavailable'); return r.json(); })
      .then(data => {
        if (active && data && typeof data === 'object' && Object.keys(data).length > 0) {
          setContent(data);
        }
      })
      .catch(() => { if(active)setContent({_loadError:'Unable to load page content. Please refresh to try again.'}); });
    refresh();
    window.addEventListener('focus',refresh);
    return () => { active = false; window.removeEventListener('focus',refresh); };
  }, []);
  return translateContent(content,'cms');
}

function resolveMediaImage(src, fallback) {
  if (!src) return fallback;
  if (typeof src === "object") return src;
  if (typeof src === "string") {
    if (src.startsWith("http://") || src.startsWith("https://") || src.startsWith("/api/files/")) return src;
    if (src.includes("cataracts") || src.includes("Cataracts")) return cataractsPoster;
    if (src.includes("alzheimers-101") || src.includes("Alzheimer's_101") || src.includes("Eye-Opening")) return alzheimers101Poster;
    if (src.includes("early-detection") || src.includes("Early_Detection")) return earlyDetectionPoster;
    if (src.includes("wellness") || src.includes("Embracing_Wellness")) return wellnessPoster;
    if (src.includes("caregiver") || src.includes("Essential_Care")) return caregiverPoster;
    if (src.includes("tooth-loss") || src.includes("Tooth_Loss")) return toothLossPoster;
    if (src.includes("decisions") || src.includes("Suitable_Decision")) return decisionPoster;
    if (src.includes("women") || src.includes("Peranan_Wanita")) return womenCarePoster;
    if (src.includes("awareness") || src.includes("Awareness_Webinar")) return awarenessPoster;
    if (src.includes("safe-home") || src.includes("Safe_Space")) return safeHomePoster;
    if (src.includes("osteoporosis") || src.includes("OSTEOPOROSIS")) return osteoporosisPoster;
    if (src.includes("dcs-family")) return dcsFamilyPoster;
    if (src.includes("adfm")) return adfmPoster;
    if (src.includes("yearly-calendar") || src.includes("yearlyCalendar")) return yearlyCalendar2026Poster;
    if (src.includes("dialogue-1") || src.includes("2025_8_16(1)")) return dialogueImg1;
    if (src.includes("dialogue-2") || src.includes("2025_8_16")) return dialogueImg2;
    if (src.includes("sinchew") || src.includes("Sin_Chew")) return newsSinChew;
    if (src.includes("seehua") || src.includes("See_Hua")) return newsSeeHua;
    if (src.includes("Group_Photo_2")) return trainingImage;
    if (src.includes("webinar")) return webinarImage;
  }
  return src || fallback;
}

/* ---- image resolver ---- */
const imageMap = {
  "understand-dementia": educationImage,
  Group_Photo_2: trainingImage,
  "learning-events": webinarImage,
  "Get-involved-hero": eventImage,
  "Adelaide-Beach-volunteers": beachImage,
};

const qaResources = [
  { title: "Oral Health Webinar Q&A", language: "English", image: oralHealthQa, pages: 14, images: [oralHealthQa] },
  { title: "Prevention & Early Detection Q&A", language: "中文", image: preventionQa, pages: 5, images: [preventionQa] },
  { title: "Understanding the Missing Pieces Q&A", language: "English", image: missingPiecesQa, pages: 4, images: [missingPiecesQa] },
];

const qaImageModules = import.meta.glob("../assets/Grouped_Q&A/**/*.jpg", {
  eager: true,
  query: "?url",
  import: "default",
});

function qaFolderAssetPath(folderName) {
  return `Grouped_Q&A/${folderName}/`.replace(/\\/g, '/');
}

function getQaImages(folderName, fallback) {
  const needle = qaFolderAssetPath(folderName);
  const images = Object.entries(qaImageModules)
    .filter(([path]) => path.replace(/\\/g, '/').includes(needle))
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([, url]) => url);
  return images.length > 0 ? images : fallback;
}

function qaViewerForActivityId(activityId, fallbackTitle, fallbackLanguage) {
  const match = qaFolderCatalog.find((row) => row.activityId === String(activityId));
  if (!match) return null;
  const images = getQaImages(match.folder, []);
  if (!images.length) return null;
  return {
    title: fallbackTitle || match.resourceTitle,
    language: fallbackLanguage || 'English',
    images,
    pages: images.length,
  };
}

function qaViewerForResource(resource) {
  const folder = resourceQaFolder(resource);
  if (folder) {
    const images = getQaImages(folder, []);
    if (images.length) {
      return { title: resource.title, language: resource.language || 'English', images, pages: images.length };
    }
  }
  if (resource.activity_id) return qaViewerForActivityId(resource.activity_id, resource.title, resource.language);
  return null;
}

qaResources[0].images = getQaImages("Oral Health Webinar", qaResources[0].images);
qaResources[1].images = getQaImages("Prevention&Early Detection (Chinese)", qaResources[1].images);
qaResources[2].images = getQaImages("Understanding the Missing Pieces", qaResources[2].images);
qaResources.forEach(resource => { resource.pages = resource.images.length; });


/* ---- status badge ---- */
function StatusBadge({ status }) {
  const {t,translateLabel}=useLanguage();
  const labels = {
    upcoming: t.learnEvents.statusLabels.upcoming,
    completed: t.learnEvents.statusLabels.completed,
    "registration-closed": t.learnEvents.statusLabels.closed,
    cancelled: t.learnEvents.statusLabels.cancelled,
  };
  return (
    <span className={`status-badge status-${status}`}>
      {labels[status] || status}
    </span>
  );
}

/* ---- mode icon ---- */
function ModeIcon({ mode }) {
  const {t,translateLabel}=useLanguage();
  if (mode === "Online") {
    return (
      <span className="mode-tag mode-online">
        <svg
          viewBox="0 0 24 24"
          width="14"
          height="14"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="2" y="4" width="20" height="14" rx="2" />
          <path d="M8 21h8M12 18v3" />
        </svg>
        {t.learnEvents.priceLabels.online}
      </span>
    );
  }
  return (
    <span className="mode-tag mode-physical">
      <svg
        viewBox="0 0 24 24"
        width="14"
        height="14"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
      {t.learnEvents.priceLabels.physical}
    </span>
  );
}

/* ================================================================
   ACTIVITY LANDING PAGE MODAL
   Reusable detail view for any activity — matches PDF Section 4
   ================================================================ */
function ResourceQaAction({ resource, className, onOpenQa, compact = false }) {
  const viewer = qaViewerForResource(resource);
  const qaExternalUrl = resourceQaExternalLink(resource);
  const type = resource.resource_type || resource.type;
  const videoTargetUrl = type !== 'Q&A' ? publicLink(resource.url) : '';
  if (type === 'Q&A') {
    if (viewer) {
      return (
        <button type="button" className={className || 'resource-action-btn resource-btn-qa'} onClick={() => onOpenQa(viewer)}>
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
            <circle cx="9" cy="9" r="2" />
            <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
          </svg>
          {compact ? <Trans id="educationQAOpenInline">Open Q&amp;A viewer</Trans> : <Trans id="qaReviewSimple">Review Q&amp;A →</Trans>}
        </button>
      );
    }
    if (qaExternalUrl) {
      return (
        <a className={className || 'resource-action-btn resource-btn-qa'} href={qaExternalUrl} target="_blank" rel="noreferrer">
          <Trans id="qaReview">Review Q&amp;A ↗</Trans>
        </a>
      );
    }
    if (resourceQaFolder(resource)) {
      return <span><Trans id="qaUnavailable">Q&amp;A material not yet available</Trans></span>;
    }
    return null;
  }
  if (videoTargetUrl) {
    return (
      <a href={videoTargetUrl} target="_blank" rel="noreferrer">
        <Trans id="educationResourceOpen">Open resource</Trans> ↗
      </a>
    );
  }
  return null;
}

function ActivityLearningResources({activityId,onOpenQa}){
 const [rows,setRows]=useState([]),[error,setError]=useState('');
 const {translateContent}=useLanguage();
 useEffect(()=>{let active=true;setRows([]);setError('');fetch('/api/public/activity-resources?activity='+activityId).then(r=>{if(!r.ok)throw Error();return r.json();}).then(data=>{if(active)setRows(data);}).catch(()=>{if(active)setError('Learning resources could not be loaded. Please refresh to try again.');});return()=>{active=false;};},[activityId]);
 if(error)return <p role="status"><Trans id="educationResourceError">Learning resources could not be loaded. Please refresh to try again.</Trans></p>;
 if(!rows.length)return null;
 return <section className="event-detail-description event-detail-resources"><h3><Trans id="educationResources">Approved learning resources</Trans></h3><ul className="event-resource-list">{translateContent(rows,'records/learning_resources').map(r=>{
  const showGenericOpen = !resourceQaFolder(r) && publicLink(r.url) && (r.resource_type || r.type) !== 'Q&A' && !['Recording','Video'].includes(r.resource_type || r.type);
  return <li key={r.id} className="event-resource-item"><strong>{r.title}</strong><p>{r.description}</p><div className="event-resource-actions"><ResourceQaAction resource={r} className="resource-action-btn resource-btn-qa" onOpenQa={onOpenQa} />{showGenericOpen&&<a className="event-resource-link" href={publicLink(r.url)} target="_blank" rel="noreferrer"><Trans id="educationResourceOpen">Open resource</Trans> ↗</a>}</div></li>;
 })}</ul></section>;
}
function ActivityModal({ activity, onClose, standalone = false }) {
  const [managedRegistration,setManagedRegistration]=useState(null);
  const [selectedQa,setSelectedQa]=useState(null);
  const {t,translateLabel}=useLanguage();
  const am=t.learnEvents?.activityModal||{};
  const dialogRef=useRef(null),closeRef=useRef(onClose);
  useEffect(()=>{closeRef.current=onClose;},[onClose]);
  useEffect(()=>{
    if(!activity || standalone)return;
    const previous=document.activeElement,unlock=lockDialogScroll();
    dialogRef.current?.focus({preventScroll:true});
    const keyboard=e=>{
      if(!dialogRef.current?.contains(e.target))return;
      if(e.key==='Escape'){e.preventDefault();closeRef.current();return;}
      if(e.key!=='Tab')return;
      const controls=[...dialogRef.current.querySelectorAll('a[href],button:not(:disabled),input:not(:disabled),textarea:not(:disabled),select:not(:disabled),summary')].filter(el=>el.getClientRects().length);
      const first=controls[0],last=controls.at(-1);
      if(!first){e.preventDefault();return;}
      if(e.shiftKey&&(document.activeElement===first||document.activeElement===dialogRef.current)){e.preventDefault();last.focus();}
      else if(!e.shiftKey&&(document.activeElement===last||document.activeElement===dialogRef.current)){e.preventDefault();first.focus();}
    };
    document.addEventListener('keydown',keyboard);
    return()=>{document.removeEventListener('keydown',keyboard);unlock();previous?.focus?.();};
  },[activity?.id, standalone]);
  if(!activity)return null;
  const completed=['completed','verified','archived'].includes(activity.status);
  const poster=typeof activity.poster==='string'&&(/^https?:\/\//i.test(activity.poster)||activity.poster.startsWith('/'))?activity.poster:'';
  const recording=publicLink(activity.recordingLink);
  const Heading = standalone ? "h1" : "h2";
  const content = <div className={standalone ? "event-page" : "event-detail-backdrop"} onMouseDown={e=>{if(e.target===e.currentTarget)onClose?.();}}>
    <section className="event-detail-dialog" role={standalone ? undefined : "dialog"} aria-modal={standalone ? undefined : true} aria-labelledby="event-detail-title" tabIndex={-1} ref={dialogRef}>
      <div className="event-detail-toolbar"><span><Trans id="learnSiteTitle">Education &amp; Events</Trans></span>{standalone ? <Link to="/learn-events/online-education"><Trans id="educationBackLibrary">Back to Library</Trans></Link> : <button type="button" onClick={onClose} aria-label={translateLabel("Close event details", "eventDetailsClose")}><span className="dialog-close-icon" aria-hidden="true" /></button>}</div>
      <div className="event-detail-layout">
        <aside className="event-detail-visual" aria-label={translateLabel("Event poster", "eventPoster")}>
          {poster?<><a href={poster} target="_blank" rel="noreferrer" aria-label={'Open full-size poster for '+activity.title+' in a new tab'}><img src={poster} alt={'Poster for '+activity.title}/></a><p><Trans id="eventPoster">Event poster</Trans></p><a className="event-poster-link" href={poster} target="_blank" rel="noreferrer"><Trans id="fullPoster">View full-size poster ↗</Trans></a></>:<div className="event-detail-no-poster"><span aria-hidden="true">▤</span><p><Trans id="rcbcEvents">RCBC Education &amp; Events</Trans></p><strong>{activity.title}</strong><p><Trans id="eventSideInfo">Event information and registration details are shown alongside.</Trans></p></div>}
        </aside>
        <div className="event-detail-content">
          <header><div className="event-detail-tags"><span className="tag">{activity.type||'Education & Events'}</span><StatusBadge status={activity.status}/></div><Heading id="event-detail-title">{activity.title}</Heading><EventPriceLabel event={activity}/></header>
          <div className="event-detail-links"><WhatsAppShare title={activity.title} path={eventPath(activity.id)} />{!standalone && <Link to={eventPath(activity.id)} onClick={onClose}>Open event page</Link>}</div>
          <LastReviewed value={activity.last_reviewed_at} />
          <dl className="event-detail-facts">
            <div><dt><Trans id="educationOrganiser">Organiser</Trans></dt><dd>{activity.organiser_name||'RCBC'}{activity.organiser_kind==='independent'&&<p><Trans id="educationIndependent">Independently organised. Website listing does not imply RCBC organisation, sponsorship or endorsement.</Trans></p>}</dd></div>
            <div><dt>{am.suitableFor||'Suitable for'}</dt><dd>{activity.suitableFor||activity.audience||'Public, families and caregivers'}</dd></div>
            <div><dt>{am.dateTime||'Date & time'}</dt><dd>{activity.rawDate?formatActivityDate(activity.rawDate):activity.date||'Date to be confirmed'}{(activity.rawDate||activity.time)&&<><br/>{activity.rawDate?formatActivityTime(activity.rawDate,activity.endDate,activity.plannedHours):activity.time}</>}<small><Trans id="malaysiaTime">Malaysia time (MYT)</Trans></small></dd></div>
            <div><dt>{am.mode||'Mode'}</dt><dd><ModeIcon mode={activity.mode}/></dd></div>
            <div><dt>{am.location||'Location'}</dt><dd>{activity.fullLocation||activity.location||(activity.mode==='Online'?'Online':activity.city||'Venue to be confirmed')}</dd></div>
            <div><dt>{am.language||'Language'}</dt><dd>{activity.language||'To be confirmed'}</dd></div>
            {!!activity.capacity&&<div><dt>{t.learnEvents.capacityLabel}</dt><dd>{activity.capacity} {t.learnEvents.seatsLabel}</dd></div>}
            {(activity.registrationDeadlineFormatted||activity.registrationDeadline)&&<div><dt>{t.learnEvents.deadlineLabel}</dt><dd>{activity.registrationDeadlineFormatted||formatDeadlineDate(activity.registrationDeadline)}{isEventClosed(activity)&&<small>{t.learnEvents.statusLabels.closed}</small>}</dd></div>}
            <div><dt>{am.speakerTrainer||'Speaker / trainer'}</dt><dd>{activity.speaker||'RCBC Education Team'}{activity.trainerId&&<><br/><Link to="/learn-events/certified-trainers" onClick={onClose}>{am.viewTrainerProfile||'View trainer profile'} →</Link></>}</dd></div>
          </dl>
          {activity.description&&<section className="event-detail-description"><h3>{am.whatYouWillLearn||'What you will learn'}</h3><p>{activity.description}</p></section>}
          {activity.speaker_intro&&<section className="event-detail-description"><h3><Trans id="educationSpeakerIntro">About the speaker</Trans></h3><p>{activity.speaker_intro}</p></section>}
          {(() => {
            const bundledForActivity = qaViewerForActivityId(activity.id, activity.title, activity.language);
            const legacyQaUrl = publicLink(activity.qa_url);
            const showLegacyQaUrl = legacyQaUrl && !bundledForActivity;
            if (!activity.qa_text && !showLegacyQaUrl) return null;
            return (
              <section className="event-detail-description">
                <h3><Trans id="educationReviewedQA">Reviewed questions &amp; answers</Trans></h3>
                {activity.qa_text && <p style={{ whiteSpace: 'pre-wrap' }}>{activity.qa_text}</p>}
                {showLegacyQaUrl && <a className="event-resource-link" href={legacyQaUrl} target="_blank" rel="noreferrer"><Trans id="educationQAOpen">Open reviewed Q&amp;A document</Trans> ↗</a>}
              </section>
            );
          })()}
          <ActivityLearningResources activityId={activity.id} onOpenQa={setSelectedQa} />
          <section className="event-detail-registration" aria-label={translateLabel("Registration and availability", "registrationAvailability")}>
            <EventRegistration key={activity.id} activityId={activity.id} onManaged={setManagedRegistration}/>
            {managedRegistration===false&&(activity.status==='cancelled'?<p className="event-detail-state" role="status"><Trans id="eventCancelled">This activity has been cancelled. Registration is unavailable.</Trans></p>:completed?<p className="event-detail-state" role="status"><Trans id="eventEnded">This activity has ended. Registration is closed.</Trans></p>:isEventClosed(activity)?<p className="event-detail-state" role="status"><Trans id="eventClosed">Registration is closed for this activity.</Trans></p>:publicLink(activity.registrationLink)?<div className="event-detail-external"><h3><Trans id="registerForEvent">Register for this event</Trans></h3><p><Trans id="externalForm">Complete the organiser’s registration form. No website account is needed.</Trans></p><a href={publicLink(activity.registrationLink)} target="_blank" rel="noreferrer" className="activity-action-btn activity-action-register">{am.registerNow||'Register now'} ↗<small>{am.externalTabNote||'Opens an external form in a new tab'}</small></a></div>:<p className="event-detail-state" role="status"><Trans id="eventNotYet">Registration is not available yet. Please check back or </Trans><Link to="/about/contact" onClick={onClose}><Trans id="contactRcbc">contact RCBC</Trans></Link>.</p>)}
          </section>
          {completed&&(recording||activity.materials)&&<section className="event-detail-description"><h3><Trans id="learningMaterials">Learning materials</Trans></h3>{recording&&<a href={recording} target="_blank" rel="noreferrer">{am.viewRecording||'View recording'} ↗</a>}{activity.materials&&<p>{activity.materials}</p>}</section>}
        </div>
      </div>
    </section>
    {selectedQa && <QAModal resource={selectedQa} onClose={() => setSelectedQa(null)} />}
  </div>;
  return standalone ? content : createPortal(content,document.body);
}

export function PublicEventPage() {
  const { eventId } = useParams();
  const activities = usePublicActivities();
  const activity = activities.find(row => String(row.id) === eventId);
  const eventTitle = activity?.title;
  useEffect(() => {
    if (!eventTitle) return;
    const previousTitle = document.title;
    document.title = eventTitle + " | RCBC Hope Care";
    return () => { document.title = previousTitle; };
  }, [eventTitle]);
  const schema = activity ? eventSchema(activity, window.location.origin) : null;
  return <main>
    {activity && <link rel="canonical" href={new URL(eventPath(activity.id), window.location.origin).href} />}
    {schema && <script type="application/ld+json">{JSON.stringify(schema).replace(/</g, "\\u003c")}</script>}
    {activity ? <ActivityModal key={activity.id} activity={activity} standalone /> : <section className="section-container"><h1>{activities.loadError ? "Events unavailable" : activities.loaded ? "Event not found" : "Loading event..."}</h1><p role="status">{activities.loadError || (activities.loaded ? "This event is not currently published." : "Please wait while we load the event details.")}</p><Link to="/learn-events/upcoming-calendar">View all events</Link></section>}
  </main>;
}

const QA_ZOOM_STEPS = [0.75, 1, 1.25, 1.5, 1.85, 2.25];

function QAModal({ resource, onClose }) {
  const { t, translateLabel } = useLanguage();
  const [currentPage, setCurrentPage] = useState(0);
  const [zoomIndex, setZoomIndex] = useState(1);
  const dialogRef = useRef(null);
  const viewerRef = useRef(null);
  const totalPages = resource.images.length;
  const zoom = QA_ZOOM_STEPS[zoomIndex];

  useEffect(() => {
    setCurrentPage(0);
    setZoomIndex(1);
  }, [resource.title]);

  useEffect(() => {
    dialogRef.current?.focus({ preventScroll: true });
    const close = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") setCurrentPage((page) => (page - 1 + totalPages) % totalPages);
      if (event.key === "ArrowRight") setCurrentPage((page) => (page + 1) % totalPages);
      if ((event.ctrlKey || event.metaKey) && (event.key === "=" || event.key === "+")) {
        event.preventDefault();
        setZoomIndex((index) => Math.min(index + 1, QA_ZOOM_STEPS.length - 1));
      }
      if ((event.ctrlKey || event.metaKey) && event.key === "-") {
        event.preventDefault();
        setZoomIndex((index) => Math.max(index - 1, 0));
      }
    };
    document.addEventListener("keydown", close);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", close);
      document.body.style.overflow = "";
    };
  }, [onClose, totalPages]);

  const previousPage = () => setCurrentPage((page) => (page - 1 + totalPages) % totalPages);
  const nextPage = () => setCurrentPage((page) => (page + 1) % totalPages);
  const zoomIn = () => setZoomIndex((index) => Math.min(index + 1, QA_ZOOM_STEPS.length - 1));
  const zoomOut = () => setZoomIndex((index) => Math.max(index - 1, 0));

  return createPortal(
    <div
      className="qa-modal-backdrop"
      role="presentation"
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
    >
      <div
        className="qa-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="qa-title"
        tabIndex={-1}
        ref={dialogRef}
      >
        <button
          className="modal-close"
          type="button"
          onClick={onClose}
          aria-label={translateLabel("Close Q&A viewer", "closeQA")}
        >
          ×
        </button>
        <div className="qa-modal-heading">
          <span className="tag">{resource.language}</span>
          <h2 id="qa-title">{resource.title}</h2>
          <div className="qa-modal-meta">
            <p>{(t.learnEvents?.activityModal?.pageOf || "Page {current} of {total}").replace('{current}', currentPage + 1).replace('{total}', totalPages)}</p>
            <div className="qa-zoom-controls" role="group" aria-label={translateLabel("Q&A zoom", "qaZoom")}>
              <button type="button" className="qa-zoom-btn" onClick={zoomOut} disabled={zoomIndex === 0} aria-label={translateLabel("Zoom out Q&A", "qaZoomOut")}>−</button>
              <span className="qa-zoom-label" aria-live="polite">{Math.round(zoom * 100)}%</span>
              <button type="button" className="qa-zoom-btn" onClick={zoomIn} disabled={zoomIndex >= QA_ZOOM_STEPS.length - 1} aria-label={translateLabel("Zoom in Q&A", "qaZoomIn")}>+</button>
            </div>
          </div>
        </div>
        <div className="qa-viewer" ref={viewerRef}>
          <button
            type="button"
            className="qa-nav qa-nav-prev"
            onClick={previousPage}
            aria-label={translateLabel("Previous Q&A page", "previousQA")}
          >
            ‹
          </button>
          <div className="qa-viewer-stage">
            <img
              src={resource.images[currentPage]}
              alt={`${resource.title}, page ${currentPage + 1}`}
              style={{ transform: `scale(${zoom})` }}
            />
          </div>
          <button
            type="button"
            className="qa-nav qa-nav-next"
            onClick={nextPage}
            aria-label={translateLabel("Next Q&A page", "nextQA")}
          >
            ›
          </button>
        </div>
        <div className="qa-page-dots" aria-label={translateLabel("Q&A pages", "qaPages")}>
          {resource.images.map((_, index) => (
            <button
              type="button"
              key={index}
              className={index === currentPage ? "is-active" : ""}
              onClick={() => setCurrentPage(index)}
              aria-label={`Go to page ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>,
    document.body
  );
}

function ArchiveToolbar({ label, filters, onFiltersChange, totalCount, onReset }) {
  const { t, translateLabel } = useLanguage();
  const le = t.learnEvents;
  const pm = le?.programModal || {};
  const isFiltered = Boolean(
    filters.query.trim() ||
    filters.language !== "All" ||
    (filters.timing && filters.timing !== "All")
  );

  return (
    <div className="archive-toolbar">
      <div className="archive-search-box">
        <svg
          className="archive-search-icon"
          viewBox="0 0 24 24"
          width="18"
          height="18"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>
        <input
          type="text"
          value={filters.query}
          onChange={(event) =>
            onFiltersChange({ ...filters, query: event.target.value })
          }
          placeholder={le?.searchPlaceholder || `Search ${label.toLowerCase()} by topic or title...`}
          aria-label={`Search ${label}`}
        />
        {filters.query && (
          <button
            type="button"
            className="archive-search-clear"
            onClick={() => onFiltersChange({ ...filters, query: "" })}
            aria-label={translateLabel("Clear search text", "clearSearch")}
          >
            ×
          </button>
        )}
      </div>

      <div className="archive-filter-group">
        <div className="archive-select-wrapper">
          <select
            aria-label={`Filter ${label} by language`}
            value={filters.language}
            onChange={(event) =>
              onFiltersChange({ ...filters, language: event.target.value })
            }
          >
            <option value="All">{le?.allLanguages || "All languages"}</option>
            <option value="English">{pm.languages?.en || "English"}</option>
            <option value="Bahasa Melayu">{pm.languages?.ms || "Bahasa Melayu"}</option>
            <option value="中文">中文</option>
          </select>
        </div>

        {filters.timing !== undefined && (
          <div className="archive-select-wrapper">
            <select
              aria-label={`Filter ${label} by status`}
              value={filters.timing}
              onChange={(event) =>
                onFiltersChange({ ...filters, timing: event.target.value })
              }
            >
              <option value="All">{le?.all || "All sessions"}</option>
              <option value="Past">{le?.past || "Past sessions"}</option>
              <option value="Future">{le?.upcoming || "Upcoming"}</option>
            </select>
          </div>
        )}

        {isFiltered && (
          <button
            type="button"
            className="archive-reset-btn"
            onClick={onReset}
            title={le?.clearFilters || "Clear active filters"}
          >
            {le?.clearFilters || "Clear filters"}
          </button>
        )}

        <span className="archive-results-badge">
          {totalCount} {totalCount === 1 ? (le?.item || "item") : (le?.items || "items")}
        </span>
      </div>
    </div>
  );
}

function ArchivePagination({ label, page, pageCount, onPageChange }) {
  const { t, translateLabel } = useLanguage();
  const le = t.learnEvents;
  if (pageCount <= 1) return null;

  return (
    <div className="archive-pagination-bar" aria-label={`${label} pagination`}>
      <button
        type="button"
        onClick={() => onPageChange(page - 1)}
        disabled={page === 1}
        aria-label={`Previous ${label} page`}
      >
        {le?.previous || "← Previous"}
      </button>
      <span>
        {le?.page || "Page"} <strong>{page}</strong> {le?.of || "of"} <strong>{pageCount}</strong>
      </span>
      <button
        type="button"
        onClick={() => onPageChange(page + 1)}
        disabled={page === pageCount}
        aria-label={`Next ${label} page`}
      >
        {le?.next || "Next →"}
      </button>
    </div>
  );
}

function ArchiveEmptyState({ label, onReset }) {
  const { t, translateLabel } = useLanguage();
  const am = t.learnEvents?.activityModal || {};
  return (
    <div className="archive-empty-state">
      <div className="empty-state-icon">
        <svg
          viewBox="0 0 24 24"
          width="36"
          height="36"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
          <line x1="8" y1="11" x2="14" y2="11" />
        </svg>
      </div>
      <h4>{am.noResultsFound || `No ${label.toLowerCase()} found`}</h4>
      <p>{am.noResultsDesc || "Try searching with different keywords or clearing your active filters."}</p>
      <button
        type="button"
        className="archive-reset-btn primary"
        onClick={onReset}
      >
        {am.resetFilters || "Reset filters"}
      </button>
    </div>
  );
}

function pageItems(items, filters, page) {
  const filtered = items.filter((item) => {
    const status = item.status || "completed";
    const query = filters.query.trim().toLowerCase();
    const matchesSearch =
      !query ||
      `${item.title} ${item.description || ""} ${item.language || ""}`
        .toLowerCase()
        .includes(query);
    const matchesLanguage =
      filters.language === "All" || item.language === filters.language;
    const matchesTiming =
      filters.timing === "All" ||
      (filters.timing === "Past" ? status === "completed" : status !== "completed");
    return matchesSearch && matchesLanguage && matchesTiming;
  });
  const pageCount = Math.max(1, Math.ceil(filtered.length / 9));
  const safePage = Math.min(page, pageCount);
  return {
    items: filtered.slice((safePage - 1) * 9, safePage * 9),
    pageCount,
    page: safePage,
    totalCount: filtered.length,
  };
}

/* ================================================================
   SECTION 1: ONLINE EDUCATION
   ================================================================ */
function OnlineEducation() {
  const { search,hash } = useLocation();
  const { t, translateLabel } = useLanguage();
  const activities = usePublicActivities();
  const cmsContent = useLearnEventsContent();
  const onlineCms = cmsContent.onlineEducation || {};
  const le = onlineHeadingText(t.learnEvents,onlineCms.sectionHeader,'en');
  const upcomingTopics = orderWebinars((onlineCms.upcomingTopics ?? []).map(topic => ({...topic,...topicDateFields(topic.dateISO || topic.date)})));
  const [masterResources,setMasterResources]=useState([]);
  const [resourcesLoadError,setResourcesLoadError]=useState('');
  useEffect(()=>{if(hash.startsWith('#learning-resource-')&&masterResources.length)document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({block:'center'});},[hash,masterResources]);
  useEffect(()=>{let active=true;setResourcesLoadError('');fetch('/api/public/learning_resources').then(r=>{if(!r.ok)throw Error('Learning resources are temporarily unavailable.');return r.json();}).then(rows=>{if(active)setMasterResources(Array.isArray(rows)?rows:[]);}).catch((e)=>{if(active){setMasterResources([]);setResourcesLoadError(e.message||'Learning resources could not be loaded.');}});return()=>{active=false;};},[]);
  const {translateContent}=useLanguage();
  const approvedList = translateContent(masterResources,'records/learning_resources').map(mapApprovedLearningResource);
  const [selected, setSelected] = useState(null);
  const [selectedQa, setSelectedQa] = useState(null);
  const defaultFilters = { query: "", language: "All", timing: "All" };
  // Healthy & Active Living cards open this existing archive with a relevant
  // webinar title prefilled in the search field. No separate health feed.
  const [publicFilters, setPublicFilters] = useState(() => ({
    ...defaultFilters,
    query: new URLSearchParams(search).get("q") || "",
  }));
  const [trainerFilters, setTrainerFilters] = useState(defaultFilters);
  const [resourceFilters, setResourceFilters] = useState(defaultFilters);
  const [publicPage, setPublicPage] = useState(1);
  const [trainerPage, setTrainerPage] = useState(1);
  const [resourcePage, setResourcePage] = useState(1);
  const [topicView, setTopicView] = useState("list");

  const rcbcWebinars = activities.filter(item=>item.type==="RCBC Webinar"||(item.mode==="Online"&&item.type!=="CT Webinar"));
  const ctWebinars = activities.filter(item=>(item.type==="CT Webinar"||item.type==="DCS-Family")&&item.mode==="Online");
  const archiveResources = approvedList.map((resource) => ({ ...resource, status: "completed" }));

  const publicResults = pageItems(orderWebinars(rcbcWebinars), publicFilters, publicPage);
  const trainerResults = pageItems(orderWebinars(ctWebinars), trainerFilters, trainerPage);
  const resourceResults = pageItems(archiveResources, resourceFilters, resourcePage);

  return (
    <main className="module-main">
      {cmsContent._loadError&&<p className="tp-note" role="alert">{cmsContent._loadError}</p>}
      {activities.loadError&&<p className="tp-note" role="alert">{activities.loadError}</p>}
      {/* ---- RCBC Annual Webinar Series ---- */}
      <section className="content-section content-section-light">
        <div className="section-container">
          <div className="section-heading-block">
            <span className="section-label">{le?.rcbcLabel || "RCBC annual webinar series"}</span>
            <h2>{le?.rcbcTitle || "Previous & future public education webinars"}</h2>
            <p>
              {le?.rcbcDesc || "The annual RCBC webinar brings dementia education to the public. Recordings from previous years are preserved as learning resources."}
            </p>
          </div>

          <ArchiveToolbar
            label="Public webinars"
            filters={publicFilters}
            onFiltersChange={(value) => {
              setPublicFilters(value);
              setPublicPage(1);
            }}
            totalCount={publicResults.totalCount}
            onReset={() => {
              setPublicFilters(defaultFilters);
              setPublicPage(1);
            }}
          />

          {publicResults.items.length === 0 ? (
            <ArchiveEmptyState
              label="Public webinars"
              onReset={() => {
                setPublicFilters(defaultFilters);
                setPublicPage(1);
              }}
            />
          ) : (
            <div className="activity-grid">
              {publicResults.items.map((a) => (
                <article
                  className="activity-card"
                  key={a.id}
                  onClick={() => setSelected(a)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === "Enter" && setSelected(a)}
                >
                  <div className="activity-card-thumb">
                    <img src={a.poster || webinarImage} alt={`${a.title} poster`} />
                  </div>
                  <div className="activity-card-body">
                    <div className="activity-card-top">
                      <span className="tag">{a.type}</span>
                      <StatusBadge status={a.status} />
                      <EventPriceLabel event={a} />
                    </div>
                  <h3>{a.title}</h3>
                  <EventPriceLabel event={a} />
                    <p>{a.description}</p>
                    <div className="activity-card-meta">
                      <span>{a.date}</span>
                      <ModeIcon mode={a.mode} />
                      <span>{a.language}</span>
                    </div>
                    <small className="activity-card-hint">
                      {le?.clickToView || "Click to view details"}
                    </small>
                  </div>
                </article>
              ))}
            </div>
          )}

          <ArchivePagination
            label="Public webinars"
            page={publicResults.page}
            pageCount={publicResults.pageCount}
            onPageChange={setPublicPage}
          />
        </div>
      </section>

      {/* ---- Certified Trainer Webinars ---- */}
      <section className="content-section content-section-cream">
        <div className="section-container">
          <div className="section-heading-block">
            <span className="section-label">{le?.ctLabel || "Certified trainer webinars"}</span>
            <h2>{le?.ctTitle || "Education delivered by certified trainers"}</h2>
            <p>
              {le?.ctDesc || "Webinars conducted by trainers who have completed the DCS-TTT pathway. Each session connects to the trainer's profile."}
            </p>
          </div>

          <ArchiveToolbar
            label="Trainer webinars"
            filters={trainerFilters}
            onFiltersChange={(value) => {
              setTrainerFilters(value);
              setTrainerPage(1);
            }}
            totalCount={trainerResults.totalCount}
            onReset={() => {
              setTrainerFilters(defaultFilters);
              setTrainerPage(1);
            }}
          />

          {trainerResults.items.length === 0 ? (
            <ArchiveEmptyState
              label="Trainer webinars"
              onReset={() => {
                setTrainerFilters(defaultFilters);
                setTrainerPage(1);
              }}
            />
          ) : (
            <div className="activity-grid">
              {trainerResults.items.map((a) => (
                <article
                  className="activity-card"
                  key={a.id}
                  onClick={() => setSelected(a)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === "Enter" && setSelected(a)}
                >
                  <div className="activity-card-thumb">
                    <img src={a.poster || webinarImage} alt={`${a.title} poster`} />
                  </div>
                  <div className="activity-card-body">
                    <div className="activity-card-top">
                      <span className="tag">{a.type}</span>
                      <StatusBadge status={a.status} />
                    </div>
                    <h3>{a.title}</h3>
                    <p>{a.description}</p>
                    <div className="activity-card-meta">
                      <span>{a.date}</span>
                      <ModeIcon mode={a.mode} />
                      <span>{a.language}</span>
                    </div>
                    <small className="activity-card-hint">
                      {le?.clickToView || "Click to view details"}
                    </small>
                  </div>
                </article>
              ))}
            </div>
          )}

          <ArchivePagination
            label="Trainer webinars"
            page={trainerResults.page}
            pageCount={trainerResults.pageCount}
            onPageChange={setTrainerPage}
          />

          {/* ---- Upcoming webinar topics ---- */}
          <div className="planned-topics-wrapper">
            <div className="planned-topics-header">
              <div className="planned-topics-title-area">
                <span className="section-label">{le?.lookingAhead || "Looking ahead"}</span>
                <h3 className="planned-topics-title">{le?.upcomingEventsTitle || "Upcoming Events & Topics"}</h3>
                <p>
                  {le?.upcomingEventsDesc || "Future sessions shaped around the questions that matter most to families, caregivers, and trainers."}
                </p>
              </div>

              <div className="topics-view-switch" role="group" aria-label={translateLabel("Topic layout view switch", "layoutSwitch")}>
                <button
                  type="button"
                  className={`view-switch-btn ${topicView === "list" ? "is-active" : ""}`}
                  onClick={() => setTopicView("list")}
                  aria-pressed={topicView === "list"}
                  title={translateLabel("List view", "listView")}
                >
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <line x1="8" y1="6" x2="21" y2="6" />
                    <line x1="8" y1="12" x2="21" y2="12" />
                    <line x1="8" y1="18" x2="21" y2="18" />
                    <circle cx="3.5" cy="6" r="1.5" fill="currentColor" />
                    <circle cx="3.5" cy="12" r="1.5" fill="currentColor" />
                    <circle cx="3.5" cy="18" r="1.5" fill="currentColor" />
                  </svg>
                  <span>{le?.listView || "LIST"}</span>
                </button>
                <button
                  type="button"
                  className={`view-switch-btn ${topicView === "grid" ? "is-active" : ""}`}
                  onClick={() => setTopicView("grid")}
                  aria-pressed={topicView === "grid"}
                  title={translateLabel("Grid view", "gridView")}
                >
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="3" width="7" height="7" rx="1.5" />
                    <rect x="14" y="3" width="7" height="7" rx="1.5" />
                    <rect x="14" y="14" width="7" height="7" rx="1.5" />
                    <rect x="3" y="14" width="7" height="7" rx="1.5" />
                  </svg>
                  <span>{le?.gridView || "GRID"}</span>
                </button>
              </div>
            </div>

            {topicView === "list" ? (
              <div className="planned-topics-list">
                {upcomingTopics.map((t) => (
                  <article className="planned-topic-row" key={t.id}>
                    <div className="topic-date-block">
                      <span className="topic-month">{t.month}</span>
                      <span className="topic-date-line" aria-hidden="true" />
                      <span className="topic-day">{t.day}</span>
                    </div>

                    <div className="topic-thumb">
                      <img src={resolveMediaImage(t.image, webinarImage)} alt={t.title} />
                    </div>

                    <div className="topic-details">
                      <h4 className="topic-title">{t.title}</h4>
                      <div className="topic-meta-line">
                        <span>{t.location}</span>
                        <span className="meta-bullet">•</span>
                        <span>{t.time}</span>
                        <span className="meta-bullet">•</span>
                        <span className="topic-lang-pill">{t.language}</span>
                      </div>
                      <ReadMore className="topic-desc" text={t.description} />
                      <button
                        type="button"
                        className="topic-action-link"
                        onClick={() => setSelected(t)}
                      >
                        {le?.viewEventDetails || "View Event Details"} <span aria-hidden="true">→</span>
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="planned-topics-grid">
                {upcomingTopics.map((t) => (
                  <article
                    className="planned-topic-grid-card"
                    key={t.id}
                    onClick={() => setSelected(t)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => e.key === "Enter" && setSelected(t)}
                  >
                    <div className="topic-grid-image">
                      <img src={resolveMediaImage(t.image, webinarImage)} alt={t.title} />
                      <div className="topic-grid-date-badge">
                        <span>{t.month}</span>
                        <strong>{t.day}</strong>
                      </div>
                    </div>
                    <div className="topic-grid-body">
                      <h4>{t.title}</h4>
                      <div className="topic-meta-line">
                        <span>{t.time}</span>
                        <span className="meta-bullet">•</span>
                        <span>{t.language}</span>
                      </div>
                      <ReadMore text={t.description} />
                      <span className="topic-action-link">{le?.viewEventDetails || "View Event Details"} →</span>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ---- Learning Resources ---- */}
      <section className="content-section content-section-green">
        <div className="section-container">
          <div className="section-heading-block">
            <span className="section-label">{le?.approvedLabel || "Learning resources"}</span>
            <h2>{le?.approvedTitle || "Recordings, videos, Q&A and approved materials"}</h2>
            <p>
              {le?.approvedDesc || "Selected educational content from completed activities, preserved as ongoing learning resources. The archive grows as new activities are completed."}
            </p>
          </div>

          <ArchiveToolbar
            label="Learning resources"
            filters={resourceFilters}
            onFiltersChange={(value) => {
              setResourceFilters(value);
              setResourcePage(1);
            }}
            totalCount={resourceResults.totalCount}
            onReset={() => {
              setResourceFilters(defaultFilters);
              setResourcePage(1);
            }}
          />

          {resourcesLoadError && <p className="tp-note" role="alert">{resourcesLoadError}</p>}
          {!resourcesLoadError && resourceResults.totalCount === 0 && archiveResources.length === 0 && masterResources.length === 0 && (
            <p className="tp-note" role="status">No published learning resources yet. In admin, open Content &amp; Resources → Learning resources, link each Q&amp;A to its webinar, set review to current, then publish after the webinar is content-approved.</p>
          )}
          {resourceResults.items.length === 0 ? (
            <ArchiveEmptyState
              label="Learning resources"
              onReset={() => {
                setResourceFilters(defaultFilters);
                setResourcePage(1);
              }}
            />
          ) : (
            <div className="resource-grid">
              {resourceResults.items.map((r) => {
                const qaViewer = qaViewerForResource(r);
                const qaExternalUrl = resourceQaExternalLink(r);
                const videoTargetUrl = publicLink(r.videoUrl);

                return (
                  <article className="resource-card" key={r.id} id={'learning-resource-'+r.id}>
                    <div className="resource-card-top">
                      <LastReviewed value={r.last_reviewed_at}/>
                      <span className="resource-type">{r.type}</span>
                      <span className="resource-year">{r.year}</span>
                    </div>
                    <h3>{r.title}</h3>
                    <p>{r.description}</p>
                    <div className="resource-meta">
                      <span>{r.language}</span>
                      {r.duration !== "—" && <span>{r.duration}</span>}
                    </div>

                    <div className="resource-card-actions">
                      {videoTargetUrl && <a
                        className="resource-action-btn resource-btn-video"
                        href={videoTargetUrl}
                        target="_blank"
                        rel="noreferrer"
                        title={`Watch video recording for ${r.title} (opens external link in new tab)`}
                      >
                        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                          <path d="M8 5v14l11-7z" />
                        </svg><Trans id="watchRecording">
                        Watch recording ↗
                      </Trans></a>}

                      {qaViewer ? <button
                        type="button"
                        className="resource-action-btn resource-btn-qa"
                        onClick={() => setSelectedQa(qaViewer)}
                        title={`Open and review uploaded Q&A images for ${r.title}`}
                      >
                        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
                          <circle cx="9" cy="9" r="2" />
                          <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
                        </svg><Trans id="qaReviewSimple">
                        Review Q&amp;A →
                      </Trans></button> : qaExternalUrl ? <a className="resource-action-btn resource-btn-qa" href={qaExternalUrl} target="_blank" rel="noreferrer"><Trans id="qaReview">Review Q&amp;A ↗</Trans></a> : resourceQaFolder(r) ? <span><Trans id="qaUnavailable">Q&amp;A material not yet available</Trans></span> : null}
                    </div>
                    {r.resourceUrl&&!videoTargetUrl&&!qaExternalUrl&&!qaViewer&&<a href={publicLink(r.resourceUrl)} target="_blank" rel="noreferrer"><Trans id="educationResourceOpen">Open resource</Trans> ↗</a>}
                    {r.activity_id&&<Link className="resource-card-link" to={eventPath(r.activity_id)}><Trans id="educationSourceActivity">View original webinar / activity</Trans> →</Link>}
                  </article>
                );
              })}
            </div>
          )}

          <ArchivePagination
            label="Learning resources"
            page={resourceResults.page}
            pageCount={resourceResults.pageCount}
            onPageChange={setResourcePage}
          />
        </div>
      </section>

      {selectedQa && (
        <QAModal resource={selectedQa} onClose={() => setSelectedQa(null)} />
      )}

      {selected && (
        <ActivityModal activity={selected} onClose={() => setSelected(null)} />
      )}
    </main>
  );
}

/* ================================================================
   PROGRAM REGISTRATION / APPLICATION / WAITLIST MODAL
   ================================================================ */
function PhysicalEducation() {
  const { t, translateLabel } = useLanguage();
  const le = t.learnEvents;
  const cmsContent = useLearnEventsContent();
  const {search:programmeSearch}=useLocation();
  const selectedProgramme=new URLSearchParams(programmeSearch).get('programme');
  const activeTrackId = selectedProgramme || "dcs-family";

  const trackImages = {
    "dcs-family": dcsFamilyImage,
    "dcs-ttt": trainingImage,
    "dcs-care-worker": healthcareSupportImg,
  };

  const programmes = dcsProgrammeRecords(cmsContent.physicalEducation?.programmes || []);

  const activeTrack =
    programmes.find((p) => p.id === activeTrackId) || programmes[0];

  if(!activeTrack)return <main className="module-main"><p className="tp-note" role={cmsContent._loadError?'alert':'status'}>{cmsContent._loadError||'No programmes are available at the moment.'}</p></main>;

  return (
    <main className="module-main physical-education-main">
      {/* ---- Interactive 3-Track Showcase Section ---- */}
      <section className="dcs-showcase-section">
        <div className="section-container">
          {/* Section Introduction */}
          <div className="section-heading-block dcs-section-header">
            <span className="section-label">{le?.showcaseLabel || "Dementia Care Series (DCS)"}</span>
            <h2>{le?.showcaseTitle || "Choose Your Learning Pathway"}</h2>
            <p>
              {le?.showcaseDesc || "Select your role category below to view tailored in-person training curriculum, scheduled dates, and registration details."}
            </p>
            <DcsPathwayLine/>
          </div>

          {/* Interactive 3-Track Tab Switcher */}
          <div
            className="dcs-tab-selector"
            role="group"
            aria-label={translateLabel("Dementia Care Series Learning Tracks", "learningTracks")}
          >
            {programmes.map((p) => {
              const isActive = activeTrack.id === p.id;
              const role = pathwayRole(p.id);
              return (
                <Link key={p.id} id={`tab-${p.id}`} to={programmeLink(p)}
                  aria-current={isActive?'page':undefined}
                  className={`dcs-tab-card ${isActive ? "is-active" : ""} tab-${p.id}`}>
                  <div className="tab-card-header">
                    <span className="tab-track-badge">{p.trackNumber}</span>
                    <span className="tab-status-chip">{isPlannedProgramme(p)?le.intakeLabels.planned:le.programmeLabel}</span>
                  </div>
                  <h3 className="tab-card-title">{p.code}</h3>
                  <p className="tab-card-subtitle">{p.roleCategory}</p>
                  {role&&<p className="tab-card-role"><Trans id={role.id}>{role.text}</Trans></p>}
                  <div className="tab-active-indicator" aria-hidden="true" />
                </Link>
              );
            })}
          </div>

          {/* Active Track Stage */}
          <div
            key={activeTrack.id}
            id={`panel-${activeTrack.id}`}

            aria-labelledby={`tab-${activeTrack.id}`}
            className={`dcs-active-stage dcs-stage-${activeTrack.id}`}
          >
            {/* Stage Header Banner */}
            <div className="stage-header">
              <div className="stage-header-meta">
                <span className="stage-track-pill">{activeTrack.trackNumber}</span>
                <span className="stage-role-pill">{activeTrack.roleCategory}</span>
                <span className="stage-status-pill">{isPlannedProgramme(activeTrack)?le.intakeLabels.planned:le.programmeLabel}</span>
              </div>
              <h3 className="stage-title">{activeTrack.title}</h3>

              {/* Purpose Quote */}
              <div className="stage-quote-box">
                <div className="stage-quote-mark" aria-hidden="true">&ldquo;</div>
                <blockquote>{isPlannedProgramme(activeTrack)?"Future programme. Course details are pending RCBC confirmation.":activeTrack.shortIntro}</blockquote>
              </div>
            </div>

            {/* Stage Body Grid */}
            <div className="stage-grid">
              {/* Left Column: Who it's for, Highlights & Actions */}
              <div className="stage-col-main">
                {/* Suitable For */}
                <div className="stage-info-card">
                  <h4>
                    <span className="info-icon" aria-hidden="true">
                      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                        <circle cx="9" cy="7" r="4" />
                        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                      </svg>
                    </span>
                    {le?.whoDesignedFor || "Who this is designed for"}
                  </h4>
                  <p className="stage-suitable-text">{activeTrack.suitableFor}</p>
                </div>

                {/* Key Learning Pillars or Pathway Steps */}
                <div className="stage-info-card">
                  <h4>
                    <span className="info-icon" aria-hidden="true">
                      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                      </svg>
                    </span>
                    {le?.corePillars || "Core Learning Pillars & Competencies"}
                  </h4>

                  {!isPlannedProgramme(activeTrack) && (
                    <ul className="stage-pillars-list">
                      {activeTrack.highlights.map((h, i) => (
                        <li key={i}>
                          <span className="pillar-check" aria-hidden="true">✓</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Actions */}
                <div className="stage-actions-row">
                  <button
                    type="button"
                    className="stage-btn-primary"
                    onClick={() => document.getElementById('programme-intakes')?.scrollIntoView({behavior:'smooth',block:'start'})}
                  ><Trans id="availableIntakes">
                    View available intakes </Trans><span aria-hidden="true">→</span>
                  </button>

                  {activeTrack.id === "dcs-family" && (
                    <Link
                      to="/learn-events/upcoming-calendar"
                      className="stage-btn-secondary"
                      title={translateLabel("View DCS-Family in Upcoming Calendar", "dcsFamilyUpcoming")}
                    >
                      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
                        <line x1="16" x2="16" y1="2" y2="6" />
                        <line x1="8" x2="8" y1="2" y2="6" />
                        <line x1="3" x2="21" y1="10" y2="10" />
                      </svg>
                      {le?.viewInUpcomingCalendar || "View in Upcoming Calendar"}
                    </Link>
                  )}

                  {activeTrack.id === "dcs-ttt" && (
                    <Link
                      to="/learn-events/certified-trainers"
                      className="stage-btn-secondary"
                      title={translateLabel("Explore Certified Trainers Directory", "exploreTrainers")}
                    >
                      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                        <circle cx="9" cy="7" r="4" />
                        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                      </svg>
                      {le?.viewCertifiedTrainers || "View Certified Trainers Directory"}
                    </Link>
                  )}


                </div>

                {activeTrack.id === "dcs-ttt" && <TrainerPortalCallout />}
              </div>

              {/* Right Column: Specifications & Visual Media */}
              <div className="stage-col-side">
                {/* Specifications Card */}
                <div className="stage-spec-card">
                  <h4 className="spec-card-title">{le?.programDetailsSchedule || "Programme Details & Schedule"}</h4>
                  <dl className="stage-spec-list">
                    <div>
                      <dt>
                        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                          <circle cx="12" cy="10" r="3" />
                        </svg>
                        {le?.modeLabel || "Mode"}
                      </dt>
                      <dd>
                        <span className="stage-mode-pill">{isPlannedProgramme(activeTrack)?"Pending RCBC confirmation":activeTrack.mode}</span>
                      </dd>
                    </div>

                    <div>
                      <dt>
                        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                          <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                        </svg>
                        {le?.sessionsLabel || "Sessions"}
                      </dt>
                      <dd>{isPlannedProgramme(activeTrack)?"Pending RCBC confirmation":activeTrack.sessions}</dd>
                    </div>

                    <div>
                      <dt>
                        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <circle cx="12" cy="12" r="10" />
                          <line x1="2" x2="22" y1="12" y2="12" />
                          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                        </svg>
                        {le?.languageLabel || "Language"}
                      </dt>
                      <dd>{activeTrack.language}</dd>
                    </div>



                    <div className="spec-schedule-block">
                      <dt>
                        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
                          <line x1="16" x2="16" y1="2" y2="6" />
                          <line x1="8" x2="8" y1="2" y2="6" />
                          <line x1="3" x2="21" y1="10" y2="10" />
                        </svg><Trans id="scheduledIntakes">
                        Scheduled intakes
                      </Trans></dt>
                      <dd className="spec-schedule-value">
                        <span><Trans id="intakeNote">See upcoming intakes below for confirmed dates, venues and fees.</Trans></span>
                      </dd>
                    </div>
                  </dl>
                </div>
                <AdfmPartnership variant="inline"/>


              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reusable Program Modal (createPortal) */}
      <ProgrammeIntakes programme={activeTrack}/>
      <DcsCourseDetails programme={activeTrack}/>
    </main>
  );
}

/* ================================================================
   IMAGE LIGHTBOX MODAL
   Reusable modal for zooming and inspecting posters, news, and photos
   ================================================================ */
function ImageLightboxModal({ isOpen, onClose, image, title, subtitle, caption, date }) {
  const {translateLabel} = useLanguage();
  const dialogRef = useRef(null);
  const [isZoomed, setIsZoomed] = useState(false);

  useEffect(() => {
    if (!isOpen) return undefined;
    dialogRef.current?.focus({ preventScroll: true });
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen || !image) return null;

  return createPortal(
    <div
      className="modal-backdrop lightbox-backdrop"
      role="presentation"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="lightbox-modal-content"
        role="dialog"
        aria-modal="true"
        aria-label={title || "Image viewer"}
        tabIndex={-1}
        ref={dialogRef}
      >
        <div className="lightbox-header">
          <div className="lightbox-titles">
            {subtitle && <span className="lightbox-badge">{subtitle}</span>}
            <h3>{title}</h3>
            {date && <span className="lightbox-date">{date}</span>}
          </div>
          <div className="lightbox-ctrls">
            <button
              type="button"
              className="lightbox-action-btn"
              onClick={() => setIsZoomed(!isZoomed)}
            >
              {isZoomed ? "🔍 Fit to Screen" : "🔍 Zoom In"}
            </button>
            <a
              href={image}
              target="_blank"
              rel="noreferrer"
              className="lightbox-action-btn"
            ><Trans id="openOriginal">
              ↗ Open Original
            </Trans></a>
            <button
              type="button"
              className="modal-close lightbox-close-btn"
              onClick={onClose}
              aria-label={translateLabel("Close image viewer", "closeImage")}
            ><Trans>
              &times;
            </Trans></button>
          </div>
        </div>

        <div className={`lightbox-viewport ${isZoomed ? "is-zoomed" : ""}`}>
          <img
            src={image}
            alt={title || "Preview"}
            onClick={() => setIsZoomed(!isZoomed)}
          />
        </div>

        {caption && (
          <div className="lightbox-footer">
            <p>{caption}</p>
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}



/* ================================================================
   FACILITATOR PROFILE MODAL
   Complete verified public profile matching client requirements:
   Name | Cert Ref No | Location | Language | Bio | Approved Activities
   ================================================================ */
function FacilitatorProfileModal({ facilitator, activities = [], onClose }) {
  const { t, translateLabel } = useLanguage();
  const le = t.learnEvents;
  const fm = le?.facilitatorModal || {};
  const am = le?.activityModal || {};
  const dialogRef = useRef(null);
  const [activeTab, setActiveTab] = useState("all"); // 'all' | 'upcoming' | 'completed'

  useEffect(() => {
    if (!facilitator) return undefined;
    dialogRef.current?.focus({ preventScroll: true });
    const handleKeyDown = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [facilitator, onClose]);

  if (!facilitator) return null;

  const trainerActivities = activities.filter((a) => (a.trainerId === facilitator.id || a.trainers?.some(t => t.trainerId === facilitator.id)));
  const upcomingActs = trainerActivities.filter((a) => a.status === "upcoming");
  const pastActs = trainerActivities.filter((a) => a.status === "completed");

  const filteredActs =
    activeTab === "upcoming"
      ? upcomingActs
      : activeTab === "completed"
        ? pastActs
        : trainerActivities;

  const isAdvisory = facilitator.category === "non-hcp";

  return createPortal(
    <div
      className="modal-backdrop facilitator-modal-backdrop"
      role="presentation"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="facilitator-modal-content"
        role="dialog"
        aria-modal="true"
        aria-labelledby="facilitator-modal-title"
        tabIndex={-1}
        ref={dialogRef}
      >
        <button
          className="modal-close facilitator-modal-close"
          type="button"
          onClick={onClose}
          aria-label={translateLabel("Close facilitator profile", "closeFacilitator")}
        ><Trans>
          &times;
        </Trans></button>

        {/* Modal Top Header with verified badge */}
        <div className="facilitator-modal-hero">
          <div
            className="facilitator-modal-avatar"
            style={{ backgroundColor: facilitator.badgeColor || "#0d716b" }}
          >
            <span>{facilitator.initials || facilitator.name.charAt(0)}</span>
            <span className="facilitator-modal-verified-badge" title={translateLabel("ADFM Credentialed Facilitator", "adfmFacilitator")}>
              ✓
            </span>
          </div>

          <div className="facilitator-modal-hero-text">
            <div className="facilitator-modal-category-row">
              <span className={`facilitator-category-pill ${isAdvisory ? "is-advisory" : "is-clinical"}`}>
                {isAdvisory?le.trainerGovernance.nonHcp:le.trainerGovernance.hcp}
              </span>
            </div>

            <h2 id="facilitator-modal-title">{facilitator.name}</h2>
            <p className="facilitator-modal-role">
              <strong>{facilitator.role}</strong><Trans> &bull; </Trans>{facilitator.institution}
            </p>

            <div className="facilitator-modal-meta-grid">
              <div className="modal-meta-item">
                <span className="meta-label">{fm.baseLocation || "Base Location"}</span>
                <span className="meta-value">📍 {facilitator.city}</span>
              </div>
              <div className="modal-meta-item">
                <span className="meta-label">{fm.languagesSpoken || "Languages Spoken"}</span>
                <span className="meta-value">🌐 {facilitator.language}</span>
              </div>
              <div className="modal-meta-item">
                <span className="meta-label">{fm.adfmAccreditation || "ADFM Accreditation"}</span>
                <span className="meta-value"><Trans id="dcsFramework">🛡️ DCS-TTT Framework</Trans></span>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Body */}
        <div className="facilitator-modal-body">
          {/* Biography & Delivery Scope */}
          <div className="facilitator-bio-section">
            <h3>{fm.bioScope || "Facilitator Biography & Practice Scope"}</h3>
            <p>{facilitator.bio}</p><TrainerPermissions trainer={facilitator}/>
          </div>

          {/* Activities Segment */}
          <div className="facilitator-activities-section">
            <div className="activities-section-header">
              <div>
                <h3>{fm.approvedActivities || "Approved Education Activities"} ({trainerActivities.length})</h3>
                <p><Trans id="facilitatedSessions">Public webinars, community dialogue circles, and clinical training sessions led by this facilitator.</Trans></p>
              </div>

              {/* Segmented Filter Pills */}
              <div className="modal-activities-filter-pills" role="group">
                <button
                  type="button"
                  className={`modal-filter-pill ${activeTab === "all" ? "is-active" : ""}`}
                  onClick={() => setActiveTab("all")}
                ><Trans id="allOpenParen">
                  All (</Trans>{trainerActivities.length})
                </button>
                <button
                  type="button"
                  className={`modal-filter-pill ${activeTab === "upcoming" ? "is-active" : ""}`}
                  onClick={() => setActiveTab("upcoming")}
                ><Trans id="upcomingOpenParen">
                  Upcoming (</Trans>{upcomingActs.length})
                </button>
                <button
                  type="button"
                  className={`modal-filter-pill ${activeTab === "completed" ? "is-active" : ""}`}
                  onClick={() => setActiveTab("completed")}
                ><Trans id="pastArchiveOpenParen">
                  Past &amp; Archive (</Trans>{pastActs.length})
                </button>
              </div>
            </div>

            {filteredActs.length > 0 ? (
              <div className="modal-activities-list">
                {filteredActs.map((act) => (
                  <div className="modal-activity-card" key={act.id}>
                    <div className="modal-act-left">
                      <div className="modal-act-badges">
                        <span className="act-type-tag">{act.type}</span>
                        <StatusBadge status={act.status} />
                      </div>
                      <h4>{act.title}</h4>
                      <p className="modal-act-desc">{act.description}</p>
                      <div className="modal-act-meta">
                        <span>📅 {act.date}</span>
                        {act.time && <span>⏰ {act.time}</span>}
                        <span>📍 {act.location}</span>
                        <span>🌐 {act.language}</span>
                      </div>
                    </div>

                    <div className="modal-act-right">
                      {act.status === "upcoming" ? (publicLink(act.registrationLink)? (
                        <a
                          href={publicLink(act.registrationLink)}
                          target="_blank"
                          rel="noreferrer"
                          className="modal-act-register-btn"
                        >
                          {am.registerNow || "Register Now"} ↗
                        </a>
                      ):<span className="archived-pill"><Trans id="registrationNotOpen">Registration not open yet</Trans></span>) : (
                        <div className="modal-act-archived-info">
                          <span className="archived-pill">{le?.completed || "Completed"}</span>
                          {act.materials && <small>{act.materials}</small>}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="modal-activities-empty">
                <p>No {activeTab}<Trans id="certifiedActivityNote"> approved education activities recorded under this category.</Trans></p>
              </div>
            )}
          </div>

          {/* Explicit Boundary Notice */}
          <div className="facilitator-modal-boundary-box">
            <span className="boundary-icon">🛡️</span>
            <div>
              <strong><Trans id="governanceNotice">Boundary &amp; Governance Notice:</Trans></strong>
              <p><Trans id="governanceText">
                Certified Trainer status reflects the defined project training and certification scope under
                the RCBC Hope Care &amp; Alzheimer's Disease Foundation Malaysia (ADFM) DCS-TTT initiative.
                It should not be presented or construed as a broader professional endorsement or guarantee.
              </Trans></p>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="facilitator-modal-footer">
          {facilitator.teaching_allowed&&<a
            href="/about/contact"
            target="_blank"
            rel="noreferrer"
            className="primary-button"
          >
            {le.trainerGovernance.contact}
          </a>}
          <button type="button" className="btn-secondary" onClick={onClose}>
            {le?.closeProfile || "Close Profile"}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}

/* ================================================================
   SECTION 3: EVENTS (Restored & Supercharged with Dialogue, Calendar, News)
   ================================================================ */
function EventsSection() {
  const { t, translateLabel } = useLanguage();
  const le = t.learnEvents;
  const ev = le?.eventsSection || {};
  const activities = usePublicActivities();
  const cmsContent = useLearnEventsContent();
  const eventsCms = cmsContent.events || {};
  const [selectedActivity, setSelectedActivity] = useState(null);
  const [lightboxData, setLightboxData] = useState(null);

  const activeRoadmaps = eventsCms.roadmap || [];

  // Carousel state
  const [activeRoadmapIndex, setActiveRoadmapIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState("next"); // 'next' | 'prev'
  const [isAnimating, setIsAnimating] = useState(false);

  const currentRoadmap = activeRoadmaps[activeRoadmapIndex] || activeRoadmaps[0];

  const handlePrevRoadmap = () => {
    if (isAnimating) return;
    setSlideDirection("prev");
    setIsAnimating(true);
    setActiveRoadmapIndex((prev) => (prev === 0 ? activeRoadmaps.length - 1 : prev - 1));
    setTimeout(() => setIsAnimating(false), 400);
  };

  const handleNextRoadmap = () => {
    if (isAnimating) return;
    setSlideDirection("next");
    setIsAnimating(true);
    setActiveRoadmapIndex((prev) => (prev === activeRoadmaps.length - 1 ? 0 : prev + 1));
    setTimeout(() => setIsAnimating(false), 400);
  };

  const handleSelectRoadmap = (idx) => {
    if (idx === activeRoadmapIndex || isAnimating) return;
    setSlideDirection(idx > activeRoadmapIndex ? "next" : "prev");
    setIsAnimating(true);
    setActiveRoadmapIndex(idx);
    setTimeout(() => setIsAnimating(false), 400);
  };

  // Filters state
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCity, setSelectedCity] = useState("All cities");
  const [selectedFormat, setSelectedFormat] = useState("All formats");
  const [selectedLanguage, setSelectedLanguage] = useState("All languages");
  const [statusFilter, setStatusFilter] = useState("all"); // 'all', 'upcoming', 'completed'

  // Format list for filtering
  const eventFormats = ["All formats", "Dialogue", "Expo", "Forum", "Workshop", "Seminar", "RCBC Webinar", "CT Webinar", "DCS-Family", "DCS-TTT", "Public Talk", "Other"];

  const availableCities = useMemo(() => {
    const set = new Set(["Online", ...cities, "Sarikei", "Mukah", "Kapit", "Betong", "Sri Aman", "Limbang", "Serian"]);
    activities.forEach((a) => {
      if (a.city?.trim()) set.add(a.city.trim());
    });
    return [...set].sort();
  }, [activities]);

  // Filtered community activities
  const filteredEvents = useMemo(() => {
    return activities.filter((ev) => {
      // Status filter
      if (statusFilter === "upcoming" && ev.status !== "upcoming" && ev.status !== "registration-closed") return false;
      if (statusFilter === "completed" && ev.status !== "completed") return false;

      // City filter
      if (selectedCity !== "All cities") {
        const sel = selectedCity.toLowerCase();
        const matchesCity =
          (ev.city && ev.city.toLowerCase() === sel) ||
          (ev.location && ev.location.toLowerCase().includes(sel)) ||
          (ev.venue && ev.venue.toLowerCase().includes(sel)) ||
          (ev.fullLocation && ev.fullLocation.toLowerCase().includes(sel));
        if (!matchesCity) return false;
      }

      // Format filter
      if (selectedFormat !== "All formats" && ev.type !== selectedFormat) return false;

      // Language filter
      if (selectedLanguage !== "All languages") {
        if (!ev.language || !ev.language.includes(selectedLanguage)) return false;
      }

      // Search query
      if (searchQuery.trim()) {
        const text = `${ev.title} ${ev.description} ${ev.location} ${ev.venue || ''} ${ev.speaker} ${ev.type} ${ev.city} ${ev.suitableFor || ''} ${ev.audience || ''}`.toLowerCase();
        if (!text.includes(searchQuery.toLowerCase().trim())) return false;
      }

      return true;
    });
  }, [activities, searchQuery, selectedCity, selectedFormat, selectedLanguage, statusFilter]);

  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    selectedCity !== "All cities" ||
    selectedFormat !== "All formats" ||
    selectedLanguage !== "All languages" ||
    statusFilter !== "all";

  const clearAllFilters = () => {
    setSearchQuery("");
    setSelectedCity("All cities");
    setSelectedFormat("All formats");
    setSelectedLanguage("All languages");
    setStatusFilter("all");
  };

  const outreachStories = eventsCms.communityOutreach?.stories || [];

  const outreachPillars = eventsCms.communityOutreach?.pillars || [];

  const newsArticles = eventsCms.headlinesNews?.articles || [];

  return (
    <main className="module-main events-experience-module">
      {cmsContent._loadError&&<p className="tp-note" role="alert">{cmsContent._loadError}</p>}
      {activities.loadError&&<p className="tp-note" role="alert">{activities.loadError}</p>}
      {/* ---- Interactive Jump Bar ---- */}
      <section className="events-subnav-section">
        <div className="section-container">
          <div className="events-subnav-bar">
            <span className="subnav-label">{le?.jumpTo || "Jump to Section:"}</span>
            <div className="subnav-pills">
              <a href="#yearly-calendar" className="subnav-pill">
                <span className="subnav-icon">📅</span> {le?.yearlyCal || "Yearly Activity Calendar"}
              </a>
              <a href="#community-dialogues" className="subnav-pill">
                <span className="subnav-icon">🗣️</span> {le?.communityDial || "Community Dialogues"}
              </a>
              <a href="#event-finder" className="subnav-pill">
                <span className="subnav-icon">🔍</span> {le?.communityEvents || "Event Finder & Filters"}
              </a>
              <a href="#media-coverage" className="subnav-pill">
                <span className="subnav-icon">📰</span> {ev.mediaHeadlines || le?.pressHighlights || "Press & Media Highlights"}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ---- Section 1: Yearly Activity Calendar (Clean & Modern Interactive Showcase) ---- */}
      {currentRoadmap&&<section id="yearly-calendar" className="events-feature-section yearly-calendar-section">
        <div className="section-container">
          {/* Header & Switcher Row */}
          <div className="yearly-calendar-header-row">
            <div className="events-section-header">
              <span className="section-label">{ev.roadmapLabel || "Annual Activity Roadmap"}</span>
              <h2>{currentRoadmap.title}</h2>
              <p>{currentRoadmap.intro}</p>
            </div>

            {/* Clean Segmented Calendar Switcher */}
            <div className="calendar-switcher-dock" aria-label={translateLabel("Select calendar edition", "selectCalendar")}>
              <div className="switcher-pills" role="group">
                {activeRoadmaps.map((rm, idx) => (
                  <button
                    key={rm.id || idx}
                    type="button"
                    className={`switcher-pill-btn ${idx === activeRoadmapIndex ? "is-active" : ""}`}
                    onClick={() => handleSelectRoadmap(idx)}
                    role="tab"
                    aria-selected={idx === activeRoadmapIndex}
                  >
                    {rm.editionLabel}
                  </button>
                ))}
              </div>

              <div className="switcher-nav-arrows">
                <button
                  type="button"
                  className="switcher-arrow-btn"
                  onClick={handlePrevRoadmap}
                  aria-label={translateLabel("Previous calendar edition", "previousCalendar")}
                  title={translateLabel("Previous calendar edition", "previousCalendar")}
                >
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polyline points="15 18 9 12 15 6" />
                  </svg>
                </button>

                <div className="switcher-counter-pill">
                  <span className="switcher-count-num">{activeRoadmapIndex + 1}</span>
                  <span className="switcher-count-sep">/</span>
                  <span className="switcher-count-total">{activeRoadmaps.length}</span>
                </div>

                <button
                  type="button"
                  className="switcher-arrow-btn"
                  onClick={handleNextRoadmap}
                  aria-label={translateLabel("Next calendar edition", "nextCalendar")}
                  title={translateLabel("Next calendar edition", "nextCalendar")}
                >
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Animated Multi-Calendar Showcase Grid */}
          <div
            className={`yearly-calendar-showcase-grid ${slideDirection === "next" ? "slide-from-right" : "slide-from-left"
              }`}
            key={currentRoadmap.id}
          >
            {/* Visual Poster Card */}
            <div
              className="calendar-poster-card"
              role="button"
              tabIndex={0}
              onClick={() =>
                setLightboxData({
                  image: resolveMediaImage(currentRoadmap.image || currentRoadmap.poster, yearlyCalendar2026Poster),
                  title: currentRoadmap.title,
                  subtitle: `${currentRoadmap.theme} — Annual Roadmap`,
                  caption: `${currentRoadmap.title} (${currentRoadmap.period}). Official activity roadmap delivered by Rotary Club of Bintulu Central and partner organisations across Sarawak.`,
                  date: currentRoadmap.period,
                })
              }
              onKeyDown={(e) =>
                e.key === "Enter" &&
                setLightboxData({
                  image: resolveMediaImage(currentRoadmap.image || currentRoadmap.poster, yearlyCalendar2026Poster),
                  title: currentRoadmap.title,
                  subtitle: `${currentRoadmap.theme} — Annual Roadmap`,
                  caption: `${currentRoadmap.title} (${currentRoadmap.period}).`,
                  date: currentRoadmap.period,
                })
              }
            >
              <div className="calendar-poster-thumb-wrap">
                <img
                  src={resolveMediaImage(currentRoadmap.image || currentRoadmap.poster, yearlyCalendar2026Poster)}
                  alt={currentRoadmap.title}
                  className="calendar-poster-img"
                />
                <div className="calendar-poster-hover-overlay">
                  <span className="poster-zoom-pill">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <circle cx="11" cy="11" r="8" />
                      <line x1="21" y1="21" x2="16.65" y2="16.65" />
                      <line x1="11" y1="8" x2="11" y2="14" />
                      <line x1="8" y1="11" x2="14" y2="11" />
                    </svg>
                    <span>{le?.eventsSection?.clickFullscreen || "Click to View Fullscreen"}</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Milestones Side Panel */}
            <div className="calendar-milestones-panel">
              <div className="milestones-heading">
                <div className="milestones-heading-badge-row">
                  <span className="milestones-period-tag">{currentRoadmap.period}</span>
                  <span className="milestones-theme-tag">&ldquo;{currentRoadmap.theme}&rdquo;</span>
                </div>
                <h3>{ev.roadmapHighlights || "Key Roadmap Highlights"}</h3>
                <p>{ev.roadmapSubtitle || "Scheduled phases for community outreach, family workshops, and public education:"}</p>
              </div>

              {/* Connected Milestone Track */}
              <div className="milestones-stepper-track">
                <div className="stepper-line" aria-hidden="true" />
                {currentRoadmap.highlights.map((hl) => (
                  <div className="stepper-item" key={hl.num}>
                    <div className={`stepper-node ${hl.dotClass}`}>
                      <span>{hl.num}</span>
                    </div>
                    <div className="stepper-card">
                      <div className="stepper-header-row">
                        <span className="stepper-phase">{hl.phase}</span>
                        <span className="stepper-tag">{hl.tag}</span>
                      </div>
                      <h4 className="stepper-title">{hl.title}</h4>
                      <p className="stepper-desc">{hl.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Action Buttons Bar */}
              <div className="calendar-quick-actions">
                <button
                  type="button"
                  className="calendar-primary-btn"
                  onClick={() =>
                    setLightboxData({
                      image: currentRoadmap.poster,
                      title: currentRoadmap.title,
                      subtitle: `${currentRoadmap.theme} — Annual Roadmap`,
                      caption: "Full resolution calendar roadmap for community download and printing.",
                      date: currentRoadmap.period,
                    })
                  }
                >
                  <span className="btn-icon">🔍</span><Trans id="fullCalendar"> Inspect Full Calendar Poster ↗
                </Trans></button>
                <a href="#event-finder" className="calendar-secondary-btn">
                  <span className="btn-icon">↓</span> {ev.browseSchedule || "Browse Event Schedule Below"}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>}

      {/* ---- Section 2: Community Outreach Showcase ---- */}
      <section id="community-dialogues" className="events-feature-section dialogues-showcase-section">
        <div className="section-container">
          <div className="events-section-header">
            <span className="section-label">{eventsCms.communityOutreach?.eyebrow || ev.communityOutreach || "Community Outreach"}</span>
            <h2>{eventsCms.communityOutreach?.mainTitle || ev.sibuBatch2Title || "Alzheimer’s Care Project: TTT Batch 2 in Sibu"}</h2>
            <p>
              {eventsCms.communityOutreach?.intro || ev.sibuBatch2Desc || "Back in May, our Batch 2 TTT in Sibu brought together a group of passionate participants from Kapit, Betong, and Sibu, who dedicated three days to learning, practicing, and preparing to serve their communities."}
            </p>
          </div>

          {/* Dialogue Photo Gallery */}
          <div className="dialogues-gallery-grid">
            {outreachStories.map((story, sIdx) => {
              const storyImg = resolveMediaImage(story.image, sIdx === 0 ? dialogueImg1 : dialogueImg2);
              return (
                <article
                  key={story.id || sIdx}
                  className="dialogue-photo-card"
                  onClick={() =>
                    setLightboxData({
                      image: storyImg,
                      title: story.title,
                      subtitle: story.subtitle || `${story.location || 'Sarawak'} (${story.date || ''})`,
                      caption: story.description,
                      date: story.date,
                    })
                  }
                >
                  <div className="dialogue-img-wrap">
                    <img src={storyImg} alt={story.title} />
                    {story.location && <span className="dialogue-tag">{story.location}</span>}
                    <div className="dialogue-hover-btn">
                      <span>{le?.eventsSection?.viewPhoto || "🔍 View Photo"}</span>
                    </div>
                  </div>
                  <div className="dialogue-card-body">
                    <h3>{story.title}</h3>
                    <p>{story.description}</p>
                    <span className="dialogue-date">📅 {story.date}{story.location ? ` · ${story.location}` : ""}</span>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Dialogue Three Core Pillars */}
          <div className="dialogue-pillars-grid">
            {outreachPillars.map((p, pIdx) => (
              <div key={p.id || pIdx} className="dialogue-pillar-card">
                <div className="pillar-icon">{p.icon || "🌱"}</div>
                <h4>{p.title}</h4>
                <p>{p.desc || p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---- Section 3: Interactive Event Finder & Filter Bar ---- */}
      <section id="event-finder" className="events-feature-section event-finder-section">
        <div className="section-container">
          <div className="events-section-header">
            <span className="section-label">{ev.findRegisterEyebrow || "Find & Register"}</span>
            <h2>{ev.exploreTitle || "Explore Community Events & Workshops"}</h2>
            <p>
              {ev.exploreDesc || "Filter through public dialogues, regional care expos, educational workshops, and forums across Sarawak. Click any card to view details or register externally."}
            </p>
          </div>

          {/* Interactive Filter Bar */}
          <div className="event-finder-bar">
            {/* Search Input */}
            <div className="finder-search-field">
              <span className="finder-search-icon" aria-hidden="true">🔍</span>
              <input
                type="text"
                placeholder={le?.eventsSection?.searchPlaceholder || "Search events by title, venue, city, or speaker..."}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label={translateLabel("Search events", "searchEvents")}
              />
              {searchQuery && (
                <button
                  type="button"
                  className="finder-clear-input"
                  onClick={() => setSearchQuery("")}
                  aria-label={translateLabel("Clear search input", "clearSearchInput")}
                ><Trans>
                  &times;
                </Trans></button>
              )}
            </div>

            {/* Filter Selects & Controls */}
            <div className="finder-controls-row">
              <div className="finder-select-wrap">
                <label htmlFor="city-filter-select" className="sr-only">{ev.filterCity || "Filter by city"}</label>
                <select
                  id="city-filter-select"
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                >
                  <option>{ev.allCities || "All cities"}</option>
                  {availableCities.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div className="finder-select-wrap">
                <label htmlFor="format-filter-select" className="sr-only">{ev.filterFormat || "Filter by format"}</label>
                <select
                  id="format-filter-select"
                  value={selectedFormat}
                  onChange={(e) => setSelectedFormat(e.target.value)}
                >
                  {eventFormats.map((fmt) => (
                    <option key={fmt} value={fmt}>{fmt}</option>
                  ))}
                </select>
              </div>

              <div className="finder-select-wrap">
                <label htmlFor="lang-filter-select" className="sr-only">{ev.filterLanguage || "Filter by language"}</label>
                <select
                  id="lang-filter-select"
                  value={selectedLanguage}
                  onChange={(e) => setSelectedLanguage(e.target.value)}
                >
                  <option>{ev.allLanguages || "All languages"}</option>
                  {languages.map((l) => (
                    <option key={l} value={l}>{l}</option>
                  ))}
                </select>
              </div>

              {/* Status Toggle Pills */}
              <div className="finder-status-pills">
                <button
                  type="button"
                  className={`status-pill ${statusFilter === "all" ? "active" : ""}`}
                  onClick={() => setStatusFilter("all")}
                >
                  {ev.all || "All"}
                </button>
                <button
                  type="button"
                  className={`status-pill ${statusFilter === "upcoming" ? "active" : ""}`}
                  onClick={() => setStatusFilter("upcoming")}
                >
                  {ev.upcoming || "Upcoming"}
                </button>
                <button
                  type="button"
                  className={`status-pill ${statusFilter === "completed" ? "active" : ""}`}
                  onClick={() => setStatusFilter("completed")}
                >
                  {ev.past || "Past"}
                </button>
              </div>

              {hasActiveFilters && (
                <button
                  type="button"
                  className="finder-reset-btn"
                  onClick={clearAllFilters}
                >
                  {ev.resetFilters || "Reset Filters"}
                </button>
              )}
            </div>
          </div>

          {/* Results Summary Counter */}
          <div className="finder-results-counter">
            <span className="counter-badge">
              {le?.eventsSection?.eventsFound ? le.eventsSection.eventsFound.replace('{count}', filteredEvents.length).replace('{plural}', filteredEvents.length === 1 ? '' : 's') : `${filteredEvents.length} event${filteredEvents.length === 1 ? '' : 's'} found`}
            </span>
            {hasActiveFilters && (
              <span className="active-filters-hint"><Trans id="filteringBy">
                Filtering by </Trans>{selectedCity !== "All cities" && `City: ${selectedCity} `}
                {selectedFormat !== "All formats" && `Format: ${selectedFormat} `}
                {statusFilter !== "all" && `Status: ${statusFilter}`}
              </span>
            )}
          </div>

          {/* Events Grid */}
          {filteredEvents.length > 0 ? (
            <div className="events-cards-grid">
              {filteredEvents.map((event) => {
                const closed = isEventClosed(event);
                return (
                  <article className="rich-event-card" key={event.id}>
                    <div className="event-card-header">
                      <div className="event-card-thumb-wrap">
                        <img src={event.poster || eventImage} alt="" className="event-card-thumb" />
                        <div className="event-thumb-overlay" />
                      </div>
                      <div className="event-card-badges">
                        <span className="event-type-badge">{event.type}</span>
                        {closed ? (
                          <span className="status-badge status-registration-closed"><Trans id="registrationClosed">Registration Closed</Trans></span>
                        ) : (
                          <StatusBadge status={event.status} />
                        )}
                      </div>
                    </div>

                    <div className="event-card-body">
                      <h3 className="event-card-title"><Link to={eventPath(event.id)}>{event.title}</Link></h3>
                      <EventPriceLabel event={event} />
                      <p className="event-card-desc">{event.description}</p>

                      <div className="event-meta-list">
                        <div className="event-meta-item">
                          <span className="meta-icon">📅</span>
                          <span>{event.date}</span>
                        </div>
                        {event.time && (
                          <div className="event-meta-item">
                            <span className="meta-icon">⏰</span>
                            <span>{event.time}</span>
                          </div>
                        )}
                        {event.capacity && (
                          <div className="event-meta-item">
                            <span className="meta-icon">👥</span>
                            <span><Trans id="capacityColon">Capacity: </Trans>{event.capacity}<Trans id="seats"> seats</Trans></span>
                          </div>
                        )}
                        {(event.registrationDeadlineFormatted || event.registrationDeadline) && (
                          <div className="event-meta-item">
                            <span className="meta-icon">⏳</span>
                            <span><Trans id="deadlineColon">Deadline: </Trans>{event.registrationDeadlineFormatted || event.registrationDeadline}</span>
                          </div>
                        )}
                        <div className="event-meta-item">
                          <span className="meta-icon">📍</span>
                          <span>{event.fullLocation || event.location || event.city}</span>
                        </div>
                        {(event.suitableFor || event.audience) && (
                          <div className="event-meta-item">
                            <span className="meta-icon">🎯</span>
                            <span><Trans id="suitableForColon">Suitable for: </Trans>{event.suitableFor || event.audience}</span>
                          </div>
                        )}
                        <div className="event-meta-item">
                          <span className="meta-icon">🌐</span>
                          <span>{event.language}</span>
                        </div>
                        {event.speaker && (
                          <div className="event-meta-item">
                            <span className="meta-icon">👤</span>
                            <span>{event.speaker}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="event-card-footer">
                      {event.registration_settings&&<button type="button" className="event-register-btn" onClick={()=>setSelectedActivity(event)}><Trans id="viewRegistration">View registration details</Trans></button>}
                      {!event.registration_settings&&(event.status === "cancelled" ? (
                        <span className="event-completed-tag" style={{ background: "#fee2e2", color: "#991b1b", border: "1px solid #fecaca" }}><Trans id="cancelled">Cancelled</Trans></span>
                      ) : event.status === "completed" ? (
                        <span className="event-completed-tag">{ev.sessionCompleted || "Session Completed"}</span>
                      ) : closed ? (
                        <span className="event-completed-tag" style={{ background: "#fef3c7", color: "#92400e", border: "1px solid #fde68a" }}><Trans id="registrationClosed">Registration Closed</Trans></span>
                      ) : publicLink(event.registrationLink) ? (
                        <a
                          href={publicLink(event.registrationLink)}
                          target="_blank"
                          rel="noreferrer"
                          className="event-register-btn"
                        >
                          {ev.registerGoogleForm || "Register via Google Form ↗"}
                        </a>
                      ) : <span className="event-completed-tag"><Trans id="registrationNotOpen">Registration not open yet</Trans></span>)}
                      <button
                        type="button"
                        className="event-details-btn"
                        onClick={() => setSelectedActivity(event)}
                      >
                        {ev.viewDetails || "View Details"}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="events-empty-state">
              <span className="empty-icon">🔍</span>
              <h3>{ev.noMatchingEvents || "No matching events found"}</h3>
              <p>{ev.noMatchingDesc || "We couldn't find any events matching your selected search query or filters."}</p>
              <button type="button" className="primary-button" onClick={clearAllFilters}>
                {ev.clearAllFilters || "Clear All Filters"}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ---- Section 4: Sarawak Dementia Care in the News (News) ---- */}
      <section id="media-coverage" className="events-feature-section media-coverage-section">
        <div className="section-container">
          <div className="events-section-header">
            <span className="section-label">{ev.mediaHeadlines || le?.pressHighlights || "Press & Media Highlights"}</span>
            <h2>{ev.mediaHeadlines || "Sarawak Dementia Care in the Headlines"}</h2>
            <p>
              {ev.mediaDesc || "Major regional news articles and press features reporting on the RCBC Hope Care initiative, public dialogues, and train-the-trainer education."}
            </p>
          </div>

          <div className="news-clippings-grid">
            {newsArticles.map((art, aIdx) => {
              const artImg = resolveMediaImage(art.image, aIdx === 0 ? newsSinChew : newsSeeHua);
              return (
                <article
                  key={art.id || aIdx}
                  className="news-clipping-card"
                  onClick={() =>
                    setLightboxData({
                      image: artImg,
                      title: `${art.outlet || 'News Outlet'} (${art.mainTitle || art.title || 'Press Clipping'})`,
                      subtitle: art.subtitle || "Sarawak Regional Press Feature",
                      caption: art.intro || art.description || "Feature article reporting on the Rotary Club of Bintulu Central HopeCare project.",
                      date: art.date || "Published Feature",
                    })
                  }
                >
                  <div className="news-img-wrap">
                    <img src={artImg} alt={art.mainTitle || art.title || "Press Coverage"} />
                    <div className="news-img-hover-overlay">
                      <span><Trans id="newsClipping">🔍 Read Newspaper Clipping</Trans></span>
                    </div>
                  </div>
                  <div className="news-card-body">
                    <div className="news-outlet-meta">
                      <span className="news-outlet-tag">{art.outlet}</span>
                      {art.langPill && <span className="news-lang-pill">{art.langPill}</span>}
                    </div>
                    <h3>{art.mainTitle || art.title}</h3>
                    <p>{art.intro || art.description}</p>
                    <div className="news-action-bar">
                      <span className="news-click-prompt"><Trans id="highResClipping">Click to open high-res newspaper clipping ↗</Trans></span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---- Section 5: Community Collaboration Banner ---- */}
      <section className="events-collab-cta-section">
        <div className="section-container">
          <div className="collab-cta-box">
            <div className="collab-cta-text">
              <span className="collab-label"><Trans id="grassroot">Grassroots Collaboration</Trans></span>
              <h2><Trans id="dialogueTown">Want to Host a Dementia Dialogue in Your Town?</Trans></h2>
              <p><Trans id="dialoguePartnership">
                We partner with community halls, religious institutions, corporate offices,
                and health clinics across Sarawak to deliver free, culturally sensitive dementia education.
              </Trans></p>
            </div>
            <div className="collab-cta-actions">
              <a
                href="https://forms.google.com/"
                target="_blank"
                rel="noreferrer"
                className="collab-btn-primary"
              ><Trans id="proposeVenue">
                Propose an Event / Venue ↗
              </Trans></a>
              <Link to="/learn-events/certified-trainers" className="collab-btn-secondary"><Trans id="viewTrainers">
                View Certified Trainers
              </Trans></Link>
            </div>
          </div>
        </div>
      </section>

      {/* Reusable Activity Detail Modal */}
      {selectedActivity && (
        <ActivityModal
          activity={selectedActivity}
          onClose={() => setSelectedActivity(null)}
        />
      )}

      {/* Reusable Image Lightbox Modal */}
      {lightboxData && (
        <ImageLightboxModal
          isOpen={!!lightboxData}
          onClose={() => setLightboxData(null)}
          image={lightboxData.image}
          title={lightboxData.title}
          subtitle={lightboxData.subtitle}
          caption={lightboxData.caption}
          date={lightboxData.date}
        />
      )}
    </main>
  );
}

/* ================================================================
   SECTION 4: CERTIFIED TRAINERS (Restored & Supercharged with ADFM & Toolkit)
   ================================================================ */
/* ================================================================
   MEDICAL CAROUSEL — draggable, auto-flowing, prev/next
   ================================================================ */
function MedicalCarousel({ trainers: carouselTrainers, onSelect, onViewAll }) {
  const { t, translateLabel } = useLanguage();
  const trackRef = useRef(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const startScroll = useRef(0);
  const hasDragged = useRef(false);
  const scrollBy = dir => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector(".ct-mc-card");
    el.scrollBy({left: dir * (card ? card.offsetWidth + 20 : 280), behavior: "smooth"});
  };
  const onPointerDown = e => {
    if (e.button !== 0 || carouselTrainers.length < 2) return;
    isDragging.current = true;
    hasDragged.current = false;
    startX.current = e.clientX;
    startScroll.current = trackRef.current?.scrollLeft ?? 0;
    trackRef.current?.setPointerCapture(e.pointerId);
  };
  const onPointerMove = e => {
    if (!isDragging.current || !trackRef.current) return;
    const dx = e.clientX - startX.current;
    if (Math.abs(dx) > 4) hasDragged.current = true;
    trackRef.current.scrollLeft = startScroll.current - dx;
  };
  const onPointerUp = () => {
    isDragging.current = false;
    setTimeout(() => { hasDragged.current = false; }, 50);
  };
  if (!carouselTrainers || carouselTrainers.length === 0) return null;
  const items = carouselTrainers;


  return (
    <section className="ct-carousel-section">
      <div className="section-container">
        <div className="ct-carousel-header">
          <div className="ct-carousel-header-text">
            <span className="ct-section-eyebrow">{t.learnEvents.trainerGovernance.hcp}</span>
            <h3 className="ct-section-title">{t.learnEvents.trainerGovernance.hcp}</h3>
            <p className="ct-section-sub">
              {carouselTrainers.length}<Trans id="certified"> certified </Trans>{carouselTrainers.length === 1 ? "trainer" : "trainers · Drag or use the arrows to browse"}
            </p>
          </div>
          {carouselTrainers.length > 1 && <div className="ct-carousel-nav-btns">
            <button type="button" className="ct-nav-btn" onClick={() => scrollBy(-1)} aria-label={translateLabel("Previous trainer", "previousTrainer")}>←</button>
            <button type="button" className="ct-nav-btn" onClick={() => scrollBy(1)} aria-label={translateLabel("Next trainer", "nextTrainer")}>→</button>
          </div>}
        </div>

        <div className="ct-carousel-outer">
          <div
            className="ct-carousel-track"
            ref={trackRef}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            role="list"
            aria-label={t.learnEvents.trainerGovernance.hcp}
          >
            {items.map((trainer, idx) => (
              <div
                key={`mc-${trainer.id}-${idx}`}
                className="ct-mc-card"
                style={{ "--mc-color": trainer.badgeColor || "#0d716b" }}
                role="listitem"
              >
                <div className="ct-mc-top-bar" aria-hidden="true" />
                <div className="ct-mc-avatar-wrap">
                  <div className="ct-mc-avatar">
                    <span className="ct-mc-initials">{trainer.initials}</span>
                    <span className="ct-mc-verified" aria-hidden="true">✓</span>
                  </div>
                </div>
                <div className="ct-mc-body">
                  <span className="ct-mc-badge">{t.learnEvents.trainerGovernance.hcp}</span>
                  <strong className="ct-mc-name">{trainer.name}</strong>
                  <span className="ct-mc-role">{trainer.role}</span>
                  <span className="ct-mc-inst">{trainer.institution.split(",")[0]}</span>
                </div>
                <div className="ct-mc-footer">
                  <button
                    type="button"
                    className="ct-mc-cta"
                    onClick={() => !hasDragged.current && onSelect(trainer)}
                    onPointerDown={(e) => e.stopPropagation()}
                    aria-label={`View profile of ${trainer.name}`}
                  ><Trans id="viewProfileArrow">
                    View profile →
                  </Trans></button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="ct-carousel-bottom">
          <button type="button" className="ct-view-all-btn" onClick={onViewAll}><Trans id="viewDirectoryArrow">View full directory →</Trans></button>
        </div>
      </div>
    </section>
  );
}

/* ================================================================
   SECTION 4: CERTIFIED TRAINERS
   ================================================================ */
function TrainerPermissions({trainer}){
 const {t}=useLanguage(),copy=t.learnEvents.trainerGovernance;
 return <div className="trainer-permissions"><dl><dt>{copy.assessment}</dt><dd>{ASSESSMENT_LABEL[trainer.assessment_status]||'Not assessed yet'}</dd><dt>{copy.certificate}</dt><dd>{trainer.certificate_ref||'—'}</dd><dt>{copy.teaching}</dt><dd>{trainer.teaching_allowed?copy.approved:copy.notApproved}</dd></dl>{trainer.teaching_allowed&&<details><summary>{copy.scope}</summary><ul>{(trainer.teaching_permissions||[]).map(p=><li key={p.scope}>{p.scope}{p.modules.length?': '+p.modules.join(', '):''}</li>)}</ul>{trainer.public_teaching_conditions&&<p>{trainer.public_teaching_conditions}</p>}</details>}{trainer.contact_email&&<p><a href={'mailto:'+trainer.contact_email}>{trainer.contact_email}</a></p>}{trainer.contact_phone&&<p>{trainer.contact_phone}</p>}</div>;
}
function CertifiedTrainers() {
  const { t: i18nData, translateLabel } = useLanguage();
  const le = i18nData.learnEvents;
  const cs = le?.certifiedTrainersSection || {};
  const activities = usePublicActivities();
  const [trainers,setTrainers]=useState([]);
  const [directoryError,setDirectoryError]=useState('');
  useEffect(()=>{
   let active=true;
   const refresh=()=>fetch('/api/trainers',{cache:'no-store'}).then(r=>{if(!r.ok)throw Error('Trainer directory unavailable');return r.json();}).then(rows=>{if(active){setTrainers(Array.isArray(rows)?rows.map(publicTrainer):[]);setDirectoryError('');}}).catch(e=>{if(active)setDirectoryError(e.message);});
   refresh();window.addEventListener('focus',refresh);return()=>{active=false;window.removeEventListener('focus',refresh);};
  },[]);
  const [selectedFacilitatorModal, setSelectedFacilitatorModal] = useState(null);
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [trainerCity, setTrainerCity] = useState("All cities");
  const [trainerLanguage, setTrainerLanguage] = useState("All languages");
  const [expandedTrainer, setExpandedTrainer] = useState(null);
  const [openFaq, setOpenFaq] = useState(null);
  const [trainerLightbox, setTrainerLightbox] = useState(null);

  const clinicalFacilitators = useMemo(() => trainers.filter((t) => t.category === "hcp"), [trainers]);
  const advisoryFacilitators = useMemo(() => trainers.filter((t) => t.category === "non-hcp"), [trainers]);

  const getTrainerActivities = (trainer) => activities.filter((a) => {
    const tid = typeof trainer === 'object' ? trainer?.id : trainer;
    const tname = typeof trainer === 'object' ? trainer?.name?.toLowerCase().trim() : '';
    if (a.trainerId && (a.trainerId === tid || String(a.trainerId) === String(tid))) return true;
    if (a.trainers?.some(t => t.trainerId === tid || String(t.trainerId) === String(tid))) return true;
    if (tname && a.trainers?.some(t => t.name && t.name.toLowerCase().trim() === tname)) return true;
    if (tname && a.speaker && a.speaker.toLowerCase().includes(tname)) return true;
    return false;
  });

  const filteredTrainers = useMemo(() => trainers.filter((t) => {
    if (activeCategory !== "all" && t.category !== activeCategory) return false;
    if (trainerCity !== "All cities" && t.city !== trainerCity) return false;
    if (trainerLanguage !== "All languages" && !t.language.toLowerCase().includes(trainerLanguage.toLowerCase())) return false;
    if (searchQuery.trim()) {
      const text = `${t.name} ${t.role} ${t.institution} ${t.city} ${t.bio}`.toLowerCase();
      if (!text.includes(searchQuery.toLowerCase().trim())) return false;
    }
    return true;
  }), [trainers, activeCategory, trainerCity, trainerLanguage, searchQuery]);

  const scrollToDirectory = (category = "all") => {
    setActiveCategory(category);
    const el = document.getElementById("trainer-directory");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const defaultTrainerSteps = [
    { num: "01", title: "Learn", subtitle: "Foundations & Clinical Insight", desc: "Build a strong understanding of dementia types, symptom progression, and person-centred care principles guided by ADFM syllabus." },
    { num: "02", title: "Prepare", subtitle: "Audience & Curriculum Selection", desc: "Select the appropriate DCS module and tailor slide decks to your local community dialect." },
    { num: "03", title: "Deliver", subtitle: "Facilitate with Empathy & Dignity", desc: "Conduct interactive, judgment-free workshops that invite active storytelling and teach practical daily techniques." },
    { num: "04", title: "Reflect", subtitle: "Participant Feedback & Assessment", desc: "Collect feedback forms, log attendance with the RCBC committee, and evaluate areas for improvement." },
    { num: "05", title: "Connect", subtitle: "Sustained Community Respite", desc: "Link participants with local support groups, memory clinics, and future webinars so no family walks alone." },
  ];

  const defaultTrainerFaqs = [
    { q: "Can certified trainers adapt materials into local dialects?", a: "Yes. Trainers are encouraged to deliver sessions in local Sarawakian dialects. However, core medical terminology and slide contents must follow the approved RCBC & ADFM framework." },
    { q: "How should personal medical or diagnostic questions be handled?", a: "Community education sessions must remain educational, not diagnostic. Trainers guide participants to qualified geriatricians or government clinics for formal assessment." },
    { q: "How do I register or announce a new community workshop?", a: "Certified trainers can submit planned session dates via the RCBC Trainer Portal. Once approved, sessions are published on this website's Upcoming Calendar." },
    { q: "What are the eligibility requirements for DCS-TTT certification?", a: "Applicants should be healthcare professionals, certified educators, or senior community NGO volunteers with eldercare experience. Applications undergo review by RCBC and ADFM master trainers." },
  ];

  const trainerSteps = (cs.pathwaySteps && cs.pathwaySteps.length > 0) ? cs.pathwaySteps : defaultTrainerSteps;
  const trainerFaqs = (cs.faqs && cs.faqs.length > 0) ? cs.faqs : defaultTrainerFaqs;

  return (
    <main className="module-main certified-trainers-module">
      {activities.loadError&&<p className="tp-note" role="alert">{activities.loadError}</p>}
      {directoryError && <p role="alert">{directoryError}</p>}

      {/* ======================================================
          HERO
      ====================================================== */}
      <section className="ct-hero">
        <div className="section-container">
          <div className="ct-hero-inner">
            <span className="ct-eyebrow">{cs.eyebrow || "RCBC & ADFM Certified"}</span>
            <h2 className="ct-hero-title">
              {cs.heroTitlePrefix || "Meet your"}<br /><em>{cs.heroTitleEm || "facilitators."}</em>
            </h2>
            <p className="ct-hero-sub">
              {le.trainerGovernance.intro}
            </p>
            <div className="ct-hero-stats">
              <div className="ct-stat"><strong>{clinicalFacilitators.length}</strong><span>{le.trainerGovernance.hcp}</span></div>
              <div className="ct-stat-divider" />
              <div className="ct-stat"><strong>{advisoryFacilitators.length}</strong><span>{le.trainerGovernance.nonHcp}</span></div>
            </div>
          </div>
        </div>
      </section>

      <div className="section-container">
        <TrainerPortalCallout />
      </div>

      {/* ======================================================
          CAROUSEL — Medical Professionals
      ====================================================== */}
      <MedicalCarousel
        trainers={clinicalFacilitators}
        onSelect={setSelectedFacilitatorModal}
        onViewAll={() => scrollToDirectory("hcp")}
      />

      {/* ======================================================
          ADVISORY BOARD
      ====================================================== */}
      <section className="ct-advisory-section">
        <div className="section-container">
          <div className="ct-advisory-header">
            <span className="ct-section-eyebrow advisory">{le.trainerGovernance.nonHcp}</span>
            <h3 className="ct-section-title">{le.trainerGovernance.nonHcp}</h3>
            <p className="ct-section-sub">
              {le.trainerGovernance.nonHcpIntro}
            </p>
          </div>

          <div className="ct-advisory-grid">
            {advisoryFacilitators.map((t) => (
              <button
                key={t.id}
                type="button"
                className="ct-advisory-card"
                style={{ "--advisory-color": t.badgeColor || "#1e3a8a" }}
                onClick={() => setSelectedFacilitatorModal(t)}
                aria-label={`View profile of ${t.name}`}
              >
                <div className="ct-advisory-avatar">
                  <span className="ct-advisory-initials">{t.initials}</span>
                </div>
                <div className="ct-advisory-info">
                  <span className="ct-advisory-badge">{le.trainerGovernance.nonHcp}</span>
                  <strong className="ct-advisory-name">{t.name}</strong>
                  <span className="ct-advisory-role">{t.role}</span>
                  <span className="ct-advisory-inst">{t.institution.split(",")[0]}</span>
                </div>
                <div className="ct-advisory-footer">
                  <span className="ct-advisory-cta"><Trans id="viewProfileArrow">View profile →</Trans></span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ======================================================
          DIRECTORY — filter + grid
      ====================================================== */}
      <section id="trainer-directory" className="trainer-directory-section">
        <div className="section-container">
          <div className="trainer-boundary-banner" role="note">
            <div className="boundary-shield-icon" aria-hidden="true">🛡️</div>
            <div className="boundary-text-content">
              <h4>{cs.scopeBoundaryTitle || "Certification Scope & Boundary"}</h4>
              <p>
                {cs.scopeBoundaryDesc || "Certified Trainer status is granted strictly for community dementia education under the RCBC & ADFM DCS-TTT initiative, and should not be construed as a broader clinical endorsement or guarantee."}
              </p>
            </div>
          </div>

          <div className="directory-header-row">
            <div>
              <span className="section-label"><Trans id="verifiedProfiles">Verified Profiles</Trans></span>
              <h2>{le?.directoryTitle || "Trainer Directory & Approved Activities"}</h2>
            </div>
          </div>

          <div className="directory-controls-bar">
            <div className="directory-track-tabs" role="group" aria-label={translateLabel("Facilitator Category", "facilitatorCategory")}>
              <button type="button" className={`track-tab-btn ${activeCategory === "all" ? "is-active" : ""}`} onClick={() => setActiveCategory("all")} role="tab" aria-selected={activeCategory === "all"}>{le?.all || "All"} ({trainers.length})</button>
              <button type="button" className={`track-tab-btn ${activeCategory === "hcp" ? "is-active" : ""}`} onClick={() => setActiveCategory("hcp")} role="tab" aria-selected={activeCategory === "hcp"}>{le.trainerGovernance.hcp} ({clinicalFacilitators.length})</button>
              <button type="button" className={`track-tab-btn ${activeCategory === "non-hcp" ? "is-active" : ""}`} onClick={() => setActiveCategory("non-hcp")} role="tab" aria-selected={activeCategory === "non-hcp"}>{le.trainerGovernance.nonHcp} ({advisoryFacilitators.length})</button>
            </div>
            <div className="directory-filters-cluster">
              <div className="directory-search-input-wrap">
                <input type="text" placeholder={le?.searchPlaceholder || "Search name, clinic, or role..."} value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} aria-label={translateLabel("Search trainers", "searchTrainers")} />
                {searchQuery && <button type="button" className="search-clear-btn" onClick={() => setSearchQuery("")} aria-label={translateLabel("Clear")}><Trans>&times;</Trans></button>}
              </div>
              <select value={trainerCity} onChange={(e) => setTrainerCity(e.target.value)} aria-label={translateLabel("Filter by city", "otherCityFilter")}>
                <option value="All cities">{le?.allCities || "All cities"}</option>
                {cities.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
              <select value={trainerLanguage} onChange={(e) => setTrainerLanguage(e.target.value)} aria-label={translateLabel("Filter by language")}>
                <option value="All languages">{le?.allLanguages || "All languages"}</option>
                {languages.map((l) => <option key={l} value={l}>{l}</option>)}
              </select>
            </div>
          </div>

          {filteredTrainers.length > 0 ? (
            <div className="trainer-profiles-grid">
              {filteredTrainers.map((t) => {
                const trainerActivities = getTrainerActivities(t);
                const upcomingCount = trainerActivities.filter((a) => a.status === "upcoming").length;
                const pastCount = trainerActivities.filter((a) => a.status === "completed").length;
                const isOpen = expandedTrainer === t.id;
                const isAdvisory = t.category === "non-hcp";
                return (
                  <article className={`trainer-profile-card ${isAdvisory ? "card-advisory-theme" : ""} ${isOpen ? "is-expanded" : ""}`} key={t.id}>
                    <div className="trainer-card-topbar">
                      <div className="trainer-avatar-wrap" style={{ backgroundColor: t.badgeColor || "#0d716b" }}>
                        {t.photo ? <img src={t.photo} alt={t.name} style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "50%" }} /> : <span className="trainer-avatar-letter">{t.initials || t.name.charAt(0)}</span>}
                        <span className="trainer-verified-check" title={translateLabel("RCBC Verified", "verifiedRCBC")}>✓</span>
                      </div>
                      <div className="trainer-primary-info">
                        <span className={`trainer-category-chip ${isAdvisory ? "chip-advisory" : "chip-clinical"}`}>{isAdvisory?le.trainerGovernance.nonHcp:le.trainerGovernance.hcp}</span>
                        <h3>{t.name}</h3>
                        <p className="trainer-role-title"><strong>{t.role}</strong><Trans> &bull; </Trans>{t.institution}</p>
                      </div>
                    </div>
                    <div className="trainer-meta-strip">
                      <div className="trainer-meta-col"><span className="meta-lbl">{le?.locationLabel || "Location"}</span><strong className="meta-val">📍 {t.city}</strong></div>
                      <div className="trainer-meta-col"><span className="meta-lbl">{le?.languageLabel || "Languages"}</span><strong className="meta-val">🌐 {t.language}</strong></div>
                    </div>
                    <p className="trainer-biography">{t.bio}</p><TrainerPermissions trainer={t}/>
                    <div className="trainer-activity-counter-bar">
                      <div className="counter-col"><strong>{upcomingCount}</strong><span>{le?.upcoming || "Upcoming"}</span></div>
                      <div className="counter-divider" />
                      <div className="counter-col"><strong>{pastCount}</strong><span>{le?.past || "Past"}</span></div>
                    </div>
                    {isOpen && (
                      <div className="trainer-drawer-content">
                        <h4><Trans id="sessionsBy">Sessions by </Trans>{t.name}:</h4>
                        {trainerActivities.length > 0 ? (
                          <div className="drawer-activities-list">
                            {trainerActivities.map((act) => (
                              <div className="drawer-activity-item" key={act.id}>
                                <div className="drawer-act-main">
                                  <span className="drawer-act-type">{act.type}</span>
                                  <strong>{act.title}</strong>
                                  <small>📅 {act.date} · 📍 {act.location}</small>
                                </div>
                                <StatusBadge status={act.status} />
                              </div>
                            ))}
                          </div>
                        ) : <p className="drawer-empty-text"><Trans id="noSessions">No active sessions assigned.</Trans></p>}
                      </div>
                    )}
                    <div className="trainer-card-actions">
                      <button type="button" className="trainer-full-profile-btn" onClick={() => setSelectedFacilitatorModal(t)}>{le?.viewTrainerProfile ? `${le.viewTrainerProfile} →` : "View Full Profile & Activities →"}</button>
                      <div className="trainer-sub-actions-row">
                        <button type="button" className="trainer-expand-toggle-btn" onClick={() => setExpandedTrainer(isOpen ? null : t.id)} aria-expanded={isOpen}>{isOpen ? "Hide Sessions ▲" : `Sessions (${trainerActivities.length}) ▼`}</button>
                        {t.teaching_allowed&&<Link to="/about/contact" className="trainer-contact-btn">{le.trainerGovernance.contact} →</Link>}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="directory-empty-state">
              <span className="empty-icon">🔍</span>
              <h3>{cs.noFacilitators || "No facilitators match your criteria"}</h3>
              <button type="button" className="primary-button" onClick={() => { setActiveCategory("all"); setSearchQuery(""); setTrainerCity("All cities"); setTrainerLanguage("All languages"); }}>{le?.resetFilters || "Reset Filters"}</button>
            </div>
          )}
        </div>
      </section>

      {/* ======================================================
          ADFM FRAMEWORK SHOWCASE
      ====================================================== */}
      <section className="trainers-framework-section">
        <div className="section-container">
          <div className="framework-box">
            <div className="framework-text">
              <span className="framework-chip">{cs.frameworkChip || "ADFM Credentialing"}</span>
              <h3>{cs.frameworkTitle || "Certification Syllabus & Guidelines"}</h3>
              <p>{cs.frameworkDesc || "Evidence-based standards governing every certified trainer. Click to view the full guide."}</p>
            </div>
            <div className="framework-posters-row">
              <div className="framework-card" role="button" tabIndex={0} onClick={() => setTrainerLightbox({ image: adfmPoster, title: "ADFM Certified Trainers Framework", subtitle: "Official Dementia Training Syllabus", caption: "Official syllabus overview and certification standards." })} onKeyDown={(e) => e.key === "Enter" && setTrainerLightbox({ image: adfmPoster, title: "ADFM Certified Trainers Framework", subtitle: "Official Dementia Training Syllabus", caption: "Official syllabus." })}>
                <div className="framework-thumb-wrap"><img src={adfmPoster} alt={translateLabel("ADFM Certified Trainers Poster", "adfmPoster")} /><div className="framework-hover-hint"><span><Trans id="viewPoster">🔍 View Poster</Trans></span></div></div>
                <div className="framework-card-info"><h4>{cs.adfmPosterTitle || "ADFM Certified Trainers Poster"}</h4><small>{cs.clickHighRes || "Click to view high-res guide"}</small></div>
              </div>
              <div className="framework-card" role="button" tabIndex={0} onClick={() => setTrainerLightbox({ image: facilitatorInfo, title: "Facilitator Information & Delivery Scope", subtitle: "ADFM Accredited Facilitator Guidelines", caption: "Facilitator competency standards and approved delivery scope." })} onKeyDown={(e) => e.key === "Enter" && setTrainerLightbox({ image: facilitatorInfo, title: "Facilitator Information", subtitle: "ADFM Guidelines", caption: "Facilitator standards." })}>
                <div className="framework-thumb-wrap"><img src={facilitatorInfo} alt={translateLabel("Facilitator Information Guide", "facilitatorGuide")} /><div className="framework-hover-hint"><span><Trans id="viewInfo">🔍 View Info</Trans></span></div></div>
                <div className="framework-card-info"><h4>{cs.facilitatorInfoTitle || "Facilitator Information Guide"}</h4><small>{cs.clickStandards || "Click to view standards & code"}</small></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================
          5-STEP TRAINER JOURNEY
      ====================================================== */}
      <section className="trainer-journey-section">
        <div className="section-container">
          <div className="events-section-header">
            <span className="section-label">{cs.pathwaySectionLabel || "Trainer Pathway"}</span>
            <h2>{cs.pathwayTitle || "Your journey as a trainer"}</h2>
            <p>{cs.pathwaySub || "Five stages from learning to community impact."}</p>
          </div>
          <div className="trainer-steps-grid">
            {trainerSteps.map((step) => (
              <article className="trainer-step-card" key={step.num}>
                <div className="step-num-badge">{step.num}</div>
                <h3>{step.title}</h3>
                <span className="step-sub">{step.subtitle}</span>
                <p>{step.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ======================================================
          FAQS
      ====================================================== */}
      <section className="trainer-faqs-section">
        <div className="section-container">
          <div className="events-section-header">
            <span className="section-label">{cs.quickAnswersLabel || "Quick Answers"}</span>
            <h2>{cs.faqsTitle || "Frequently asked questions"}</h2>
          </div>
          <div className="trainer-faqs-accordion">
            {trainerFaqs.map((faq, idx) => {
              const isFaqOpen = openFaq === idx;
              return (
                <div className={`trainer-faq-row ${isFaqOpen ? "is-active" : ""}`} key={faq.q}>
                  <button type="button" className="faq-trigger-btn" onClick={() => setOpenFaq(isFaqOpen ? null : idx)} aria-expanded={isFaqOpen}>
                    <span>{faq.q}</span>
                    <span className="faq-icon" aria-hidden="true">{isFaqOpen ? "\u2212" : "+"}</span>
                  </button>
                  {isFaqOpen && <div className="faq-answer-panel"><p>{faq.a}</p></div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* RCBC disclaimer for independently conducted training */}
      <section>
        <div className="section-container">
          <TrainerDisclaimer />
        </div>
      </section>

      {/* ======================================================
          CTA
      ====================================================== */}
      <section className="trainer-bottom-cta">
        <div className="section-container">
          <div className="cta-box-content">
            <h2>{cs.ctaTitle || "Ready to expand dementia education across Sarawak?"}</h2>
            <p>{cs.ctaSub || "Join our certified trainer community or explore upcoming events."}</p>
            <div className="cta-btn-row">
              <Link to="/learn-events/physical-education" className="primary-button">{cs.ctaLearnBtn || "Learn About DCS-TTT Certification ↗"}</Link>
              <Link to="/learn-events/events" className="btn-secondary">{cs.ctaEventsBtn || "View Community Events"}</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Modals */}
      {selectedFacilitatorModal && <FacilitatorProfileModal facilitator={selectedFacilitatorModal} activities={activities} onClose={() => setSelectedFacilitatorModal(null)} />}
      {trainerLightbox && <ImageLightboxModal isOpen={!!trainerLightbox} onClose={() => setTrainerLightbox(null)} image={trainerLightbox.image} title={trainerLightbox.title} subtitle={trainerLightbox.subtitle} caption={trainerLightbox.caption} />}
    </main>
  );
}

/* ================================================================
   UPCOMING CALENDAR — helpers
   ================================================================ */

// Parse "15 Oct 2026", "23 Jun 2026", "16 May 2026" → Date
function parseActivityDate(dateStr) {
  if (!dateStr || dateStr === "Past webinar") return new Date(NaN);
  const months = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11 };
  if (/^\d{4}-\d{2}-\d{2}T/.test(dateStr)) {
    const date = new Date(dateStr);
    if (Number.isNaN(date.getTime())) return new Date(NaN);
    const local = date.toLocaleDateString("sv-SE", { timeZone: "Asia/Kuala_Lumpur" });
    const [y, m, d] = local.split("-").map(Number);
    return new Date(y, m - 1, d);
  }
  const parts = dateStr.trim().split(" ");
  if (parts.length < 3) return new Date(NaN);
  const day = parseInt(parts[0], 10);
  const mon = months[parts[1]];
  const yr = parseInt(parts[2], 10);
  if (Number.isNaN(day) || mon === undefined || Number.isNaN(yr)) return new Date(NaN);
  return new Date(yr, mon, day);
}

// Map activity type → short CSS slug
function getTypeSlug(type) {
  const map = {
    "RCBC Webinar": "rcbc",
    "CT Webinar": "ct",
    "Planned Webinar": "planned",
    "DCS-Family": "dcs-family",
    "DCS-TTT": "dcs-ttt",
    "Expo": "expo",
    "Dialogue": "dialogue",
    "Forum": "forum",
    "Workshop": "workshop",
    "Public Talk": "talk",
    "Masterclass": "masterclass",
    "Other": "other",
  };
  return map[type] || "other";
}

const UC_LEGEND = [
  { label: "RCBC Webinar", slug: "rcbc" },
  { label: "CT Webinar", slug: "ct" },
  { label: "DCS Programme", slug: "dcs-family" },
  { label: "Expo / Event", slug: "expo" },
  { label: "Dialogue", slug: "dialogue" },
  { label: "Public Talk", slug: "talk" },
  { label: "Past", slug: "past" },
];

function UpcomingCalendar() {
  const activities = usePublicActivities();
  const { t, translateLabel } = useLanguage();
  const le = t.learnEvents;
  // ---- State ----
  const today = new Date();
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth()); // 0-indexed
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [expandedDetails,setExpandedDetails]=useState(false);
  const [typeFilter, setTypeFilter] = useState("All types");
  const [modeFilter, setModeFilter] = useState("All modes");
  const [cityFilter, setCityFilter] = useState("All cities");
  const [languageFilter, setLanguageFilter] = useState("All languages");
  const detailRef = useRef(null);

  // ---- Merge all dateable events ----
  const allCalendarEvents = useMemo(() => {
    const merged = activities;
    return merged.filter((a) => {
      if (!a.date || a.date === "Past webinar") return false;
      return !Number.isNaN(parseActivityDate(a.date));
    });
  }, [activities]);

  // ---- Apply filters ----
  const filteredEvents = useMemo(() => {
    return allCalendarEvents.filter((a) => {
      if (typeFilter !== "All types" && a.type !== typeFilter) return false;
      if (modeFilter !== "All modes" && a.mode !== modeFilter) return false;
      if (cityFilter !== "All cities") {
        const sel = cityFilter.toLowerCase();
        const matchesCity =
          (a.city && a.city.toLowerCase() === sel) ||
          (a.location && a.location.toLowerCase().includes(sel)) ||
          (a.venue && a.venue.toLowerCase().includes(sel)) ||
          (a.fullLocation && a.fullLocation.toLowerCase().includes(sel));
        if (!matchesCity) return false;
      }
      if (languageFilter !== "All languages" &&
        !a.language.toLowerCase().includes(languageFilter.toLowerCase())) return false;
      return true;
    });
  }, [allCalendarEvents, typeFilter, modeFilter, cityFilter, languageFilter]);

  // ---- Build a map: "YYYY-MM-DD" → [events] ----
  const eventsByDay = useMemo(() => {
    const map = {};
    filteredEvents.forEach((a) => {
      const d = parseActivityDate(a.date);
      if (Number.isNaN(d)) return;
      const key = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
      if (!map[key]) map[key] = [];
      map[key].push(a);
    });
    return map;
  }, [filteredEvents]);

  // ---- Calendar grid helpers ----
  const MONTH_NAMES = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const DAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const firstDay = new Date(viewYear, viewMonth, 1).getDay(); // 0=Sun
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

  const prevMonth = () => {
    if (viewMonth === 0) { setViewMonth(11); setViewYear(y => y - 1); }
    else setViewMonth(m => m - 1);
    setSelectedEvent(null);
  };
  const nextMonth = () => {
    if (viewMonth === 11) { setViewMonth(0); setViewYear(y => y + 1); }
    else setViewMonth(m => m + 1);
    setSelectedEvent(null);
  };
  const goToday = () => {
    setViewMonth(today.getMonth());
    setViewYear(today.getFullYear());
    setSelectedEvent(null);
  };

  const isToday = (day) =>
    day === today.getDate() && viewMonth === today.getMonth() && viewYear === today.getFullYear();

  const eventsForDay = (day) =>
    eventsByDay[`${viewYear}-${viewMonth}-${day}`] || [];

  // Close detail panel on Escape
  useEffect(() => {
    const handler = (e) => { if (e.key === "Escape") setSelectedEvent(null); };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, []);

  // Focus detail panel when event selected
  useEffect(() => {
    if (selectedEvent && detailRef.current) {
      detailRef.current.focus({ preventScroll: true });
    }
  }, [selectedEvent]);

  // ---- Unique filter options from all calendar events ----
  const calTypes = useMemo(() => {
    const s = new Set(allCalendarEvents.map((a) => a.type));
    return [...s].sort();
  }, [allCalendarEvents]);

  const calCities = useMemo(() => {
    const set = new Set(["Online", ...cities, "Sarikei", "Mukah", "Kapit", "Betong", "Sri Aman", "Limbang", "Serian"]);
    allCalendarEvents.forEach((a) => {
      if (a.city?.trim()) set.add(a.city.trim());
    });
    return [...set].sort();
  }, [allCalendarEvents]);

  const hasActiveFilters =
    typeFilter !== "All types" ||
    modeFilter !== "All modes" ||
    cityFilter !== "All cities" ||
    languageFilter !== "All languages";

  // ---- Build grid cells (leading blanks + day cells) ----
  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  return (
    <main className="module-main">
      {activities.loadError&&<p className="tp-note" role="alert">{activities.loadError}</p>}
      <section className="uc-page">
        <div className="section-container">

          {/* ---- Page header ---- */}
          <div className="uc-page-header">
            <div>
              <span className="eyebrow">{le?.pageInfo?.["upcoming-calendar"]?.eyebrow || "Upcoming Calendar"}</span>
              <h2 className="uc-page-title">{le?.calendarTitle || "All Education & Events"}</h2>
              <p className="uc-page-sub">
                {le?.calendarSub || "Online education, physical programmes and community events — all in one view. Click any event to see details."}
              </p>
            </div>
          </div>

          {/* ---- Filters ---- */}
          <div className="uc-filters">
            <div className="uc-filter-group">
              <label htmlFor="uc-type" className="uc-filter-label">{le?.type || "Type"}</label>
              <select
                id="uc-type"
                className="uc-filter-select"
                value={typeFilter}
                onChange={(e) => { setTypeFilter(e.target.value); setSelectedEvent(null); }}
              >
                <option value="All types">{le?.allTypes || "All types"}</option>
                {calTypes.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>

            <div className="uc-filter-group">
              <label htmlFor="uc-mode" className="uc-filter-label">{le?.mode || "Mode"}</label>
              <select
                id="uc-mode"
                className="uc-filter-select"
                value={modeFilter}
                onChange={(e) => { setModeFilter(e.target.value); setSelectedEvent(null); }}
              >
                <option value="All modes">{le?.allModes || "All modes"}</option>
                {modes.map((m) => <option key={m} value={m}>{m}</option>)}
              </select>
            </div>

            <div className="uc-filter-group">
              <label htmlFor="uc-city" className="uc-filter-label">{le?.city || "City"}</label>
              <select
                id="uc-city"
                className="uc-filter-select"
                value={cityFilter}
                onChange={(e) => { setCityFilter(e.target.value); setSelectedEvent(null); }}
              >
                <option value="All cities">{le?.allCities || "All cities"}</option>
                {calCities.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            <div className="uc-filter-group">
              <label htmlFor="uc-lang" className="uc-filter-label">{le?.language || "Language"}</label>
              <select
                id="uc-lang"
                className="uc-filter-select"
                value={languageFilter}
                onChange={(e) => { setLanguageFilter(e.target.value); setSelectedEvent(null); }}
              >
                <option value="All languages">{le?.allLanguages || "All languages"}</option>
                {languages.map((l) => <option key={l} value={l}>{l}</option>)}
              </select>
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                className="uc-clear-btn"
                onClick={() => {
                  setTypeFilter("All types");
                  setModeFilter("All modes");
                  setCityFilter("All cities");
                  setLanguageFilter("All languages");
                }}
              >
                {le?.clearFilters || "Clear filters"}
              </button>
            )}

            <span className="uc-event-count">{filteredEvents.length} {filteredEvents.length === 1 ? (le?.item || "event") : (le?.items || "events")}</span>
          </div>

          {/* ---- Calendar + Detail panel ---- */}
          <div className={`uc-layout ${selectedEvent ? "uc-layout-split" : ""}`}>

            {/* ---- Calendar panel ---- */}
            <div className="uc-calendar-panel">
              {/* Month navigation */}
              <div className="uc-month-nav">
                <button type="button" className="uc-nav-btn" onClick={prevMonth} aria-label={le?.previousMonth || "Previous month"}>‹</button>
                <div className="uc-month-label">
                  <h3>{(le?.months || MONTH_NAMES)[viewMonth]} {viewYear}</h3>
                </div>
                <button type="button" className="uc-nav-btn" onClick={nextMonth} aria-label={le?.nextMonth || "Next month"}>›</button>
                <button type="button" className="uc-today-btn" onClick={goToday}>{le?.today || "Today"}</button>
              </div>

              {/* Day-of-week header */}
              <div className="uc-grid-header">
                {(le?.days || DAY_LABELS).map((d) => (
                  <div key={d} className="uc-day-label">{d}</div>
                ))}
              </div>

              {/* Calendar grid */}
              <div className="uc-grid">
                {cells.map((day, idx) => {
                  if (day === null) {
                    return <div key={`blank-${idx}`} className="uc-cell uc-cell-blank" />;
                  }
                  const dayEvents = eventsForDay(day);
                  const todayClass = isToday(day) ? "uc-cell-today" : "";
                  const hasEvents = dayEvents.length > 0;
                  const isSelectedDay = selectedEvent && dayEvents.some((ev) => ev.id === selectedEvent.id);
                  const visibleEvents = dayEvents.slice(0, 5);
                  const overflow = dayEvents.length - visibleEvents.length;
                  return (
                    <div
                      key={`day-${day}`}
                      className={`uc-cell ${todayClass} ${hasEvents ? "uc-cell-has-events" : ""} ${isSelectedDay ? "uc-cell-selected" : ""}`}
                      onClick={hasEvents ? () => {
                        if (dayEvents.length > 1 && selectedEvent) {
                          const currIdx = dayEvents.findIndex((ev) => ev.id === selectedEvent.id);
                          if (currIdx >= 0) {
                            setSelectedEvent(dayEvents[(currIdx + 1) % dayEvents.length]);
                            return;
                          }
                        }
                        setSelectedEvent(dayEvents[0]);
                      } : undefined}
                      role={hasEvents ? "button" : undefined}
                      tabIndex={hasEvents ? 0 : undefined}
                      onKeyDown={hasEvents ? (e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setSelectedEvent(dayEvents[0]);
                        }
                      } : undefined}
                      aria-label={hasEvents ? `${day} ${(le?.months || MONTH_NAMES)[viewMonth]} ${viewYear}, ${dayEvents.length} ${dayEvents.length === 1 ? "event" : "events"}` : undefined}
                    >
                      <span className="uc-cell-num">{day}</span>
                      {hasEvents && (
                        <div className="uc-cell-events-info">
                          <div className="uc-dots-row">
                            {visibleEvents.map((ev) => (
                              <button
                                key={ev.id}
                                type="button"
                                className={`uc-dot uc-dot-${getTypeSlug(ev.type)} ${ev.status === "completed" ? "uc-dot-past" : ""} ${selectedEvent?.id === ev.id ? "uc-dot-active" : ""}`}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedEvent(ev);
                                }}
                                aria-label={`${ev.title} on ${ev.date}`}
                                aria-pressed={selectedEvent?.id === ev.id}
                                data-tooltip={ev.title}
                              />
                            ))}
                            {overflow > 0 && (
                              <span className="uc-dot-overflow">+{overflow}</span>
                            )}
                          </div>
                          <div className="uc-cell-label-wrap">
                            <span className="uc-cell-event-title" title={dayEvents[0].title}>
                              {dayEvents[0].title}
                            </span>
                            {dayEvents.length > 1 && (
                              <span className="uc-cell-extra-badge">+{dayEvents.length - 1}<Trans id="more"> more</Trans></span>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Legend */}
              <div className="uc-legend">
                {UC_LEGEND.map(({ label, slug }) => (
                  <div key={slug} className="uc-legend-item">
                    <span className={`uc-legend-dot uc-dot-${slug}`} aria-hidden="true" />
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* ---- Detail panel ---- */}
            {selectedEvent ? (
              <div
                className="uc-detail-panel"
                ref={detailRef}
                tabIndex={-1}
                role="region"
                aria-label={translateLabel("Event details", "eventDetails")}
              >
                <button
                  type="button"
                  className="uc-detail-close"
                  onClick={() => setSelectedEvent(null)}
                  aria-label={translateLabel("Close event details", "eventDetailsClose")}
                >
                  ×
                </button>

                {/* Poster */}
                {selectedEvent.poster && (
                  <div className="uc-detail-poster">
                    <img src={selectedEvent.poster} alt={`${selectedEvent.title} poster`} />
                  </div>
                )}

                {/* Header */}
                <div className="uc-detail-head">
                  <div className="uc-detail-tags">
                    <span className={`uc-detail-type-badge uc-dot-${getTypeSlug(selectedEvent.type)}`}>
                      {selectedEvent.type}
                    </span>
                    <StatusBadge status={selectedEvent.status} />
                  </div>
                  <h3 className="uc-detail-title"><Link to={eventPath(selectedEvent.id)}>{selectedEvent.title}</Link></h3>
                </div>

                {/* Meta list */}
                <dl className="uc-detail-meta">
                  {(selectedEvent.suitableFor || selectedEvent.audience) && (
                    <div className="uc-meta-row">
                      <dt>{le?.activityModal?.suitableFor || "Suitable for"}</dt>
                      <dd>{selectedEvent.suitableFor || selectedEvent.audience}</dd>
                    </div>
                  )}
                  <div className="uc-meta-row">
                    <dt>{le?.activityModal?.dateTime || "Date & time"}</dt>
                    <dd>
                      {selectedEvent.date}
                      {selectedEvent.time && <><br /><span className="uc-meta-time">{selectedEvent.time}</span></>}
                    </dd>
                  </div>
                  {selectedEvent.capacity && (
                    <div className="uc-meta-row">
                      <dt>{le.capacityLabel}</dt>
                      <dd>{selectedEvent.capacity} {le.seatsLabel}</dd>
                    </div>
                  )}
                  {(selectedEvent.registrationDeadlineFormatted || selectedEvent.registrationDeadline) && (
                    <div className="uc-meta-row">
                      <dt>{le.deadlineLabel}</dt>
                      <dd>
                        {selectedEvent.registrationDeadlineFormatted || selectedEvent.registrationDeadline}
                        {isEventClosed(selectedEvent) && (
                          <span style={{ color: "#dc2626", fontWeight: 700, marginLeft: "0.4rem" }}><Trans id="closedParen">
                            (Closed)
                          </Trans></span>
                        )}
                      </dd>
                    </div>
                  )}
                  <div className="uc-meta-row">
                    <dt>{le?.activityModal?.mode || "Mode"}</dt>
                    <dd><ModeIcon mode={selectedEvent.mode} /></dd>
                  </div>
                  {selectedEvent.location && (
                    <div className="uc-meta-row">
                      <dt>{le?.activityModal?.location || "Location"}</dt>
                      <dd>{selectedEvent.location}</dd>
                    </div>
                  )}
                  <div className="uc-meta-row">
                    <dt>{le?.activityModal?.language || "Language"}</dt>
                    <dd>{selectedEvent.language}</dd>
                  </div>
                  {selectedEvent.speaker && (
                    <div className="uc-meta-row">
                      <dt>{le?.activityModal?.speakerTrainer || "Speaker / Trainer"}</dt>
                      <dd>
                        {selectedEvent.speaker}
                        {selectedEvent.trainerId && (
                          <>
                            {" — "}
                            <Link to="/learn-events/certified-trainers" className="uc-trainer-link">
                              {le?.activityModal?.viewTrainerProfile || "View trainer profile"}
                            </Link>
                          </>
                        )}
                      </dd>
                    </div>
                  )}
                </dl>

                {/* Description */}
                {selectedEvent.description && (
                  <div className="uc-detail-desc">
                    <h4>{le?.activityModal?.whatYouWillLearn || "What you will learn"}</h4>
                    <p>{selectedEvent.description}</p>
                  </div>
                )}

                {/* Action */}
                <div className="uc-detail-action">
                  <button type="button" className="uc-register-btn" onClick={()=>setExpandedDetails(true)}>{le.openFullDetails} →</button>
                  {expandedDetails&&<ActivityModal activity={selectedEvent} onClose={()=>setExpandedDetails(false)}/>}
                  <EventPriceLabel event={selectedEvent} />
                  {selectedEvent.registration_settings&&<EventRegistration key={selectedEvent.id} activityId={selectedEvent.id}/>}
                  {!selectedEvent.registration_settings&&(selectedEvent.status === "cancelled" ? (
                    <span className="uc-action-past">{le?.upcomingCalendarSection?.cancelled || "This activity has been cancelled."}</span>
                  ) : selectedEvent.status === "completed" ? (
                    <span className="uc-action-past">{le?.upcomingCalendarSection?.completed || "This session has been completed."}</span>
                  ) : isEventClosed(selectedEvent) ? (
                    <button type="button" className="uc-register-btn uc-register-btn-disabled" disabled style={{ background: "#fef3c7", color: "#92400e", border: "1px solid #fde68a", cursor: "not-allowed" }}><Trans id="registrationClosed">
                      Registration Closed
                    </Trans></button>
                  ) : selectedEvent.registrationLink != null ? (
                    <a
                      href={selectedEvent.registrationLink || "#"}
                      target="_blank"
                      rel="noreferrer"
                      className="uc-register-btn"
                    >
                      {le?.activityModal?.registerNow || "Register Now"}
                      <small>{le?.upcomingCalendarSection?.registerExternal || le?.activityModal?.externalTabNote || "Opens external registration form"}</small>
                    </a>
                  ) : (
                    <button type="button" className="uc-register-btn uc-register-btn-disabled" disabled>
                      {le?.upcomingCalendarSection?.registerLinkSoon || le?.activityModal?.registrationLinkPending || "Registration link coming soon"}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              /* Empty state hint */
              <div className="uc-detail-empty" aria-hidden="true">
                <div className="uc-detail-empty-inner">
                  <span className="uc-empty-icon">📅</span>
                  <p>{le?.calendarHint || "Click any event on the calendar to see its details here."}</p>
                </div>
              </div>
            )}
          </div>

        </div>
      </section>
    </main>
  );
}

/* ================================================================
   MAIN COMPONENT
   ================================================================ */
function LearnEvents({ module }) {
  const location = useLocation();
  const { t, translateLabel } = useLanguage();
  const le = t.learnEvents;
  const page = le?.pageInfo?.[module] || pageInfo[module] || pageInfo["online-education"];
  const rawPage = pageInfo[module] || pageInfo["online-education"];
  const heroImage = imageMap[rawPage.image] || webinarImage;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [location.pathname]);

  return (
    <main key={module} className="module-page">
      {/* ---- Hero ---- */}
      <section className="module-hero">
        <div className="section-container module-hero-grid">
          <div className="module-intro">
            <span className="section-label section-label-light">
              {page.eyebrow}
            </span>
            <h1>{page.title}</h1>
            <p>{page.intro}</p>
          </div>
          <img src={heroImage} alt={page.imageAlt || rawPage.imageAlt} />
        </div>
      </section>

      {/* ---- Section content ---- */}
      {module === "online-education" && <OnlineEducation />}
      {module === "physical-education" && <PhysicalEducation />}
      {module === "events" && <EventsSection />}
      {module === "certified-trainers" && <CertifiedTrainers />}
      {module === "upcoming-calendar" && <UpcomingCalendar />}

      {/* ---- Module navigation ---- */}
      <section className="module-nav">
        <div className="section-container">
          <p>{le?.exploreText || "Explore education & events"}</p>
          <div className="module-nav-links">
            {sectionOrder.map((key) => (
              <Link
                key={key}
                to={`/learn-events/${pathFor(key)}`}
                className={
                  key === module
                    ? "module-nav-link active"
                    : "module-nav-link"
                }
              >
                {le?.pageInfo?.[key]?.eyebrow || pageInfo[key].eyebrow}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default LearnEvents;
