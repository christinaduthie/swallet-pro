import React, { useState, useRef, useEffect } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";

const primaryNav = [
  { label: "Home", to: "/dashboard" },
  { label: "Accounts", to: "/accounts" },
  { label: "Groups", to: "/groups" },
  { label: "People", to: "/people" },
];

function initialsFrom(name = "") {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function AppLayout() {
  const { user, logout } = useAuth0();
  const [showSettingsMenu, setShowSettingsMenu] = useState(false);
  const [showNotificationsMenu, setShowNotificationsMenu] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const profileRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfileMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    logout({ logoutParams: { returnTo: window.location.origin } });
  };

  return (
    <div className="app-shell-new">
      <nav className="glass-navbar">
        <Link to="/dashboard" className="navbar-brand">
          <strong>Swallet</strong>
        </Link>

        <div className="navbar-links">
          {primaryNav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `navbar-link ${isActive ? "is-active" : ""}`}
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        <div className="navbar-actions">
          <Link to="/wallet" className="navbar-icon" title="Wallet">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
              <line x1="1" y1="10" x2="23" y2="10"/>
            </svg>
          </Link>

          <div className="navbar-dropdown" onMouseEnter={() => setShowSettingsMenu(true)} onMouseLeave={() => setShowSettingsMenu(false)}>
            <Link to="/settings" className="navbar-icon" title="Settings">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="3"/>
                <path d="M12 1v6m0 6v6M5.64 5.64l4.24 4.24m4.24 4.24l4.24 4.24M1 12h6m6 0h6M5.64 18.36l4.24-4.24m4.24-4.24l4.24-4.24"/>
              </svg>
            </Link>
            {showSettingsMenu && (
              <div className="dropdown-menu">
                <Link to="/settings" className="dropdown-item">Settings</Link>
              </div>
            )}
          </div>

          <div className="navbar-dropdown" onMouseEnter={() => setShowNotificationsMenu(true)} onMouseLeave={() => setShowNotificationsMenu(false)}>
            <Link to="/notifications" className="navbar-icon" title="Notifications">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0"/>
              </svg>
            </Link>
            {showNotificationsMenu && (
              <div className="dropdown-menu">
                <div className="dropdown-item">No new notifications</div>
              </div>
            )}
          </div>

          <Link to="/faq" className="navbar-icon" title="FAQ">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/>
              <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3m.08 4h.01"/>
            </svg>
          </Link>

          <div 
            ref={profileRef}
            className="navbar-dropdown"
          >
            <button 
              className="navbar-profile" 
              title="Profile"
              onClick={() => setShowProfileMenu(!showProfileMenu)}
            >
              {user?.picture ? (
                <img src={user.picture} alt={user.name} />
              ) : (
                <div className="navbar-avatar">{initialsFrom(user?.name || "SP")}</div>
              )}
            </button>
            {showProfileMenu && (
              <div className="dropdown-menu">
                <Link to="/profile" className="dropdown-item">My Profile</Link>
                <Link to="/settings" className="dropdown-item">Account Settings</Link>
                <button className="dropdown-item dropdown-item--logout" onClick={handleLogout}>Sign Out</button>
              </div>
            )}
          </div>
        </div>
      </nav>

      <main className="app-content-new">
        <Outlet />
      </main>
    </div>
  );
}
