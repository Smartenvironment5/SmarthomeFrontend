import { useEffect, useState } from 'react';
import Landing from './components/Landing.jsx';
import Auth from './components/Auth.jsx';
import Dashboard from './components/Dashboard.jsx';
import { fetchLatest } from './sensors.js';

export const POLL_MS = 30000; // backend poller ververst ook elke 30 s

export default function App() {
  const [screen, setScreen] = useState('landing'); // landing | login | forgot | app
  const [devices, setDevices] = useState([]); // laatste meting per meetpunt
  const [error, setError] = useState('');
  const [healthStatus, setHealthStatus] = useState('Verbinden met backend...');

  const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

  useEffect(() => {
    if (!apiBaseUrl) {
      setHealthStatus('API URL niet ingesteld (VITE_API_BASE_URL ontbreekt)');
      return;
    }

    let cancelled = false;

    async function checkBackendHealth() {
      try {
        const healthRes = await fetch(`${apiBaseUrl}/health/db`);
        if (!healthRes.ok) {
          throw new Error(`Backend reageerde met status ${healthRes.status}`);
        }
        if (!cancelled) {
          setHealthStatus('Verbonden met backend en database (200 OK)');
        }
      } catch (err) {
        if (!cancelled) {
          setHealthStatus(`Verbinding mislukt: ${err.message}`);
        }
      }
    }

    checkBackendHealth();
    return () => {
      cancelled = true;
    };
  }, [apiBaseUrl]);

  useEffect(() => {
    if (screen !== 'app') return;
    let stop = false;

    async function load() {
      try {
        const list = await fetchLatest(apiBaseUrl);
        if (stop) return;
        setError('');
        setDevices(list.toSorted((a, b) => a.deviceId.localeCompare(b.deviceId)));
      } catch {
        if (!stop) {
          setError('Backend niet bereikbaar. Controleer of de API draait en probeer het opnieuw.');
        }
      }
    }

    load();
    const id = setInterval(load, POLL_MS);
    return () => {
      stop = true;
      clearInterval(id);
    };
  }, [screen, apiBaseUrl]);

  if (screen === 'landing') {
    return <Landing onLogin={() => setScreen('login')} healthStatus={healthStatus} />;
  }

  // shortcut: backend heeft nog geen login met rollen, dus iedereen is admin; vervangen door de rol uit de login-response.
  const isAdmin = true;

  if (screen === 'app') {
    return (
      <Dashboard
        devices={devices}
        error={error}
        healthStatus={healthStatus}
        isAdmin={isAdmin}
        onLogout={() => setScreen('login')}
      />
    );
  }

  return <Auth mode={screen} go={setScreen} apiBaseUrl={apiBaseUrl} />;
}
