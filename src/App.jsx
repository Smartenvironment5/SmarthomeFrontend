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

  useEffect(() => {
    if (screen !== 'app') return;
    let stop = false;

    async function load() {
      try {
        const list = await fetchLatest();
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
  }, [screen]);

  if (screen === 'landing') {
    return <Landing onLogin={() => setScreen('login')} />;
  }

  const isAdmin = true;

  if (screen === 'app') {
    return (
      <Dashboard
        devices={devices}
        error={error}
        isAdmin={isAdmin}
        onLogout={() => setScreen('login')}
      />
    );
  }

  return <Auth mode={screen} go={setScreen} />;
}
