import { Link } from 'react-router-dom';
import Navbar from './Navbar';
import './MainLayout.css';

export default function MainLayout({ selectedRoom, onSelectRoom, title, breadcrumb, children }) {
  const displayTitle = title || selectedRoom;
  const displayBreadcrumb =
    breadcrumb || (selectedRoom === 'Overzicht' ? 'Overzicht' : `Overzicht / ${selectedRoom}`);

  return (
    <div className="app-shell">
      <Navbar selectedRoom={selectedRoom} onSelectRoom={onSelectRoom} />

      <div className="app-main">
        <header className="app-header">
          <div>
            <p className="app-header__breadcrumb">{displayBreadcrumb}</p>
            <h1 className="app-header__title">{displayTitle}</h1>
          </div>

          <Link to="/profile" className="profile-btn" aria-label="Profiel en API-instellingen">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
            </svg>
          </Link>
        </header>

        <main>{children}</main>
      </div>
    </div>
  );
}
