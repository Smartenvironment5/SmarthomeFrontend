import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Filler,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Filler);

const DEFAULT_LABELS = [
  '00:00', '', '', '', '', '',
  '06:00', '', '', '', '', '',
  '12:00', '', '', '', '', '',
  '18:00', '', '', '', '', 'Nu',
];

function buildFallbackSeries(latestValue, min, max) {
  const numeric = parseFloat(String(latestValue).replace(',', '.'));
  const base = Number.isNaN(numeric) ? (min + max) / 2 : numeric;
  const spread = (max - min) * 0.18;

  const offsets = [
    -0.5, -0.4, -0.55, -0.6, -0.35, -0.2,
    -0.25, -0.1, 0.2, 0.28, 0.2, 0.35,
    0.55, 0.42, 0.3, 0.4, 0.38, 0.1,
    -0.02, 0.04, -0.12, -0.4, -0.42, -0.35, 0,
  ];

  return offsets.slice(0, DEFAULT_LABELS.length).map((factor, idx, arr) =>
    idx === arr.length - 1 ? Number(base.toFixed(1)) : Number((base + factor * spread).toFixed(1))
  );
}

export default function SensorChart({
  metrics,
  activeMetricId,
  onSelectMetric,
  room = 'Woonkamer',
  historyMap = {},
}) {
  const chartableMetrics = metrics.filter((m) => m.id !== 'measurements');
  const activeMetric =
    chartableMetrics.find((m) => m.id === activeMetricId) || chartableMetrics[0];

  if (!activeMetric) return null;

  const { min, max, unit, title, value, id } = activeMetric;
  const series = historyMap[id] || buildFallbackSeries(value, min, max);
  const pointCount = series.length;

  const padding = (max - min) * 0.35;
  const yMin = Math.floor(min - padding);
  const yMax = Math.ceil(max + padding);

  const data = {
    labels: DEFAULT_LABELS.slice(0, pointCount),
    datasets: [
      {
        label: 'Gemeten',
        data: series,
        borderColor: '#5C5444',
        backgroundColor: '#5C5444',
        borderWidth: 2.2,
        tension: 0.25,
        pointRadius: 0,
        pointHoverRadius: 4,
      },
      {
        label: `Max ${max} ${unit}`,
        data: Array(pointCount).fill(max),
        borderColor: '#A34828',
        borderWidth: 1.5,
        borderDash: [5, 5],
        pointRadius: 0,
        pointHoverRadius: 0,
      },
      {
        label: `Min ${min} ${unit}`,
        data: Array(pointCount).fill(min),
        borderColor: '#2B5B84',
        borderWidth: 1.5,
        borderDash: [5, 5],
        pointRadius: 0,
        pointHoverRadius: 0,
        fill: '-1',
        backgroundColor: 'rgba(76, 148, 102, 0.08)',
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: 'index', intersect: false },
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (ctx) => `${ctx.dataset.label}: ${ctx.parsed.y} ${unit}`,
        },
      },
    },
    scales: {
      x: {
        grid: { color: 'rgba(0, 0, 0, 0.05)' },
        ticks: { color: '#6E6A61', maxRotation: 0, autoSkip: false },
      },
      y: {
        min: yMin,
        max: yMax,
        grid: { color: 'rgba(0, 0, 0, 0.06)' },
        ticks: {
          color: '#6E6A61',
          callback: (val) => (unit === '°C' ? `${val}°` : `${val}`),
        },
      },
    },
  };

  return (
    <section className="chart-card">
      <div className="chart-card__header">
        <div>
          <h2 className="chart-card__title">
            {title} ({unit})
          </h2>
          <p className="chart-card__subtitle">
            Laatste 24 uur · {room} · grens {min}–{max} {unit}
          </p>
        </div>

        <div className="chart-tabs" role="tablist">
          {chartableMetrics.map((metric) => (
            <button
              key={metric.id}
              type="button"
              role="tab"
              aria-selected={metric.id === activeMetric.id}
              className={`chart-tabs__btn ${
                metric.id === activeMetric.id ? 'chart-tabs__btn--active' : ''
              }`}
              onClick={() => onSelectMetric(metric.id)}
            >
              {metric.title}
            </button>
          ))}
        </div>
      </div>

      <div className="chart-card__canvas">
        <Line data={data} options={options} />
      </div>

      <div className="chart-legend">
        <span className="chart-legend__item">
          <span className="chart-legend__line chart-legend__line--solid" />
          Gemeten
        </span>
        <span className="chart-legend__item">
          <span className="chart-legend__line chart-legend__line--max" />
          Max {max} {unit}
        </span>
        <span className="chart-legend__item">
          <span className="chart-legend__line chart-legend__line--min" />
          Min {min} {unit}
        </span>
        <span className="chart-legend__item">
          <span className="chart-legend__range" />
          Normaal bereik
        </span>
      </div>
    </section>
  );
}
