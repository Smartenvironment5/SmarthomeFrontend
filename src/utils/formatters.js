export function formatTime(timestamp) {
  if (!timestamp) return '--:--';
  const date = new Date(timestamp);
  if (Number.isNaN(date.getTime())) return '--:--';
  return date.toLocaleTimeString('nl-NL', { hour: '2-digit', minute: '2-digit' });
}

export function parseSensorMetrics(rawData, room = 'Woonkamer') {
  if (!rawData) return null;

  const temp = rawData.temperature ?? rawData.Temperature;
  const humidity = rawData.humidity ?? rawData.Humidity;
  const pressure = rawData.pressure ?? rawData.Pressure;
  const time = formatTime(rawData.timestamp ?? rawData.Timestamp);
  const sensorName = rawData.deviceId ?? rawData.sensorName ?? 'Sensor-01';

  return [
    {
      id: 'temperature',
      title: 'Temperatuur',
      value: temp != null ? Number(temp).toFixed(1).replace('.', ',') : '--',
      unit: '°C',
      status: temp > 24 ? 'Te hoog' : temp < 18 ? 'Te laag' : 'Normaal',
      isWarning: temp > 24 || temp < 18,
      footer: `Grens 18–24 °C · ${time}`,
      min: 18,
      max: 24,
      room,
    },
    {
      id: 'humidity',
      title: 'Luchtvochtigheid',
      value: humidity != null ? Math.round(Number(humidity)) : '--',
      unit: '%',
      status: humidity > 60 ? 'Te hoog' : humidity < 30 ? 'Te laag' : 'Normaal',
      isWarning: humidity > 60 || humidity < 30,
      footer: `Grens 30–60 % · ${time}`,
      min: 30,
      max: 60,
      room,
    },
    {
      id: 'pressure',
      title: 'Luchtdruk',
      value: pressure != null ? Math.round(Number(pressure)) : '--',
      unit: 'hPa',
      status: pressure > 1030 ? 'Te hoog' : pressure < 990 ? 'Te laag' : 'Normaal',
      isWarning: pressure > 1030 || pressure < 990,
      footer: `Grens 990–1030 hPa · ${time}`,
      min: 990,
      max: 1030,
      room,
    },
    {
      id: 'measurements',
      title: 'Metingen',
      value: rawData.totalMeasurements ?? '1.284',
      unit: '',
      status: null,
      isWarning: false,
      footer: `${sensorName} · gemeten ${time}`,
      room,
    },
  ];
}
