import { useEffect, useState } from 'react'
import { METRICS, fetchWeather, fmt, timeOf } from '../sensors.js'

// Welk veld van Open-Meteo hoort bij welke meetwaarde van ons
const VELDEN = { temperature: 'temperature_2m', humidity: 'relative_humidity_2m', pressure: 'surface_pressure' }

// Kaart met het buitenweer (tweede databron), komt via onze backend van Open-Meteo.
export default function Weather() {
  const [weer, setWeer] = useState(null) // null = nog niet geladen
  const [error, setError] = useState('')

  useEffect(() => {
    async function load() {
      try {
        const data = await fetchWeather()
        setWeer(data.current)
        setError('')
      } catch {
        setError('Buitenweer niet beschikbaar.')
      }
    }
    load()
    const timer = setInterval(load, 15 * 60 * 1000) // Open-Meteo ververst elke 15 minuten
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="card room-card">
      <div className="room-head">
        <div className="room-name">
          <div className="icon-box"><span className="ms" aria-hidden="true">partly_cloudy_day</span></div>
          Buiten (Rijswijk)
        </div>
        {/* Open-Meteo geeft UTC zonder 'Z', daarom plakken we die erachter */}
        {weer && <span className="muted small">{timeOf(weer.time + 'Z')}</span>}
      </div>

      {error && <p className="error">{error}</p>}
      {!error && !weer && <p className="muted">Buitenweer laden…</p>}

      {weer && Object.keys(VELDEN).map((k) => (
        <div key={k} className="metric-row">
          <span className="muted">{METRICS[k].label}</span>
          <span className="metric-val">
            <b>{fmt(weer[VELDEN[k]], METRICS[k].dec)}</b> <small>{METRICS[k].unit}</small>
          </span>
        </div>
      ))}
    </div>
  )
}