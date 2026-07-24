import React from 'react';

export default function WeatherDetails({ weather, unit }) {
  if (!weather) return null;

  const tempUnitLabel = unit === 'metric' ? '°C' : '°F';
  const speedUnitLabel = unit === 'metric' ? 'm/s' : 'mph';

  const details = [
    {
      icon: '🌡️',
      label: 'Feels Like',
      value: `${Math.round(weather.main.feels_like)}${tempUnitLabel}`,
    },
    {
      icon: '💧',
      label: 'Humidity',
      value: `${weather.main.humidity}%`,
    },
    {
      icon: '💨',
      label: 'Wind Speed',
      value: `${weather.wind.speed} ${speedUnitLabel}`,
    },
    {
      icon: '⏲️',
      label: 'Pressure',
      value: `${weather.main.pressure} hPa`,
    },
    {
      icon: '👁️',
      label: 'Visibility',
      value: `${(weather.visibility / 1000).toFixed(1)} km`,
    },
    {
      icon: '🌅',
      label: 'Sunrise',
      value: new Date(weather.sys.sunrise * 1000).toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    },
    {
      icon: '🌇',
      label: 'Sunset',
      value: new Date(weather.sys.sunset * 1000).toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    },
    {
      icon: '🌧️',
      label: 'Cloudiness',
      value: `${weather.clouds?.all ?? 0}%`,
    },
  ];

  return (
    <div className="weather-details-grid">
      {details.map((item, index) => (
        <div key={index} className="detail-item">
          <span className="detail-icon">{item.icon}</span>
          <div className="detail-info">
            <span className="detail-label">{item.label}</span>
            <span className="detail-value">{item.value}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
