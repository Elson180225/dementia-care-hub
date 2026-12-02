import FormFeedback from "../components/FormFeedback";
import AccountForm from "../trainer-portal/AccountForm";
import PortalShell from "../trainer-portal/PortalShell";
import { Outlet } from "react-router-dom";
import { useTrainer } from "../trainer-portal/TrainerContext";
import { buildQueue } from "../trainer-portal/selectors";
import "../trainer-portal/TrainerPortal.css";

export default function AdminLayout() {
  const { state, dispatch, loading, error } = useTrainer();
  if (loading) return <p role="status">Loading account...</p>;

  if (!state.adminSession) {
    return <main className="tp-page"><div className="tp-container"><AccountForm role="admin" /></div></main>;
  }

  const waiting = buildQueue(state).length;

  // Four plain groups (fewer headings than RCBC Draft 02's eight, same pages).
  const groups = [
    { label: "Start here", links: [
      { to: "/admin", label: "Overview", end: true, icon: "overview" },
      { to: "/admin/review", label: "Approvals", icon: "approvals", count: waiting },
    ] },
    { label: "Website content", links: [
      { to: "/admin/records", label: "Content & Resources", icon: "content" },
      { to: "/admin/translations", label: "Language & Translations", icon: "language" },
      { to: "/admin/directory", label: "Directory Management", icon: "directory" },
    ] },
    { label: "Education & training", links: [
      { to: "/admin/learn-events", label: "Education & Events", icon: "events" },
      { to: "/admin/participants", label: "Registrations & Participants", icon: "participants" },
      { to: "/admin/conducted", label: "Completed Activities", icon: "completed" },
      { to: "/admin/dcs-registry", label: "DCS Training & Certification Registry", icon: "certificate" },
      { to: "/admin/trainers", label: "Trainer Management", icon: "profile" },
      { to: "/admin/contribution", label: "Trainer Hours & Reports", icon: "reports" },
    ] },
    { label: "People & settings", links: [
      { to: "/admin/volunteers", label: "Volunteer Resource Pool", icon: "volunteers" },
      { to: "/admin/enquiries-subscribers", label: "Enquiries & Subscribers", icon: "mail" },
      { to: "/admin/users", label: "Users & Access", icon: "users" },
    ] },
  ];

  return (
    <PortalShell
      variant="clean"
      siteHref="/"
      eyebrow="RCBC Admin"
      title="Dementia Care Connect"
      userName={state.adminSession.name}
      userEmail={state.adminSession.email}
      userPhoto={state.adminSession.avatar_url || ""}
      profileHref="/admin/profile"
      onSignOut={() => dispatch({ type: "ADMIN_SIGN_OUT" })}
      groups={groups}
    >
      <FormFeedback>{error}</FormFeedback>
      <Outlet />
    </PortalShell>
  );
}