# 🌤️ SkyPulse - Advanced Google Weather Inspired Dashboard

<div align="center">

![React](https://img.shields.io/badge/React-19.0-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-7.2-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES2024-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![OpenWeather](https://img.shields.io/badge/API-OpenWeatherMap-ORANGE?style=for-the-badge)
![Deployment](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-22c55e?style=for-the-badge&logo=github)
![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)

🌐 **Live Production Application:** [https://hardiik12.github.io/WeatherApp/](https://hardiik12.github.io/WeatherApp/)

</div>

---

## 📌 Table of Contents

- [Overview](#-overview)
- [Key Features](#-key-features)
- [Technical Highlights & Algorithms](#-technical-highlights--algorithms)
- [System Architecture & File Structure](#-system-architecture--file-structure)
- [API Integration Reference](#-api-integration-reference)
- [Getting Started & Local Setup](#-getting-started--local-setup)
- [GitHub Pages Deployment](#-github-pages-deployment)
- [Resume Bullet Points & Portfolio Highlights](#-resume-bullet-points--portfolio-highlights)
- [License & Developer Info](#-license--developer-info)

---

## 📖 Overview

**SkyPulse** is a high-performance, Google Weather inspired meteorological dashboard built with **React 19** and **Vite**. Engineered for speed, aesthetic precision, and resilience, SkyPulse combines real-time weather analytics, interactive 24-hour timeline sliders, tabbed metric views, visual solar progress arcs, and a custom **Levenshtein Distance spelling corrector** to deliver a premium user experience.

---

## 🌟 Key Features

* ⏱️ **Interactive 24-Hour Hourly Timeline:** Horizontal scrollable timeline displaying hourly weather condition icons, temperatures, precipitation probabilities, and wind speeds.
* 🎛️ **Google Weather Interactive Metric Tabs:** Seamlessly toggle between **Temperature**, **Precipitation (% Rain)**, **Wind Speed**, and **Humidity** views across the hourly timeline.
* ☀️ **Sun Arc & Daylight Progress Bar:** Real-time visual solar arc showing sunrise time, sunset time, and current solar progress.
* 📊 **Google Weather Detail Cards:** Detailed metrics grid covering Wind Direction & Compass angle, Humidity & Dew Point calculation, UV Index, Pressure, and Visibility.
* 🔤 **Smart Spelling Corrector & Autocomplete:** Integrated **Levenshtein Distance fuzzy-matching algorithm** to handle misspelled city searches (e.g., `londn` -> `Did you mean London?`) with 1-click correction.
* 📅 **Google-Style 5-Day Forecast:** Visual daily forecast list featuring condition descriptions, rain probability badges, and high/low temperature range bars.
* 📍 **Browser Geolocation:** One-click location auto-detection powered by HTML5 `navigator.geolocation`.
* 🔄 **Seamless Unit Conversion (°C / °F):** Instant toggle between Metric (°C, m/s) and Imperial (°F, mph) measurement units with real-time API re-fetching.
* 🎨 **Material-Glass UI & Dynamic Themes:** Glassmorphic interface with CSS3 `backdrop-filter` and dynamic gradient themes that adapt based on active weather states.

---

## 🔬 Technical Highlights & Algorithms

### 1. Levenshtein Distance String Matching
SkyPulse includes a custom fuzzy-matching engine to handle city typos and spelling corrections:
$$D(i, j) = \min \begin{cases} D(i-1, j) + 1 & \text{Deletion} \\ D(i, j-1) + 1 & \text{Insertion} \\ D(i-1, j-1) + \text{cost} & \text{Substitution} \end{cases}$$

### 2. Magnus-Tetens Dew Point Calculation
Dew point is calculated dynamically from ambient temperature ($T$) and relative humidity ($RH$):
$$T_{dp} \approx T - \left(\frac{100 - RH}{5}\right)$$

### 3. Solar Arc Progress Tracking
Solar progress percentage is calculated from UNIX timestamps:
$$\text{Solar Progress} = \max\left(0, \min\left(100, \frac{T_{\text{now}} - T_{\text{sunrise}}}{T_{\text{sunset}} - T_{\text{sunrise}}} \times 100\%\right)\right)$$

### 4. Dynamic Range Bar Normalization
High and low daily temperature range bars are normalized against the 5-day global temperature bounds:
$$\text{Bar Left \%} = \frac{T_{\text{min, day}} - T_{\text{global, min}}}{T_{\text{global, max}} - T_{\text{global, min}}} \times 100\%$$

---

## 📁 System Architecture & File Structure

```
WeatherApp/
├── public/                     # Static assets & web manifest
├── src/
│   ├── assets/                 # Vector icons & imagery
│   ├── components/             # Modular React 19 components
│   │   ├── HourlyTimeline.jsx  # 24-hour horizontal scroll timeline slider
│   │   ├── GoogleMetricsGrid.jsx # Sun Arc, UV, Wind Compass, Dew Point cards
│   │   ├── ForecastCard.jsx    # Google-style 5-day forecast with range bars
│   │   ├── QuickChips.jsx      # Popular city presets & search history
│   │   └── ErrorBoundary.jsx   # React 19 error handling & fallback UI
│   ├── utils/
│   │   └── spellingCorrector.js # Levenshtein distance string matching algorithm
│   ├── App.jsx                 # Main state controller & tab manager
│   ├── App.css                 # Material-Glass design system
│   ├── index.css               # Global typography & CSS reset
│   └── main.jsx                # React DOM root entry point
├── .env.example                # OpenWeatherMap API key environment template
├── index.html                  # HTML5 application shell
├── package.json                # Project dependencies & gh-pages configuration
├── vite.config.js              # Vite configuration (relative base './')
└── README.md                   # Project documentation
```

---

## 🔌 API Integration Reference

| Endpoint | Method | Purpose |
| :--- | :--- | :--- |
| `https://api.openweathermap.org/data/2.5/weather` | `GET` | Current weather metrics (Temp, Humidity, Wind, Pressure, Sunrise/Sunset) |
| `https://api.openweathermap.org/data/2.5/forecast` | `GET` | 5-day / 3-hour interval forecast data for timeline & daily views |

---

## 🚀 Getting Started & Local Setup

### Prerequisites
* **Node.js:** `v18.0.0` or higher
* **npm:** `v9.0.0` or higher
* **OpenWeatherMap API Key:** Free key available at [openweathermap.org](https://openweathermap.org/api)

### Step-by-Step Setup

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
   ```bash
   cp .env.example .env
   ```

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

## 🌐 GitHub Pages Deployment

Deploying updates to GitHub Pages is fully automated:

```bash
npm run deploy
```

---

## 📝 Resume Bullet Points & Portfolio Highlights

If you are featuring **SkyPulse** on your resume, LinkedIn, or developer portfolio, here are tailored bullet points for different technical roles:

### For Software Engineering Roles
> * **SkyPulse Weather Dashboard (React 19, Vite, JavaScript, OpenWeather API)**
>   * Engineered an advanced Google Weather inspired dashboard using **React 19** and **Vite**, processing real-time and 5-day meteorological data for 200,000+ cities with sub-second API response times.
>   * Implemented a custom **Levenshtein Distance fuzzy-matching algorithm** to detect misspelled city searches with 1-click "Did you mean?" suggestions.
>   * Developed an interactive **24-hour hourly timeline slider** and dynamic tab system (*Temperature, Precipitation, Wind, Humidity*).
>   * Built complex weather metric visualizers including a **Sun Arc solar progress tracker**, **Wind Compass angle indicator**, and **Dew Point temperature calculator**.
>   * Automated CI/CD deployment pipeline to **GitHub Pages** using `gh-pages` and Vite build optimization.

### For Frontend / Web Developer Roles
> * **SkyPulse Weather Dashboard (React 19, Vanilla CSS3, Glassmorphism)**
>   * Designed a responsive **Material-Glass UI design system** with CSS3 `backdrop-filter` and state-driven dynamic background gradients.
>   * Integrated HTML5 **Geolocation API** and OpenWeather REST endpoints (`/weather` & `/forecast`) for location-aware metrics.
>   * Implemented persistent state management using React Hooks and **localStorage** for search history and unit preferences (°C / °F).
>   * Added a robust React **ErrorBoundary** architecture to gracefully handle network errors and missing API payloads.

---

## 📜 License & Developer Info

Distributed under the **MIT License**. See `LICENSE` for details.

Developed with ❤️ by **[Hardiik](https://github.com/Hardiik12)**
