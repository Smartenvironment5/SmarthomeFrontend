// Grenswaarden (lo/hi) uit Onderzoek 1 (analysedossier); min/max alleen voor de y-as.
// range: alles daarbuiten kan fysiek niet en is een sensorfout.
export const METRICS = {
  temperature: { label: 'Temperatuur', icon: 'device_thermostat', unit: '°C', lo: 18, hi: 24, min: 16, max: 26, dec: 1, range: [-30, 60] },
  humidity: { label: 'Luchtvochtigheid', icon: 'humidity_percentage', unit: '%', lo: 40, hi: 60, min: 20, max: 80, dec: 0, range: [0, 100] },
  pressure: { label: 'Luchtdruk', icon: 'speed', unit: 'hPa', lo: 990, hi: 1030, min: 980, max: 1040, dec: 0, range: [900, 1100] },
}

export const STATUS = {
  ok: { text: 'Normaal', icon: 'check_circle', cls: 'ok' },
  high: { text: 'Te hoog', icon: 'arrow_upward', cls: 'high' },
  low: { text: 'Te laag', icon: 'arrow_downward', cls: 'low' },
  invalid: { text: 'Ongeldig', icon: 'error', cls: 'invalid' },
}

export const fmt = (v, dec) => v.toFixed(dec).replace('.', ',')
// Per meetwaarde: een kapotte luchtdruk maakt de temperatuur van dat meetpunt niet ongeldig.
export const isValid = (key, v) => v >= METRICS[key].range[0] && v <= METRICS[key].range[1]
export const statusOf = (key, v) =>
  !isValid(key, v) ? 'invalid' : v > METRICS[key].hi ? 'high' : v < METRICS[key].lo ? 'low' : 'ok'

// API geeft UTC; alleen voor weergave omzetten.
export const timeOf = (ts) =>
  new Date(ts).toLocaleTimeString('nl-NL', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Amsterdam' })

async function get(path) {
  const res = await fetch(`/api${path}`)
  if (!res.ok) throw new Error(`Backend gaf status ${res.status}`)
  return res.json()
}

// Backend (SmartHome.Api): laatste meting van alle meetpunten.
export const fetchLatest = () => get('/devices/latest')

// Historie van één meetpunt, omgedraaid naar oud -> nieuw voor de grafiek.
export const fetchTelemetry = async (deviceId) =>
  (await get(`/devices/${encodeURIComponent(deviceId)}/telemetry`)).measurements.toReversed()

// Buitenweer (tweede databron) via onze backend.
export const fetchWeather = () => get('/weather')