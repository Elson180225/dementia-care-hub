import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import PortalIcon from "./PortalIcon";

// Each portal remembers its own collapsed/expanded sidebar.
const DEFAULT_COLLAPSE_KEY = "dch_admin_sidebar_collapsed";

function initials(name = "") {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join("").toUpperCase() || "?";
}

// Shared sidebar layout for the Admin Dashboard and Trainer Portal.
// variant="clean" (Admin and Trainer portals) gives a minimal sidebar: no section headings,
// a collapse button, a link to the public site and the profile at the bottom.
export default function PortalShell({ eyebrow, title, userName, onSignOut, groups, children, variant, siteHref, storageKey = DEFAULT_COLLAPSE_KEY }) {
  const clean = variant === "clean";
  const [collapsed, setCollapsed] = useState(() => {
    if (!clean) return false;
    try { return localStorage.getItem(storageKey) === "1"; } catch { return false; }
  });

  useEffect(() => {
    if (!clean) return;
    try { localStorage.setItem(storageKey, collapsed ? "1" : "0"); } catch { /* private mode */ }
  }, [clean, collapsed, storageKey]);

  const shellClass = ["tp-page", "tp-shell", clean && "tp-shell--clean", collapsed && "is-collapsed"].filter(Boolean).join(" ");

  return (
    <div className={shellClass}>
      <aside className="tp-sidebar">
        <div className="tp-sidebar-brand">
          <span className="tp-sidebar-eyebrow">{eyebrow}</span>
          {clean ? (
            <div className="tp-sidebar-brand-row">
              <a className="tp-sidebar-site" href={siteHref || "/"} target="_blank" rel="noopener noreferrer" title="Open the public website in a new tab">
                <strong>{title}</strong>
                <PortalIcon name="external" />
                <span className="tp-sr"> (opens the public website in a new tab)</span>
              </a>
              <button
                type="button"
                className="tp-sidebar-collapse"
                onClick={() => setCollapsed((value) => !value)}
                aria-expanded={!collapsed}
                aria-label={collapsed ? "Expand menu" : "Collapse menu"}
                title={collapsed ? "Expand menu" : "Collapse menu"}
              >
                <PortalIcon name="sidebar" />
              </button>
            </div>
          ) : (
            <strong>{title}</strong>
          )}
        </div>

        <nav className="tp-sidebar-nav" aria-label={eyebrow}>
          {groups.map((group) => (
            <div className="tp-sidebar-group" key={group.label || group.links[0].to}>
              {group.label && <span className={clean ? "tp-sr" : "tp-sidebar-label"}>{group.label}</span>}
              {group.links.map((link) => (
                <NavLink key={link.to} to={link.to} end={link.end} title={clean ? link.label : undefined}>
                  <PortalIcon name={link.icon} />
                  <span className="tp-sidebar-text">{link.label}</span>
                  {link.count > 0 && (
                    <span className="tp-menu-count">
                      {link.count}<span className="tp-sr"> waiting</span>
                    </span>
                  )}
                </NavLink>
              ))}
            </div>
          ))}
        </nav>

        {clean ? (
          <div className="tp-sidebar-user tp-sidebar-profile">
            <span className="tp-sidebar-avatar" aria-hidden="true">{initials(userName)}</span>
            <span className="tp-sidebar-profile-text">
              <span className="tp-sr">Signed in as </span>
              <strong>{userName}</strong>
            </span>
            <button type="button" className="tp-sidebar-signout" onClick={onSignOut} title="Sign out">
              <PortalIcon name="signout" /><span className="tp-sidebar-signout-text">Sign out</span>
            </button>
          </div>
        ) : (
          <div className="tp-sidebar-user">
            <span>Signed in as</span>
            <strong>{userName}</strong>
            <button type="button" className="tp-sidebar-signout" onClick={onSignOut}>
              <PortalIcon name="signout" /> Sign out
            </button>
          </div>
        )}
      </aside>

      <main className="tp-main">{children}</main>
    </div>
  );
}
