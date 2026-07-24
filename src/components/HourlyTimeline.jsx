import React from 'react';

export default function HourlyTimeline({ forecastData, activeTab, unit }) {
  if (!forecastData || !Array.isArray(forecastData.list)) return null;

  const tempSymbol = unit === 'metric' ? '°C' : '°F';
  const speedSymbol = unit === 'metric' ? 'm/s' : 'mph';

  // Take the first 8-10 entries from 3-hour forecast list
  const timelineItems = forecastData.list.slice(0, 10).map((item, index) => {
    const dateObj = item.dt ? new Date(item.dt * 1000) : new Date();
    const timeLabel = index === 0 ? 'Now' : dateObj.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
    
    const icon = item.weather?.[0]?.icon || '01d';
    const temp = item.main?.temp != null ? Math.round(item.main.temp) : 0;
    const pop = item.pop != null ? Math.round(item.pop * 100) : 0; // pop is probability of precipitation (0.0 to 1.0)
    const windSpeed = item.wind?.speed != null ? Math.round(item.wind.speed) : 0;
    const humidity = item.main?.humidity ?? 0;

    return {
      timeLabel,
      icon,
      temp,
      pop,
      windSpeed,
      humidity,
      desc: item.weather?.[0]?.description || 'Weather'
    };
  });

  return (
    <div className="hourly-timeline-container">
      <div className="timeline-header">
        <h4>⏱️ Hourly Forecast Timeline</h4>
      </div>
      <div className="timeline-scroll">
        {timelineItems.map((item, idx) => (
          <div key={idx} className="timeline-item">
            <span className="timeline-time">{item.timeLabel}</span>
            <img
              src={`https://openweathermap.org/img/wn/${item.icon}@2x.png`}
              alt={item.desc}
              className="timeline-icon"
            />
            
            {/* Dynamic Metric based on activeTab */}
            {activeTab === 'temperature' && (
              <span className="timeline-val temp-val">{item.temp}{tempSymbol}</span>
            )}
            
            {activeTab === 'precipitation' && (
              <span className="timeline-val pop-val">
                💧 {item.pop}%
              </span>
            )}

            {activeTab === 'wind' && (
              <span className="timeline-val wind-val">
                💨 {item.windSpeed} <small>{speedSymbol}</small>
              </span>
            )}

            {activeTab === 'humidity' && (
              <span className="timeline-val humidity-val">
                💦 {item.humidity}%
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
