import { useEffect, useState } from 'react'
import RoomChart from './RoomChart.jsx'
import CreateAccount from './CreateAccount.jsx'
import Weather from './Weather.jsx'
import { POLL_MS } from '../App.jsx'
import { METRICS, STATUS, fetchTelemetry, fmt, isValid, statusOf, timeOf } from '../sensors.js'

const KEYS = Object.keys(METRICS)

function Badge({ status }) {
  const st = STATUS[status]
  return (
    <span className={`badge ${st.cls}`}>
      <span className="ms" aria-hidden="true">{st.icon}</span>
      {st.text}
    </span>
  )
}

function alertsFor(devices) {
  const alerts = []
  devices.forEach((d) => {
    KEYS.forEach((k) => {
      const s = statusOf(k, d[k])
      const m = METRICS[k]
      const value = `${m.label.toLowerCase()} ${fmt(d[k], m.dec)} ${m.unit}`
      if (s === 'invalid') alerts.push({ room: d.deviceName, status: s, text: `${value} kan niet, sensor mogelijk defect` })
      else if (s !== 'ok') alerts.push({ room: d.deviceName, status: s, text: `${value} (grens ${m.lo}–${m.hi} ${m.unit})` })
    })
  })
  return alerts
}

function Overview({ devices, open }) {
  const alerts = alertsFor(devices)
  return (
    <div className="stack">
      {alerts.length > 0 && (
        <div className="card alerts">
          <div className="icon-box warn"><span className="ms" aria-hidden="true">notifications</span></div>
          <div className="alerts-list">
            <div className="alerts-title">{alerts.length} {alerts.length === 1 ? 'melding' : 'meldingen'}</div>
            {alerts.map((a, i) => (
              <div key={i} className="alert-row">
                <Badge status={a.status} />
                <span><b>{a.room}</b> · {a.text}</span>
              </div>
            ))}
          </div>
        </div>
      )}
      <div className="room-grid">
                <Weather />
        {devices.map((d) => (    
          <div key={d.deviceId} className="card room-card">
            <div className="room-head">
              <div className="room-name">
                <div className="icon-box"><span className="ms" aria-hidden="true">sensors</span></div>
                {d.deviceName}
              </div>
              <button className="link-btn" onClick={() => open(d.deviceId)}>
                Bekijk kamer<span className="ms" aria-hidden="true">chevron_right</span>
              </button>
            </div>
            {KEYS.map((k) => (
              <div key={k} className="metric-row">
                <span className="muted">{METRICS[k].label}</span>
                {isValid(k, d[k]) ? (
                  <span className="metric-val">
                    <b>{fmt(d[k], METRICS[k].dec)}</b> <small>{METRICS[k].unit}</small>
                    <Badge status={statusOf(k, d[k])} />
                  </span>
                ) : (
                  <Badge status="invalid" />
                )}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

function Room({ latest }) {
  const [metric, setMetric] = useState('temperature')
  const [readings, setReadings] = useState(null) // null = laden
  const [error, setError] = useState('')
  const id = latest.deviceId

  useEffect(() => {
    let stop = false
    async function load() {
      try {
        const list = await fetchTelemetry(id)
        if (!stop) {
          setReadings(list)
          setError('')
        }
      } catch {
        if (!stop) setError('Historie kon niet worden opgehaald. Probeer het later opnieuw.')
      }
    }
    load()
    const timer = setInterval(load, POLL_MS)
    return () => {
      stop = true
      clearInterval(timer)
    }
  }, [id])

  const from = readings?.[0] && new Date(readings[0].timestamp).toLocaleString('nl-NL', { weekday: 'short', hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Amsterdam' })
  const m = METRICS[metric] // undefined bij 'compare'

  return (
    <div className="stack">
      <div className="card chart-card">
        <div className="chart-head">
          <div>
            <div className="chart-title">{m ? `${m.label} (${m.unit})` : 'Temperatuur vs. luchtvochtigheid'}</div>
            <div className="muted small">
              {from ? `Sinds ${from}` : 'Historie'} · {latest.deviceName}{m && ` · grens ${m.lo}–${m.hi} ${m.unit}`}
            </div>
          </div>
          <div className="tabs">
            {KEYS.map((k) => (
              <button key={k} className={k === metric ? 'active' : ''} onClick={() => setMetric(k)}>{METRICS[k].label}</button>
            ))}
            <button className={metric === 'compare' ? 'active' : ''} onClick={() => setMetric('compare')}>Vergelijk</button>
          </div>
        </div>
        <div className="chart-box">
          {error ? <p className="error">{error}</p> : readings === null ? <p className="muted">Historie laden…</p> : <RoomChart readings={readings} metric={metric} />}
        </div>
      </div>

      <div className="panel-grid">
        {KEYS.map((k) => {
          const s = statusOf(k, latest[k])
          return (
            <div key={k} className={`card panel ring-${s}`}>
              <div className="room-name small-name">
                <div className="icon-box"><span className="ms" aria-hidden="true">{METRICS[k].icon}</span></div>
                {METRICS[k].label}
              </div>
              <div className="big">{s === 'invalid' ? '—' : fmt(latest[k], METRICS[k].dec)}<small>{METRICS[k].unit}</small></div>
              <Badge status={s} />
              <div className="muted small">Grens {METRICS[k].lo}–{METRICS[k].hi} {METRICS[k].unit} · {timeOf(latest.timestamp)}</div>
            </div>
          )
        })}
        <div className="card panel">
          <div className="room-name small-name">
            <div className="icon-box"><span className="ms" aria-hidden="true">sensors</span></div>
            Metingen
          </div>
          <div className="big">{latest.msgCount.toLocaleString('nl-NL')}</div>
          <div className="muted small">{latest.deviceName} · gemeten {timeOf(latest.timestamp)}</div>
        </div>
      </div>
    </div>
  )
}

export default function Dashboard({ devices, error, isAdmin, onLogout }) {
  const [view, setView] = useState('overview') // 'overview', 'account' of een deviceId
  const [menu, setMenu] = useState(false)
  const room = devices.find((d) => d.deviceId === view)
  const isAccount = isAdmin && view === 'account'
  const lastTs = devices.map((d) => d.timestamp).sort().at(-1)

  const nav = [{ id: 'overview', icon: 'dashboard', label: 'Overzicht' }].concat(
    devices.map((d) => ({ id: d.deviceId, icon: 'sensors', label: d.deviceName })),
  )
  const go = (id) => {
    setView(id)
    setMenu(false)
  }

  let crumb = `Alle kamers${lastTs ? ` · laatst bijgewerkt ${timeOf(lastTs)}` : ''}`
  let title = 'Overzicht'
  if (room) [crumb, title] = [`Overzicht / ${room.deviceName}`, room.deviceName]
  if (isAccount) [crumb, title] = ['Beheer', 'Account aanmaken']

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="side-logo"><span /></div>
        {nav.map((n) => (
          <button key={n.id} className={`nav-btn ${view === n.id ? 'active' : ''}`} onClick={() => go(n.id)}>
            <span className="ms" aria-hidden="true">{n.icon}</span>
            <span>{n.label}</span>
          </button>
        ))}
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <div className="muted small">{crumb}</div>
            <h1>{title}</h1>
          </div>
          <div className="menu-wrap">
            <button className="avatar" aria-label="Accountmenu" onClick={() => setMenu(!menu)}>
              <span className="ms" aria-hidden="true">person</span>
            </button>
            {menu && (
              <div className="menu">
                {isAdmin && (
                  <button onClick={() => go('account')}><span className="ms" aria-hidden="true">person_add</span>Account aanmaken</button>
                )}
                {/* Uitloggen staat altijd onderaan */}
                <button onClick={onLogout}><span className="ms" aria-hidden="true">logout</span>Uitloggen</button>
              </div>
            )}
          </div>
        </header>

        {isAccount ? (
          <CreateAccount />
        ) : (
          <>
            {error && <div className="card error-card" role="alert">{error}</div>}
            {!error && devices.length === 0 && <div className="card muted">Nog geen sensordata ontvangen van de backend.</div>}
            {room ? <Room key={room.deviceId} latest={room} /> : <Overview devices={devices} open={setView} />}
          </>
        )}
      </main>
    </div>
  )
  
}
