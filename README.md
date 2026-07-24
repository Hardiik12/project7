# SkyPulse 🌤️ - Real-Time Weather & 5-Day Forecast Dashboard

![React](https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react)
![Vite](https://img.shields.io/badge/Vite-7.2-purple?style=for-the-badge&logo=vite)
![OpenWeather](https://img.shields.io/badge/API-OpenWeatherMap-orange?style=for-the-badge)
![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-brightgreen?style=for-the-badge&logo=github)

🌐 **Live Web Application:** [https://hardiik12.github.io/WeatherApp/](https://hardiik12.github.io/WeatherApp/)

**SkyPulse** is a high-performance, responsive weather application and 5-day meteorological forecast dashboard built with **React 19** and **Vite**. It delivers real-time weather metrics, location-aware detection, unit switching (°C / °F), quick search history, and an adaptive glassmorphic user interface that changes dynamically based on weather conditions.

---

## 🌟 Key Features

* 🌡️ **Real-Time Weather Metrics:** Instant retrieval of current temperature, feels-like index, humidity, wind speed, pressure, visibility, cloud coverage, and local sunrise/sunset times.
* 🔤 **Smart Spelling Corrector & Autocomplete:** Integrated **Levenshtein Distance fuzzy-matching algorithm** to detect misspelled city searches (e.g., `londn` -> `Did you mean London?`) with 1-click correction and real-time autocomplete suggestions.
* 📅 **5-Day Extended Forecast:** Visual daily weather breakdown featuring high/low temperature ranges, condition descriptions, and official weather condition icons.
* 📍 **Geolocation Detection:** One-click location auto-detection powered by HTML5 `navigator.geolocation` for instant nearby weather metrics.
* 🔄 **Seamless Unit Conversion (°C / °F):** Instant toggle between Metric (°C, m/s) and Imperial (°F, mph) measurement units with real-time API re-fetching.
* 🕒 **Search History & Quick Chips:** Popular city presets (London, New York, Tokyo, Mumbai, Paris, Sydney) and persistent recent search history backed by `localStorage`.
* 🎨 **Dynamic Glassmorphic UI:** Ambient glassmorphism interface with CSS3 `backdrop-filter` and dynamic gradient themes that adapt based on weather states (*Clear, Clouds, Rain, Snow, Thunderstorm, Mist*).
* 📱 **Fully Responsive Layout:** Optimized mobile-first design with fluid flexbox and CSS grid layouts.

---

## 🛠️ Tech Stack & Architecture

* **Frontend Library:** React 19
* **Build System & Dev Server:** Vite 7.2
* **Styling & Design System:** Vanilla CSS3 (Glassmorphism, Flexbox, CSS Grid, Dynamic Themes)
* **API Ingestion:** OpenWeatherMap REST API (`/weather` & `/forecast` endpoints)
* **State & Data Persistence:** React Hooks (`useState`, `useEffect`, `useCallback`) & HTML5 `localStorage`
* **Deployment:** GitHub Pages via `gh-pages`

---

## 📁 Directory Structure

```
WeatherApp/
├── public/                     # Static assets and icons
├── src/
│   ├── assets/                 # App images and vector assets
│   ├── components/             # Modular UI components
│   │   ├── WeatherDetails.jsx  # Metrics grid (Humidity, Wind, Pressure, Sunrise, Sunset)
│   │   ├── ForecastCard.jsx    # 5-Day daily weather forecast cards
│   │   └── QuickChips.jsx      # Popular city presets & local storage search history
│   ├── App.jsx                 # Core application state & OpenWeather API controller
│   ├── App.css                 # Glassmorphic design system & dynamic weather themes
│   ├── index.css               # Global typography & reset CSS
│   └── main.jsx                # React application DOM entry point
├── .env.example                # OpenWeatherMap API key environment variable template
├── index.html                  # HTML5 application shell & title
├── package.json                # Project dependencies, scripts, and gh-pages config
├── vite.config.js              # Vite configuration
└── README.md                   # Project documentation
```

---

## 🚀 Getting Started & Local Setup

### Prerequisites
* **Node.js:** `v18.0.0` or higher
* **npm:** `v9.0.0` or higher
* **OpenWeatherMap API Key:** Free key available at [openweathermap.org](https://openweathermap.org/api)

### Installation & Run

1. **Clone the Repository:**
   ```bash
   git clone https://github.com/Hardiik12/WeatherApp.git
   cd WeatherApp
   ```

2. **Install Dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables (Optional):**
   Copy `.env.example` to `.env` and insert your OpenWeatherMap API Key:
   ```bash
   cp .env.example .env
   ```
   *Note: A default fallback key is provided for instant testing out-of-the-box.*

4. **Launch Development Server:**
   ```bash
   npm run dev
   ```
   Open your browser at `http://localhost:5173`.

5. **Build for Production:**
   ```bash
   npm run build
   ```

---

## 🌐 Deployment to GitHub Pages

Deploying updates to GitHub Pages is automated via the deployment script:

```bash
npm run deploy
```

---

## 📝 Resume Bullet Points

If you are showcasing **SkyPulse** on your resume or portfolio, here are tailored bullet points for **Software Engineering** and **Frontend Developer** positions:

> * **SkyPulse Weather Dashboard (React 19, Vite, JavaScript, OpenWeather API)**
>   * Engineered a responsive real-time weather dashboard using **React 19** and **Vite**, processing meteorological data for 200,000+ cities with sub-second API responses.
>   * Implemented a custom **Levenshtein Distance spelling corrector** and auto-suggestion engine to handle misspelled queries with 1-click "Did you mean?" corrections.
>   * Integrated **HTML5 Geolocation API** and OpenWeather REST endpoints (`/weather` & `/forecast`) to deliver location-aware metrics and 5-day daily forecasts.
>   * Designed a dynamic **Glassmorphic UI design system** with CSS3 `backdrop-filter` and state-driven color gradients that adapt based on active weather conditions.
>   * Implemented persistent state management using React Hooks and **localStorage** to store recent search history and unit preferences (°C / °F).
>   * Automated CI/CD deployment pipeline to **GitHub Pages** using `gh-pages` and Vite build optimization.

---

## 📜 License

This project is open-source and available under the [MIT License](LICENSE).

---

Developed with ❤️ by **[Hardiik](https://github.com/Hardiik12)**
