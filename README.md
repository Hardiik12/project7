# SkyPulse 🌤️ - Advanced Google Weather Inspired Dashboard

![React](https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react)
![Vite](https://img.shields.io/badge/Vite-7.2-purple?style=for-the-badge&logo=vite)
![OpenWeather](https://img.shields.io/badge/API-OpenWeatherMap-orange?style=for-the-badge)
![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-brightgreen?style=for-the-badge&logo=github)

🌐 **Live Web Application:** [https://hardiik12.github.io/WeatherApp/](https://hardiik12.github.io/WeatherApp/)

**SkyPulse** is an advanced Google Weather inspired meteorological dashboard built with **React 19** and **Vite**. It features an interactive **24-Hour Hourly Timeline**, **Tabbed Weather Metrics** (*Temperature, Precipitation, Wind, Humidity*), **Sun Arc Daylight Tracking**, **UV Index & Dew Point Cards**, **Levenshtein Distance Spelling Corrector**, and a responsive Material-Glass UI design system.

---

## 🌟 Key Features

* ⏱️ **Interactive 24-Hour Hourly Timeline:** Horizontal scrollable timeline displaying hourly weather condition icons, temperatures, precipitation probabilities, and wind speeds.
* 🎛️ **Google Weather Interactive Tabs:** Seamlessly toggle between **Temperature**, **Precipitation (% Rain)**, **Wind Speed**, and **Humidity** views across the hourly timeline.
* ☀️ **Sun Arc & Daylight Progress Bar:** Real-time visual solar arc showing sunrise time, sunset time, and current solar progress.
* 📊 **Google Weather Detail Cards:** Detailed metrics grid covering Wind Direction & Compass angle, Humidity & Dew Point calculation, UV Index, Pressure, and Visibility.
* 🔤 **Smart Spelling Corrector & Autocomplete:** Integrated **Levenshtein Distance fuzzy-matching algorithm** to handle misspelled city searches (e.g., `londn` -> `Did you mean London?`) with 1-click correction.
* 📅 **Google-Style 5-Day Forecast:** Visual daily forecast list featuring condition descriptions, rain probability badges, and high/low temperature range bars.
* 📍 **Browser Geolocation:** One-click location auto-detection powered by HTML5 `navigator.geolocation`.
* 🔄 **Seamless Unit Conversion (°C / °F):** Instant toggle between Metric (°C, m/s) and Imperial (°F, mph) measurement units with real-time API re-fetching.
* 🎨 **Material-Glass UI & Dynamic Themes:** Glassmorphic interface with CSS3 `backdrop-filter` and dynamic gradient themes that adapt based on active weather states.

---

## 🛠️ Tech Stack & Architecture

* **Frontend Framework:** React 19
* **Build Tool:** Vite 7.2
* **Styling & Design System:** Vanilla CSS3 (Glassmorphism, Flexbox, CSS Grid, Material Tabs, Range Bars)
* **Algorithms:** Levenshtein Distance Edit Matrix, Magnus Dew Point Calculation, Solar Arc Progress Interpolation
* **API Ingestion:** OpenWeatherMap REST API (`/weather` & `/forecast` endpoints)
* **State & Persistence:** React Hooks (`useState`, `useEffect`, `useCallback`, `useRef`) & HTML5 `localStorage`
* **Deployment:** GitHub Pages via `gh-pages`

---

## 📁 Directory Structure

```
WeatherApp/
├── public/                     # Static assets and icons
├── src/
│   ├── assets/                 # App images and vector assets
│   ├── components/             # Modular UI components
│   │   ├── HourlyTimeline.jsx  # 24-hour horizontal scroll timeline slider
│   │   ├── GoogleMetricsGrid.jsx # Sun Arc, UV, Wind Compass, Dew Point cards
│   │   ├── ForecastCard.jsx    # Google-style 5-day forecast with range bars
│   │   ├── QuickChips.jsx      # Popular city presets & search history
│   │   └── ErrorBoundary.jsx   # React 19 error handling & recovery UI
│   ├── utils/
│   │   └── spellingCorrector.js # Levenshtein distance string similarity algorithm
│   ├── App.jsx                 # Main state controller & tab manager
│   ├── App.css                 # Material-Glass design system
│   ├── index.css               # Global typography & reset CSS
│   └── main.jsx                # React DOM entry point
├── .env.example                # OpenWeatherMap API key environment template
├── index.html                  # HTML5 application shell
├── package.json                # Project dependencies and gh-pages config
├── vite.config.js              # Vite configuration (relative base './')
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

3. **Launch Development Server:**
   ```bash
   npm run dev
   ```
   Open your browser at `http://localhost:5173`.

4. **Build for Production:**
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

> * **SkyPulse Google Weather Dashboard (React 19, Vite, JavaScript, OpenWeather API)**
>   * Engineered an advanced Google Weather inspired dashboard using **React 19** and **Vite**, processing real-time and 5-day meteorological data for 200,000+ cities with sub-second response times.
>   * Developed an interactive **24-hour hourly timeline slider** and dynamic tab system (*Temperature, Precipitation, Wind, Humidity*).
>   * Implemented a custom **Levenshtein Distance fuzzy-matching algorithm** to detect misspelled city searches with 1-click "Did you mean?" corrections.
>   * Built complex weather metric visualizers including a **Sun Arc solar progress tracker**, **Wind Compass angle indicator**, and **Dew Point temperature calculator**.
>   * Designed a high-end **Material-Glass UI design system** with CSS3 `backdrop-filter` and state-driven color gradients.
>   * Automated CI/CD deployment pipeline to **GitHub Pages** using `gh-pages` and Vite build optimization.

---

## 📜 License

This project is open-source and available under the [MIT License](LICENSE).

---

Developed with ❤️ by **[Hardiik](https://github.com/Hardiik12)**
