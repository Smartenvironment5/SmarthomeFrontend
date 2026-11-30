import { Link } from 'react-router-dom';

export default function ProfilePage() {
  return (
    <div className="empty-state-card" style={{ textAlign: 'left', maxWidth: '560px' }}>
      <h2 className="empty-state-card__title">API-koppeling & Profiel</h2>
      <p className="empty-state-card__text">
        Koppel hier je Urban Sense API-sleutel om live sensordata voor je kamers op te halen.
      </p>
      <Link to="/dashboard" className="empty-state-card__link">
        Terug naar dashboard
      </Link>
    </div>
  );
}
