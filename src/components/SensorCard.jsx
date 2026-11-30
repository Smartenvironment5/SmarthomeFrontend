function MetricIcon({ id }) {
  switch (id) {
    case 'temperature':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z" />
        </svg>
      );
    case 'humidity':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
        </svg>
      );
    case 'pressure':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 12l4-2.5" />
        </svg>
      );
    default:
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="2" />
          <path d="M16.24 7.76a6 6 0 0 1 0 8.49m-8.48-.01a6 6 0 0 1 0-8.49" />
        </svg>
      );
  }
}

export default function SensorCard({ metric, isActive, onSelect }) {
  const isClickable = metric.id !== 'measurements';

  return (
    <div
      className={`sensor-card ${isActive ? 'sensor-card--active' : ''} ${
        isClickable ? 'sensor-card--clickable' : ''
      }`}
      onClick={() => isClickable && onSelect(metric.id)}
      role={isClickable ? 'button' : undefined}
      tabIndex={isClickable ? 0 : undefined}
      onKeyDown={(e) => {
        if (isClickable && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          onSelect(metric.id);
        }
      }}
    >
      <div className="sensor-card__header">
        <span className="sensor-card__icon">
          <MetricIcon id={metric.id} />
        </span>
        <span className="sensor-card__title">{metric.title}</span>
      </div>

      <div className="sensor-card__value-row">
        <span className="sensor-card__value">{metric.value}</span>
        {metric.unit && <span className="sensor-card__unit">{metric.unit}</span>}
      </div>

      {metric.status && (
        <div
          className={`sensor-card__badge ${
            metric.isWarning ? 'sensor-card__badge--warning' : 'sensor-card__badge--normal'
          }`}
        >
          <span>{metric.isWarning ? '↑' : '✓'}</span>
          <span>{metric.status}</span>
        </div>
      )}

      <p className="sensor-card__footer">{metric.footer}</p>
    </div>
  );
}
