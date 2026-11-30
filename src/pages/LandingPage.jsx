import { Link } from 'react-router-dom';

export default function LandingPage() {
  return (
    <div style={{ padding: '24px' }}>
      <Link to="/dashboard">Ga naar dashboard</Link>
    </div>
  );
}
