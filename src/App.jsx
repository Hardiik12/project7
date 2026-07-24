import React, { useState, useEffect, useCallback, useRef } from 'react';
import './App.css';
import HourlyTimeline from './components/HourlyTimeline';
import GoogleMetricsGrid from './components/GoogleMetricsGrid';
import ForecastCard from './components/ForecastCard';
import QuickChips from './components/QuickChips';
import {
  findClosestCity,
  getAutocompleteSuggestions,
} from './utils/spellingCorrector';

const API_KEY =
  import.meta.env.VITE_OPENWEATHER_API_KEY ||
  'f852286002fc6f6bfe18cf89a357df5e';

export default function App() {
  const [city, setCity] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [spellingSuggestion, setSpellingSuggestion] = useState(null);

  const [activeQuery, setActiveQuery] = useState('London');
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [unit, setUnit] = useState('metric'); // 'metric' (°C) or 'imperial' (°F)
  const [activeTab, setActiveTab] = useState('temperature'); // 'temperature' | 'precipitation' | 'wind' | 'humidity'
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [history, setHistory] = useState(() => {
    try {
      const saved = localStorage.getItem('skypulse_search_history');
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed.filter((item) => typeof item === 'string') : [];
    } catch {
      return [];
    }
  });

  const searchBoxRef = useRef(null);

  const saveToHistory = (cityName) => {
    if (!cityName || typeof cityName !== 'string') return;
    setHistory((prev) => {
      const currentList = Array.isArray(prev) ? prev : [];
      const filtered = currentList.filter(
        (item) => typeof item === 'string' && item.toLowerCase() !== cityName.toLowerCase()
      );
      const updated = [cityName, ...filtered].slice(0, 5);
      try {
        localStorage.setItem('skypulse_search_history', JSON.stringify(updated));
      } catch (e) {
        console.warn('Could not save history to localStorage:', e);
      }
      return updated;
    });
  };

  const clearHistory = () => {
    setHistory([]);
    try {
      localStorage.removeItem('skypulse_search_history');
    } catch {
      // ignore
    }
  };

  const fetchWeatherData = useCallback(
    async (query, targetUnit, isCoords = false) => {
      const selectedUnit = targetUnit || unit || 'metric';
      setLoading(true);
      setError('');
      setSpellingSuggestion(null);

      try {
        let weatherUrl = '';
        let forecastUrl = '';

        if (isCoords) {
          const { lat, lon } = query;
          weatherUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=${selectedUnit}`;
          forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=${selectedUnit}`;
        } else {
          weatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
            query
          )}&appid=${API_KEY}&units=${selectedUnit}`;
          forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(
            query
          )}&appid=${API_KEY}&units=${selectedUnit}`;
        }

        const [weatherRes, forecastRes] = await Promise.all([
          fetch(weatherUrl),
          fetch(forecastUrl),
        ]);

        if (!weatherRes.ok) {
          if (weatherRes.status === 404) {
            if (typeof query === 'string') {
              const closest = findClosestCity(query);
              if (closest) {
                setSpellingSuggestion(closest);
              }
            }
            throw new Error(`City "${typeof query === 'string' ? query : 'location'}" not found.`);
          }
          throw new Error('Failed to fetch weather data.');
        }

        const weatherData = await weatherRes.json();
        const forecastData = forecastRes.ok ? await forecastRes.json() : null;

        setWeather(weatherData);
        setForecast(forecastData);
        if (weatherData.name) {
          setActiveQuery(weatherData.name);
          saveToHistory(weatherData.name);
        }
      } catch (err) {
        setError(err.message || 'An error occurred while fetching weather.');
        setWeather(null);
        setForecast(null);
      } finally {
        setLoading(false);
      }
    },
    [unit]
  );

  // Initial load
  useEffect(() => {
    fetchWeatherData('London', unit);
  }, []);

  // Handle typing in input with live autocomplete suggestions
  const handleInputChange = (e) => {
    const val = e.target.value;
    setCity(val);
    if (val.trim().length > 0) {
      const matches = getAutocompleteSuggestions(val);
      setSuggestions(matches);
      setShowDropdown(matches.length > 0);
    } else {
      setSuggestions([]);
      setShowDropdown(false);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setShowDropdown(false);
    if (!city.trim()) {
      setError('Please enter a city name');
      return;
    }
    fetchWeatherData(city.trim(), unit);
    setCity('');
  };

  const handleSelectCity = (selectedCity) => {
    setCity('');
    setSuggestions([]);
    setShowDropdown(false);
    fetchWeatherData(selectedCity, unit);
  };

  const handleUnitToggle = (newUnit) => {
    if (newUnit === unit) return;
    setUnit(newUnit);
    if (activeQuery) {
      fetchWeatherData(activeQuery, newUnit);
    }
  };

  const handleUseLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.');
      return;
    }

    setLoading(true);
    setError('');

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const coords = {
          lat: position.coords.latitude,
          lon: position.coords.longitude,
        };
        fetchWeatherData(coords, unit, true);
      },
      () => {
        setLoading(false);
        setError('Location permission denied or unavailable.');
      }
    );
  };

  // Close autocomplete dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const weatherCondition =
    weather?.weather?.[0]?.main?.toLowerCase() || 'default';

  return (
    <div className={`app condition-${weatherCondition}`}>
      <div className="container google-weather-layout">
        {/* HEADER */}
        <header className="header">
          <div className="logo-area">
            <h1>SkyPulse Weather 🌤️</h1>
            <p className="subtitle">Interactive Real-Time & Hourly Weather Dashboard</p>
          </div>

          <div className="controls-area">
            {/* UNIT TOGGLE */}
            <div className="unit-toggle">
              <button
                className={`unit-btn ${unit === 'metric' ? 'active' : ''}`}
                onClick={() => handleUnitToggle('metric')}
              >
                °C
              </button>
              <button
                className={`unit-btn ${unit === 'imperial' ? 'active' : ''}`}
                onClick={() => handleUnitToggle('imperial')}
              >
                °F
              </button>
            </div>

            {/* GEOLOCATION BUTTON */}
            <button
              className="location-btn"
              onClick={handleUseLocation}
              title="Use Current Location"
            >
              📍 Nearby
            </button>
          </div>
        </header>

        {/* SEARCH FORM WITH AUTOCOMPLETE */}
        <div className="search-container" ref={searchBoxRef}>
          <form className="search-form" onSubmit={handleSearchSubmit}>
            <input
              type="text"
              placeholder="Search city (e.g. Tokyo, London, Paris)..."
              value={city}
              onChange={handleInputChange}
              onFocus={() => {
                if (suggestions.length > 0) setShowDropdown(true);
              }}
            />
            <button type="submit" className="search-btn">
              Search
            </button>
          </form>

          {/* AUTOCOMPLETE DROPDOWN */}
          {showDropdown && suggestions.length > 0 && (
            <ul className="autocomplete-dropdown">
              {suggestions.map((item, index) => (
                <li
                  key={index}
                  onClick={() => handleSelectCity(item)}
                  className="autocomplete-item"
                >
                  📍 {item}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* QUICK CITY CHIPS & HISTORY */}
        <QuickChips
          onSelectCity={handleSelectCity}
          history={history}
          onClearHistory={clearHistory}
        />

        {/* ERROR NOTIFICATION & SPELLING CORRECTION BANNER */}
        {error && (
          <div className="error-badge">
            <p>⚠️ {error}</p>
            {spellingSuggestion && (
              <div className="spelling-suggestion-banner">
                <span>Did you mean <strong>{spellingSuggestion}</strong>?</span>
                <button
                  className="suggestion-btn"
                  onClick={() => handleSelectCity(spellingSuggestion)}
                >
                  Search {spellingSuggestion}
                </button>
              </div>
            )}
          </div>
        )}

        {/* LOADING SPINNER */}
        {loading && (
          <div className="loading-card">
            <div className="spinner"></div>
            <p>Loading weather insights...</p>
          </div>
        )}

        {/* MAIN GOOGLE WEATHER DASHBOARD CONTENT */}
        {!loading && weather && (
          <main className="main-content">
            {/* HERO WEATHER CARD */}
            <section className="google-hero-card">
              <div className="hero-top-info">
                <div>
                  <h2 className="location-name">
                    {weather.name}{weather.sys?.country ? `, ${weather.sys.country}` : ''}
                  </h2>
                  <p className="condition-text">
                    {weather.weather?.[0]?.description ?? 'Clear'}
                  </p>
                </div>
                <div className="hero-high-low">
                  <span>H: {weather.main?.temp_max != null ? Math.round(weather.main.temp_max) : 0}°</span>
                  <span>L: {weather.main?.temp_min != null ? Math.round(weather.main.temp_min) : 0}°</span>
                </div>
              </div>

              <div className="hero-temp-row">
                <img
                  src={`https://openweathermap.org/img/wn/${weather.weather?.[0]?.icon || '01d'}@4x.png`}
                  alt={weather.weather?.[0]?.description ?? 'Weather Icon'}
                  className="hero-weather-icon"
                />
                <div className="hero-temp-wrapper">
                  <span className="hero-temp-number">
                    {weather.main?.temp != null ? Math.round(weather.main.temp) : 0}
                  </span>
                  <span className="hero-temp-unit">
                    {unit === 'metric' ? '°C' : '°F'}
                  </span>
                </div>
              </div>

              {/* GOOGLE WEATHER INTERACTIVE METRIC TABS */}
              <div className="google-tabs-bar">
                <button
                  className={`tab-btn ${activeTab === 'temperature' ? 'active' : ''}`}
                  onClick={() => setActiveTab('temperature')}
                >
                  🌡️ Temperature
                </button>
                <button
                  className={`tab-btn ${activeTab === 'precipitation' ? 'active' : ''}`}
                  onClick={() => setActiveTab('precipitation')}
                >
                  🌧️ Precipitation
                </button>
                <button
                  className={`tab-btn ${activeTab === 'wind' ? 'active' : ''}`}
                  onClick={() => setActiveTab('wind')}
                >
                  💨 Wind
                </button>
                <button
                  className={`tab-btn ${activeTab === 'humidity' ? 'active' : ''}`}
                  onClick={() => setActiveTab('humidity')}
                >
                  💧 Humidity
                </button>
              </div>

              {/* HOURLY TIMELINE SLIDER */}
              {forecast && (
                <HourlyTimeline
                  forecastData={forecast}
                  activeTab={activeTab}
                  unit={unit}
                />
              )}
            </section>

            {/* GOOGLE METRICS GRID (AQI / UV / Sun Arc / Wind / Dew Point) */}
            <GoogleMetricsGrid weather={weather} unit={unit} />

            {/* 5-DAY FORECAST WITH RANGE BARS */}
            {forecast && <ForecastCard forecastData={forecast} unit={unit} />}
          </main>
        )}

        {/* FOOTER */}
        <footer className="footer">
          <p>
            Powered by <strong>OpenWeatherMap API</strong> | Designed in <strong>Google Weather</strong> style with <strong>React 19</strong>
          </p>
          <p className="copyright">
            © {new Date().getFullYear()} SkyPulse Weather. Created by{' '}
            <a
              href="https://github.com/Hardiik12"
              target="_blank"
              rel="noopener noreferrer"
            >
              Hardiik
            </a>
          </p>
        </footer>
      </div>
    </div>
  );
}
