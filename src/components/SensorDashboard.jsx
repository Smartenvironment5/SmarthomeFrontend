import { useState } from 'react';
import SensorCard from './SensorCard';
import SensorChart from './SensorChart';
import './Dashboard.css';

export default function SensorDashboard({ metrics, room = 'Woonkamer', historyMap }) {
  const [activeMetricId, setActiveMetricId] = useState('temperature');

  return (
    <div className="dashboard-wrapper">
      <SensorChart
        metrics={metrics}
        activeMetricId={activeMetricId}
        onSelectMetric={setActiveMetricId}
        room={room}
        historyMap={historyMap}
      />

      <div className="sensor-cards-grid">
        {metrics.map((metric) => (
          <SensorCard
            key={metric.id}
            metric={metric}
            isActive={metric.id === activeMetricId}
            onSelect={setActiveMetricId}
          />
        ))}
      </div>
    </div>
  );
}
