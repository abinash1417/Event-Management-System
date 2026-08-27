import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logoutUser } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logoutUser();
    navigate('/login');
  };

  const linkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors ${
      isActive ? 'text-primary' : 'text-ink-soft hover:text-ink'
    }`;

  const mobileLinkClass = ({ isActive }) =>
    `block px-4 py-3 text-base font-medium rounded-lg transition-colors ${
      isActive ? 'text-primary bg-primary-soft' : 'text-ink-soft hover:bg-canvas'
    }`;

  return (
    <nav className="bg-surface border-b border-border relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        <Link to="/dashboard" className="font-display text-lg font-bold text-ink tracking-tight flex items-center gap-2">
          <span className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center text-white text-sm">E</span>
          EventHub
        </Link>

        <div className="hidden sm:flex items-center gap-7">
          <NavLink to="/dashboard" className={linkClass}>My Events</NavLink>
          <NavLink to="/public-events" className={linkClass}>Explore</NavLink>
        </div>

        <div className="hidden sm:flex items-center gap-3">
          <span className="text-sm text-ink-faint">{user?.name}</span>
          <Link to="/events/new" className="btn-primary">+ New Event</Link>
          <button
            onClick={handleLogout}
            className="text-sm font-medium text-ink-soft hover:text-ink px-2 cursor-pointer"
          >
            Logout
          </button>
        </div>

        <button
          onClick={() => setMenuOpen((prev) => !prev)}
          className="sm:hidden text-ink p-2 -mr-2 cursor-pointer"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round" />
            </svg>
          )}
        </button>
      </div>

      {menuOpen && (
        <div className="sm:hidden border-t border-border px-2 pb-4 pt-2">
          <NavLink to="/dashboard" className={mobileLinkClass} onClick={() => setMenuOpen(false)}>
            My Events
          </NavLink>
          <NavLink to="/public-events" className={mobileLinkClass} onClick={() => setMenuOpen(false)}>
            Explore
          </NavLink>
          <NavLink to="/events/new" className={mobileLinkClass} onClick={() => setMenuOpen(false)}>
            Create Event
          </NavLink>
          <div className="border-t border-border mt-2 pt-3 px-4 flex items-center justify-between">
            <span className="text-sm text-ink-faint">{user?.name}</span>
            <button onClick={handleLogout} className="text-sm font-medium text-ink-soft hover:text-ink cursor-pointer">
              Logout
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;