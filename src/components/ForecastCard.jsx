import React from 'react';

export default function ForecastCard({ forecastData, unit }) {
  if (!forecastData || !forecastData.list) return null;

  // Group 3-hour forecast entries by calendar day (YYYY-MM-DD)
  const dailyForecasts = [];
  const map = new Map();

  forecastData.list.forEach((item) => {
    const dateStr = item.dt_txt.split(' ')[0];
    if (!map.has(dateStr)) {
      map.set(dateStr, []);
    }
    map.get(dateStr).push(item);
  });

  // Extract representative entry for up to 5 days (excluding today if preferred, or starting tomorrow)
  const tempUnitLabel = unit === 'metric' ? '°C' : '°F';

  map.forEach((items, dateStr) => {
    if (dailyForecasts.length < 5) {
      // Pick midday forecast item (12:00) or middle item
      const middayItem =
        items.find((i) => i.dt_txt.includes('12:00:00')) ||
        items[Math.floor(items.length / 2)];

      // Calculate min and max for the day
      let minTemp = Infinity;
      let maxTemp = -Infinity;
      items.forEach((i) => {
        if (i.main.temp_min < minTemp) minTemp = i.main.temp_min;
        if (i.main.temp_max > maxTemp) maxTemp = i.main.temp_max;
      });

      const dateObj = new Date(middayItem.dt * 1000);
      const dayName = dateObj.toLocaleDateString('en-US', { weekday: 'short' });
      const monthDay = dateObj.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      });

      dailyForecasts.push({
        dayName,
        monthDay,
        icon: middayItem.weather[0].icon,
        description: middayItem.weather[0].description,
        minTemp: Math.round(minTemp),
        maxTemp: Math.round(maxTemp),
      });
    }
  });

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
