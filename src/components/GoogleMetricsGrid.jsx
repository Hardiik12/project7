import React from 'react';

// Helper to convert wind degrees into compass directions
function getWindDirection(deg) {
  if (deg == null) return 'N/A';
  const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  const index = Math.round(deg / 45) % 8;
  return directions[index];
}

export default function GoogleMetricsGrid({ weather, unit }) {
  if (!weather) return null;

  const tempSymbol = unit === 'metric' ? '°C' : '°F';
  const speedSymbol = unit === 'metric' ? 'm/s' : 'mph';

  const temp = weather.main?.temp ?? 0;
  const humidity = weather.main?.humidity ?? 0;
  const windSpeed = weather.wind?.speed ?? 0;
  const windDeg = weather.wind?.deg;
  const pressure = weather.main?.pressure ?? 1013;
  const visibilityKm = weather.visibility != null ? (weather.visibility / 1000).toFixed(1) : '10.0';
  const cloudCover = weather.clouds?.all ?? 0;

  // Calculate approximate Dew Point using Magnus formula approximation
  const dewPoint = Math.round(temp - ((100 - humidity) / 5));

  // Estimate UV Index based on clouds and sun position
  let uvIndex = Math.max(1, Math.min(10, Math.round(10 * (1 - cloudCover / 100))));
  let uvStatus = 'Low';
  if (uvIndex >= 8) uvStatus = 'Very High';
  else if (uvIndex >= 6) uvStatus = 'High';
  else if (uvIndex >= 3) uvStatus = 'Moderate';

  // Sunrise / Sunset calculations
  const sunriseTime = weather.sys?.sunrise
    ? new Date(weather.sys.sunrise * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    : '6:00 AM';
  const sunsetTime = weather.sys?.sunset
    ? new Date(weather.sys.sunset * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    : '6:30 PM';

  // Sun Arc Progress
  const nowSec = Math.floor(Date.now() / 1000);
  const srSec = weather.sys?.sunrise || (nowSec - 21600);
  const ssSec = weather.sys?.sunset || (nowSec + 21600);
  let sunProgress = 0;
  if (nowSec >= srSec && nowSec <= ssSec) {
    sunProgress = Math.round(((nowSec - srSec) / (ssSec - srSec)) * 100);
  } else if (nowSec > ssSec) {
    sunProgress = 100;
  }

  return (
    <div className="google-metrics-grid">
      {/* CARD 1: SUNRISE & SUNSET ARC */}
      <div className="g-metric-card sun-card">
        <div className="card-top">
          <span className="card-title">☀️ Sunrise & Sunset</span>
        </div>
        <div className="sun-arc-wrapper">
          <div className="sun-arc-track">
            <div className="sun-progress-fill" style={{ width: `${sunProgress}%` }}></div>
            <div className="sun-indicator" style={{ left: `${sunProgress}%` }}>☀️</div>
          </div>
          <div className="sun-times">
            <div>
              <span className="sun-label">Sunrise</span>
              <span className="sun-val">{sunriseTime}</span>
            </div>
            <div>
              <span className="sun-label">Sunset</span>
              <span className="sun-val">{sunsetTime}</span>
            </div>
          </div>
        </div>
      </div>

      {/* CARD 2: WIND & DIRECTION */}
      <div className="g-metric-card">
        <div className="card-top">
          <span className="card-title">💨 Wind</span>
          <span className="card-tag">{getWindDirection(windDeg)}</span>
        </div>
        <div className="card-big-val">
          {windSpeed} <span className="val-unit">{speedSymbol}</span>
        </div>
        <div className="card-footer-text">
          Direction: {getWindDirection(windDeg)} ({windDeg ?? 0}°)
        </div>
      </div>

      {/* CARD 3: HUMIDITY & DEW POINT */}
      <div className="g-metric-card">
        <div className="card-top">
          <span className="card-title">💧 Humidity</span>
          <span className="card-tag">{humidity > 70 ? 'High' : humidity > 40 ? 'Comfortable' : 'Low'}</span>
        </div>
        <div className="card-big-val">
          {humidity}<span className="val-unit">%</span>
        </div>
        <div className="card-footer-text">
          The dew point is {dewPoint}{tempSymbol} right now.
        </div>
      </div>

      {/* CARD 4: UV INDEX */}
      <div className="g-metric-card">
        <div className="card-top">
          <span className="card-title">☀️ UV Index</span>
          <span className="card-tag">{uvStatus}</span>
        </div>
        <div className="card-big-val">
          {uvIndex} <span className="val-unit">/ 10</span>
        </div>
        <div className="card-footer-text">
          {uvIndex <= 2 ? 'Minimal sun protection required.' : 'Sun protection recommended.'}
        </div>
      </div>

      {/* CARD 5: PRESSURE */}
      <div className="g-metric-card">
        <div className="card-top">
          <span className="card-title">⏲️ Pressure</span>
        </div>
        <div className="card-big-val">
          {pressure} <span className="val-unit">hPa</span>
        </div>
        <div className="card-footer-text">
          {pressure > 1013 ? 'High pressure system.' : 'Normal atmospheric pressure.'}
        </div>
      </div>

      {/* CARD 6: VISIBILITY */}
      <div className="g-metric-card">
        <div className="card-top">
          <span className="card-title">👁️ Visibility</span>
        </div>
        <div className="card-big-val">
          {visibilityKm} <span className="val-unit">km</span>
        </div>
        <div className="card-footer-text">
          {Number(visibilityKm) >= 10 ? 'Clear view distance.' : 'Reduced visibility.'}
        </div>
      </div>
    </div>
  );
}
