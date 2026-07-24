import React from 'react';

export default function WeatherDetails({ weather, unit }) {
  if (!weather) return null;

  const tempUnitLabel = unit === 'metric' ? '°C' : '°F';
  const speedUnitLabel = unit === 'metric' ? 'm/s' : 'mph';

  const feelsLike = weather.main?.feels_like != null ? `${Math.round(weather.main.feels_like)}${tempUnitLabel}` : 'N/A';
  const humidity = weather.main?.humidity != null ? `${weather.main.humidity}%` : 'N/A';
  const windSpeed = weather.wind?.speed != null ? `${weather.wind.speed} ${speedUnitLabel}` : 'N/A';
  const pressure = weather.main?.pressure != null ? `${weather.main.pressure} hPa` : 'N/A';
  const visibility = weather.visibility != null ? `${(weather.visibility / 1000).toFixed(1)} km` : 'N/A';
  const cloudiness = `${weather.clouds?.all ?? 0}%`;

  const formatTime = (timestamp) => {
    if (!timestamp) return 'N/A';
    try {
      return new Date(timestamp * 1000).toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return 'N/A';
    }
  };

  const details = [
    { icon: '🌡️', label: 'Feels Like', value: feelsLike },
    { icon: '💧', label: 'Humidity', value: humidity },
    { icon: '💨', label: 'Wind Speed', value: windSpeed },
    { icon: '⏲️', label: 'Pressure', value: pressure },
    { icon: '👁️', label: 'Visibility', value: visibility },
    { icon: '🌅', label: 'Sunrise', value: formatTime(weather.sys?.sunrise) },
    { icon: '🌇', label: 'Sunset', value: formatTime(weather.sys?.sunset) },
    { icon: '🌧️', label: 'Cloudiness', value: cloudiness },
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
