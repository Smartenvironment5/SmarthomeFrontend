import { useNavigate } from 'react-router-dom';

const ROOMS = [
  { id: 'Overzicht', label: 'Overzicht' },
  { id: 'Woonkamer', label: 'Woonkamer' },
  { id: 'Keuken', label: 'Keuken' },
  { id: 'Slaapkamer', label: 'Slaapkamer' },
  { id: 'Badkamer', label: 'Badkamer' },
];

function RoomIcon({ id }) {
  switch (id) {
    case 'Overzicht':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" />
        </svg>
      );
    case 'Woonkamer':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M4 11V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3" />
          <path d="M2 11h20v5a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-5z" />
          <path d="M6 18v2M18 18v2" />
        </svg>
      );
    case 'Keuken':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="5" y="2" width="14" height="20" rx="2" />
          <line x1="5" y1="10" x2="19" y2="10" />
          <line x1="9" y1="6" x2="9" y2="7" />
          <line x1="9" y1="14" x2="9" y2="17" />
        </svg>
      );
    case 'Slaapkamer':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M3 7v11M21 11v7M3 14h18" />
          <path d="M7 14v-3a2 2 0 0 1 2-2h9a3 3 0 0 1 3 3v2" />
        </svg>
      );
    default:
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M4 12h16v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-3z" />
          <path d="M6 12V6a2 2 0 0 1 2-2h1" />
        </svg>
      );
  }
}

export default function Navbar({ selectedRoom, onSelectRoom }) {
  const navigate = useNavigate();

  function handleRoomClick(roomId) {
    onSelectRoom(roomId);
    navigate('/dashboard');
  }

  return (
    <aside className="sidebar">
      <div className="sidebar__logo" aria-hidden="true">
        <span className="sidebar__logo-dot" />
      </div>

      <nav className="sidebar__nav" aria-label="Kamers">
        {ROOMS.map((room) => (
          <button
            key={room.id}
            type="button"
            className={`sidebar__item ${selectedRoom === room.id ? 'sidebar__item--active' : ''}`}
            onClick={() => handleRoomClick(room.id)}
          >
            <RoomIcon id={room.id} />
            <span>{room.label}</span>
          </button>
        ))}
      </nav>
    </aside>
  );
}
