// Small line icons for the portal sidebar menu.
const PATHS = {
  overview: <><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></>,
  approvals: <><circle cx="12" cy="12" r="9" /><path d="m8 12 3 3 5-6" /></>,
  events: <><rect x="3.5" y="5" width="17" height="15.5" rx="2" /><path d="M3.5 10h17M8 3v4M16 3v4" /></>,
  participants: <><circle cx="9" cy="8" r="3" /><path d="M3.5 19c.7-3.4 2.9-5.5 5.5-5.5s4.8 2.1 5.5 5.5" /><circle cx="17" cy="9" r="2.3" /><path d="M15.8 13.7c2.3.2 3.9 2 4.7 5.3" /></>,
  completed: <><rect x="5" y="4" width="14" height="17" rx="2" /><path d="M9 4V3h6v1" /><path d="m9 13 2 2 4-4" /></>,
  hours: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  content: <><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z" /><path d="M14 3v5h5M9 13h6M9 17h6" /></>,
  users: <><circle cx="8" cy="15" r="4" /><path d="m11 12 8-8M16 7l2 2M14 9l2 2" /></>,
  profile: <><circle cx="12" cy="8" r="3.5" /><path d="M5 20c.8-3.8 3.6-6 7-6s6.2 2.2 7 6" /></>,
  workshops: <><rect x="4" y="3.5" width="16" height="10" rx="1.5" /><path d="M8 21l2-7.5M16 21l-2-7.5M8 7.5h8M8 10h5" /></>,
  language: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z" /></>,
  directory: <><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" /><circle cx="12" cy="10" r="2.4" /></>,
  certificate: <><rect x="3.5" y="4" width="17" height="12" rx="1.5" /><path d="M7.5 8h9M7.5 11h5" /><circle cx="16" cy="16.5" r="2.5" /><path d="m14.8 18.6-.8 3 2-1 2 1-.8-3" /></>,
  reports: <><path d="M4 20h16" /><rect x="6" y="11" width="3" height="6" rx="0.8" /><rect x="10.5" y="7" width="3" height="10" rx="0.8" /><rect x="15" y="4" width="3" height="13" rx="0.8" /></>,
  volunteers: <><path d="M12 20s-7-4.3-7-9.6A3.9 3.9 0 0 1 12 8a3.9 3.9 0 0 1 7 2.4C19 15.7 12 20 12 20Z" /></>,
  mail: <><rect x="3" y="5.5" width="18" height="13" rx="2" /><path d="m4 7 8 6 8-6" /></>,
  external: <><path d="M14 4h6v6M20 4l-9 9" /><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" /></>,
  sidebar: <><rect x="3.5" y="4" width="17" height="16" rx="2" /><path d="M9.5 4v16M14 10l-2 2 2 2" /></>,
  signout: <><path d="M10 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4" /><path d="M15 16l4-4-4-4M19 12H9" /></>,
};

export default function PortalIcon({ name }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {PATHS[name]}
    </svg>
  );
}