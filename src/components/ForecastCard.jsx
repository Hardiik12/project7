import React from 'react';

export default function ForecastCard({ forecastData, unit }) {
  if (!forecastData || !Array.isArray(forecastData.list)) return null;

  const tempUnitLabel = unit === 'metric' ? '°C' : '°F';
  const dailyForecasts = [];
  const map = new Map();

  forecastData.list.forEach((item) => {
    if (!item) return;
    const dateStr = item.dt_txt
      ? item.dt_txt.split(' ')[0]
      : item.dt
      ? new Date(item.dt * 1000).toISOString().split('T')[0]
      : 'Unknown';

    if (!map.has(dateStr)) {
      map.set(dateStr, []);
    }
    map.get(dateStr).push(item);
  });

  map.forEach((items) => {
    if (dailyForecasts.length < 5 && Array.isArray(items) && items.length > 0) {
      const middayItem =
        items.find((i) => i && typeof i.dt_txt === 'string' && i.dt_txt.includes('12:00:00')) ||
        items[Math.floor(items.length / 2)] ||
        items[0];

      if (!middayItem) return;

      let minTemp = Infinity;
      let maxTemp = -Infinity;

      items.forEach((i) => {
        if (!i) return;
        const tempMin = i.main?.temp_min;
        const tempMax = i.main?.temp_max;
        if (tempMin != null && tempMin < minTemp) minTemp = tempMin;
        if (tempMax != null && tempMax > maxTemp) maxTemp = tempMax;
      });

      if (minTemp === Infinity) minTemp = middayItem.main?.temp ?? 0;
      if (maxTemp === -Infinity) maxTemp = middayItem.main?.temp ?? 0;

      const dateObj = middayItem.dt ? new Date(middayItem.dt * 1000) : new Date();
      const dayName = dateObj.toLocaleDateString('en-US', { weekday: 'short' });
      const monthDay = dateObj.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      });

      const icon = middayItem.weather?.[0]?.icon || '01d';
      const description = middayItem.weather?.[0]?.description || 'Clear';

      dailyForecasts.push({
        dayName,
        monthDay,
        icon,
        description,
        minTemp: Math.round(minTemp),
        maxTemp: Math.round(maxTemp),
      });
    }
  });

  if (dailyForecasts.length === 0) return null;

  return (
    <div className="forecast-section">
      <h3 className="forecast-title">📅 5-Day Weather Forecast</h3>
      <div className="forecast-grid">
        {dailyForecasts.map((day, idx) => (
          <div key={idx} className="forecast-card">
            <div className="forecast-date">
              <span className="day-name">{day.dayName}</span>
              <span className="month-day">{day.monthDay}</span>
            </div>
            <img
              src={`https://openweathermap.org/img/wn/${day.icon}@2x.png`}
              alt={day.description}
              className="forecast-icon"
            />
            <p className="forecast-desc">{day.description}</p>
            <div className="forecast-temps">
              <span className="high-temp">{day.maxTemp}{tempUnitLabel}</span>
              <span className="low-temp">{day.minTemp}{tempUnitLabel}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
