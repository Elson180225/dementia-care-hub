import { Link } from "react-router-dom";
import { useLanguage } from "../../i18n/LanguageContext";
import "./TrainerPortalCallout.css";

// A small pointer to the Trainer Portal, shown only where certified trainers
// look (Certified Trainers and the DCS-TTT programme). Sign-up is by RCBC
// invitation, so this is deliberately not in the main navigation.
export default function TrainerPortalCallout({ className = "" }) {
  const { t } = useLanguage();
  const copy = t.trainerPortalCallout || {};

  return (
    <aside className={`trainer-portal-callout ${className}`.trim()} aria-label={copy.title || "Trainer Portal"}>
      <span className="trainer-portal-callout-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="8" r="3.5" />
          <path d="M5 20c.8-3.8 3.6-6 7-6s6.2 2.2 7 6" />
        </svg>
      </span>
      <div className="trainer-portal-callout-body">
        <strong>{copy.title || "Completed DCS-TTT?"}</strong>
        <p>{copy.text || "Certified trainers can sign in to the Trainer Portal, or apply for access with the invitation code from RCBC."}</p>
      </div>
      <div className="trainer-portal-callout-actions">
        <Link to="/trainer-portal">{copy.signIn || "Sign in"}</Link>
        <Link to="/trainer-portal/application">{copy.apply || "Apply for access"} <span aria-hidden="true">→</span></Link>
      </div>
    </aside>
  );
}
