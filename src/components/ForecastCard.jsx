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

  // Calculate global min and max across all days for range bar scaling
  let globalMin = Infinity;
  let globalMax = -Infinity;

  map.forEach((items) => {
    if (Array.isArray(items) && items.length > 0) {
      items.forEach((i) => {
        const tempMin = i.main?.temp_min;
        const tempMax = i.main?.temp_max;
        if (tempMin != null && tempMin < globalMin) globalMin = tempMin;
        if (tempMax != null && tempMax > globalMax) globalMax = tempMax;
      });
    }
  });

  if (globalMin === Infinity) globalMin = 0;
  if (globalMax === -Infinity) globalMax = 40;
  const tempRangeSpan = Math.max(1, globalMax - globalMin);

  map.forEach((items, dateStr) => {
    if (dailyForecasts.length < 5 && Array.isArray(items) && items.length > 0) {
      const middayItem =
        items.find((i) => i && typeof i.dt_txt === 'string' && i.dt_txt.includes('12:00:00')) ||
        items[Math.floor(items.length / 2)] ||
        items[0];

      if (!middayItem) return;

      let minTemp = Infinity;
      let maxTemp = -Infinity;
      let maxPop = 0;

      items.forEach((i) => {
        if (!i) return;
        const tempMin = i.main?.temp_min;
        const tempMax = i.main?.temp_max;
        const pop = i.pop != null ? Math.round(i.pop * 100) : 0;
        if (tempMin != null && tempMin < minTemp) minTemp = tempMin;
        if (tempMax != null && tempMax > maxTemp) maxTemp = tempMax;
        if (pop > maxPop) maxPop = pop;
      });

      if (minTemp === Infinity) minTemp = middayItem.main?.temp ?? 0;
      if (maxTemp === -Infinity) maxTemp = middayItem.main?.temp ?? 0;

      const dateObj = middayItem.dt ? new Date(middayItem.dt * 1000) : new Date();
      const isToday = dailyForecasts.length === 0;
      const dayName = isToday ? 'Today' : dateObj.toLocaleDateString('en-US', { weekday: 'short' });
      const monthDay = dateObj.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      });

      const icon = middayItem.weather?.[0]?.icon || '01d';
      const description = middayItem.weather?.[0]?.description || 'Clear';

      // Bar positioning percentages relative to global span
      const leftPercent = Math.max(0, Math.min(100, Math.round(((minTemp - globalMin) / tempRangeSpan) * 100)));
      const widthPercent = Math.max(12, Math.min(100 - leftPercent, Math.round(((maxTemp - minTemp) / tempRangeSpan) * 100)));

      dailyForecasts.push({
        dayName,
        monthDay,
        icon,
        description,
        pop: maxPop,
        minTemp: Math.round(minTemp),
        maxTemp: Math.round(maxTemp),
        leftPercent,
        widthPercent,
      });
    }
  });

  if (dailyForecasts.length === 0) return null;

  return (
    <div className="forecast-section google-forecast">
      <h4 className="forecast-title">📅 5-Day Weather Forecast</h4>
      <div className="forecast-list">
        {dailyForecasts.map((day, idx) => (
          <div key={idx} className="forecast-row">
            {/* Day name & date */}
            <div className="forecast-day-info">
              <span className="day-name">{day.dayName}</span>
              <span className="month-day">{day.monthDay}</span>
            </div>

            {/* Condition Icon & Pop */}
            <div className="forecast-icon-area">
              <img
                src={`https://openweathermap.org/img/wn/${day.icon}@2x.png`}
                alt={day.description}
                className="forecast-row-icon"
              />
              {day.pop > 10 && <span className="rain-chance">💧 {day.pop}%</span>}
            </div>

            {/* Weather Description */}
            <span className="forecast-desc-text">{day.description}</span>

            {/* Temperature Range Bar */}
            <div className="forecast-range-wrapper">
              <span className="low-temp">{day.minTemp}{tempUnitLabel}</span>
              <div className="range-bar-track">
                <div
                  className="range-bar-fill"
                  style={{
                    left: `${day.leftPercent}%`,
                    width: `${day.widthPercent}%`,
                  }}
                ></div>
              </div>
              <span className="high-temp">{day.maxTemp}{tempUnitLabel}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
