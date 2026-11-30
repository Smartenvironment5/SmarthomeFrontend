import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getLatestSensorData } from '../api/sensorService';
import { parseSensorMetrics } from '../utils/formatters';
import SensorDashboard from '../components/SensorDashboard';

export default function DashboardPage({ selectedRoom = 'Woonkamer' }) {
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [hasMissingApi, setHasMissingApi] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function loadSensorData() {
      try {
        const rawData = await getLatestSensorData();
        if (!isMounted) return;

        const parsed = parseSensorMetrics(rawData, selectedRoom);
        if (!parsed) {
          setMetrics(null);
          setHasMissingApi(true);
        } else {
          setMetrics(parsed);
          setHasMissingApi(false);
        }
      } catch {
        if (!isMounted) return;
        setMetrics(null);
        setHasMissingApi(true);
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    loadSensorData();
    const interval = setInterval(loadSensorData, 15000);

    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, [selectedRoom]);

  if (loading) {
    return <p>Sensorgegevens laden...</p>;
  }

  if (hasMissingApi || !metrics) {
    return (
      <div className="empty-state-card">
        <h2 className="empty-state-card__title">Geen sensorgegevens gevonden</h2>
        <p className="empty-state-card__text">
          Er is nog geen actieve sensor-API gekoppeld om live metingen op te halen.
        </p>
        <Link to="/profile" className="empty-state-card__link">
          Koppel een API
        </Link>
      </div>
    );
  }

  return <SensorDashboard metrics={metrics} room={selectedRoom} />;
}
