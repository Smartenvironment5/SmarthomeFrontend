import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getLatestSensorData } from '../api/sensorService';
import { parseSensorMetrics } from '../utils/formatters';
import SensorDashboard from '../components/SensorDashboard';

export default function DashboardPage({ selectedRoom = 'Woonkamer' }) {
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isFallback, setIsFallback] = useState(false);

  useEffect(() => {
    let isMounted = true;

    function applyFallback() {
      const fallbackData = {
        temperature: 21.4,
        humidity: 64,
        pressure: 1013,
        timestamp: new Date().toISOString(),
        deviceId: 'Sensor-01',
      };
      setMetrics(parseSensorMetrics(fallbackData, selectedRoom));
      setIsFallback(true);
    }

    async function loadSensorData() {
      try {
        const rawData = await getLatestSensorData();
        if (!isMounted) return;

        const hasLiveValues =
          rawData && (rawData.temperature != null || rawData.Temperature != null);

        if (!hasLiveValues) {
          applyFallback();
        } else {
          setMetrics(parseSensorMetrics(rawData, selectedRoom));
          setIsFallback(false);
        }
      } catch {
        if (!isMounted) return;
        applyFallback();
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

  if (loading || !metrics) {
    return <p>Sensorgegevens laden...</p>;
  }

  return (
    <>
      {isFallback && (
        <div className="demo-banner" role="status">
          <div className="demo-banner__content">
            <strong>Let op — Nepdata (demo):</strong> Er is nog geen API-key gekoppeld, dus je
            bekijkt momenteel gesimuleerde sensorgegevens.
          </div>
          <Link to="/profile" className="demo-banner__link">
            Koppel een API
          </Link>
        </div>
      )}

      <SensorDashboard metrics={metrics} room={selectedRoom} />
    </>
  );
}
