import React from 'react'
import './App.css'
const API_KEY = 'f852286002fc6f6bfe18cf89a357df5e'

export default function App() {
  const [city, setCity] = React.useState('')
  const [weather, setWeather] = React.useState(null);
  const [error, setError] = React.useState("");

  
  const getWeather = async () => {
    if (!city) {
      setError('Please enter a city name');
      return;
    }
    try {
      setError('');
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      if (!response.ok) {
        throw new Error('City not found');
      }
      const data = await response.json();
      setWeather(data);

    } catch (err) {
      setError(err.message);
      setWeather(null);
    }
  };
  return (
    <div className='app'>
      <div className='header'>
        <h1>Wheather App 🌤️⚡️</h1>
      </div>
      <div className='section'>
        <h2>Check the Weather of Your City</h2>
      </div>
      <div className='search'>
        <input
          type='text'
          placeholder='Enter city name'
          value={city}
          onChange={(e) => setCity(e.target.value)} required 
        />
        <button type='submit' placeholder='Submit' onClick={getWeather}>Get Weather</button>
      </div>
      {error && <p className='error'>{error}</p>}
      <div className={`weather-card ${weather?.weather[0].main.toLowerCase()}`}>
        {weather && (
          <div>
            <h3>Weather in {weather.name}, {weather.sys.country}</h3>
            <p>Temperature: {weather.main.temp} °C</p>
            <p>Humidity: {weather.main.humidity} %</p>
            <p>Condition: {weather.weather[0].description}</p>
            <p>Wind Speed: {weather.wind.speed} m/s</p>
            <p>Pressure: {weather.main.pressure} hPa</p>
            <p>Visibility: {weather.visibility} meters</p>
            <p>Sunrise: {new Date(weather.sys.sunrise * 1000).toLocaleTimeString()}</p>
            <p>Sunset: {new Date(weather.sys.sunset * 1000).toLocaleTimeString()}</p>
          </div>
        )}
        </div>
        <div className='footer'>
        <p>© 2026 Weather App. All rights reserved. -@Hardiik</p>
      </div>
    </div>
  )
}

