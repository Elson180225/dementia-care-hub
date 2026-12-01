import { Link } from "react-router-dom";
import { useTrainer } from "../../trainer-portal/TrainerContext";
import {
  buildQueue,
  yearSummary,
} from "../../trainer-portal/selectors";

// Where each "due for a check" count is managed.
const MAINTENANCE_LINKS = {
  Directory: "/admin/directory",
  "Learning resources": "/admin/records?kind=learning_resources",
  "Content and FAQs": "/admin/records?kind=content_pages",
  Enquiries: "/admin/enquiries-subscribers?kind=enquiries",
};

export default function Overview() {
  const { state } = useTrainer();

  const activities = Array.isArray(state.activities)
    ? state.activities
    : [];

  const contributions = Array.isArray(state.contributions)
    ? state.contributions
    : [];

  const maintenance = Array.isArray(state.maintenance)
    ? state.maintenance
    : [];

  const queue = buildQueue({
    ...state,
    activities,
    accessRequests: Array.isArray(state.accessRequests)
      ? state.accessRequests
      : [],
    profiles: Array.isArray(state.profiles)
      ? state.profiles
      : [state.profile].filter(Boolean),
  });

  // Approved activities waiting to be published
  const toPublish = activities.filter(
    (a) =>
      a.status === "approved" &&
      !a.cancelledAt &&
      !a.cancelled_at
  ).length;

  // Count maintenance items that need attention.
  // The backend returns maintenance counts rather than state.records.
  const dueRecords = maintenance
    .filter((item) => item.kind !== "Enquiries")
    .reduce(
      (total, item) => total + Number(item.count || 0),
      0
    );

  const nothing =
    queue.length === 0 &&
    toPublish === 0 &&
    dueRecords === 0;

  const year = new Date().getFullYear();
  const summary = yearSummary(activities, year);

  const approved = activities.filter(
    (a) => a.status === "approved"
  ).length;

  // Group review queue items by type
  const byKind = queue.reduce((acc, item) => {
    acc[item.kind] = (acc[item.kind] ?? 0) + 1;
    return acc;
  }, {});

  // Calculate contribution hours for the current year
  const contributionHours = contributions
    .filter((c) => Number(c.year) === year)
    .reduce(
      (sum, c) => sum + Number(c.hours),
      0
    );

  return (
    <>
      <h1>Overview</h1>
      <p className="admin-page-subtitle">RCBC Alzheimer's Care Project · Dementia Care Connect</p>

      {/* Common jobs, one click away */}
      <nav className="tp-actions admin-quick-actions" aria-label="Quick actions">
        <Link className="tp-btn" to="/admin/review">
          Review approvals{queue.length > 0 ? ` (${queue.length})` : ""}
        </Link>
        <Link className="tp-btn tp-btn-ghost" to="/admin/learn-events">Add or edit an event</Link>
        <Link className="tp-btn tp-btn-ghost" to="/admin/enquiries-subscribers?kind=enquiries">Read enquiries</Link>
        <Link className="tp-btn tp-btn-ghost" to="/admin/contribution">Trainer hours &amp; reports</Link>
      </nav>

      {/* Needs your action */}
      <section className="tp-card" aria-labelledby="needs-action">
        <h2 id="needs-action">Needs your action</h2>

        {nothing ? (
          <p>Nothing needs action right now.</p>
        ) : (
          <ul className="tp-list">
            {Object.entries(byKind).map(([kind, count]) => (
              <li key={kind}>
                <Link to="/admin/review">
                  <strong>{count}</strong> {kind.toLowerCase()}
                  {count === 1 ? "" : "s"} to review
                </Link>
              </li>
            ))}

            {toPublish > 0 && (
              <li>
                <Link to="/admin/learn-events">
                  <strong>{toPublish}</strong> approved{" "}
                  {toPublish === 1 ? "activity" : "activities"} ready to publish in Education &amp; Events
                </Link>
              </li>
            )}

            {dueRecords > 0 && (
              <li>
                <a href="#due-checks">
                  <strong>{dueRecords}</strong> website{" "}
                  {dueRecords === 1 ? "item" : "items"} due for a check
                </a>
              </li>
            )}
          </ul>
        )}
      </section>

      {/* Maintenance and follow-up: each line opens the right list */}
      <section className="tp-card" id="due-checks" aria-labelledby="due-checks-heading">
        <h2 id="due-checks-heading">Items due for a check</h2>

        {maintenance.some((m) => Number(m.count) > 0) ? (
          <ul className="tp-list">
            {maintenance.map((m) => (
              <li key={m.kind}>
                {Number(m.count) > 0 ? (
                  <Link to={MAINTENANCE_LINKS[m.kind] || "/admin/records"}>
                    {m.kind}: <strong>{m.count}</strong>
                  </Link>
                ) : (
                  <>{m.kind}: {m.count}</>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <p>Everything is up to date.</p>
        )}
      </section>

      {/* Yearly summary */}
      <h2>This year ({year})</h2>

      <div className="tp-stats">
        <div className="tp-stat">
          <span>Approved activities</span>
          <strong>{approved}</strong>
        </div>

        <div className="tp-stat">
          <span>Completed and checked</span>
          <strong>{summary.conducted}</strong>
        </div>

        <div className="tp-stat">
          <span>Trainer hours</span>
          <strong>{contributionHours}</strong>
        </div>

        <div className="tp-stat">
          <span>Participants reached</span>
          <strong>{summary.participants}</strong>
        </div>
      </div>
    </>
  );
}