import React from 'react';

const POPULAR_CITIES = ['London', 'New York', 'Tokyo', 'Mumbai', 'Paris', 'Sydney'];

export default function QuickChips({ onSelectCity, history = [], onClearHistory }) {
  const safeHistory = Array.isArray(history) ? history.filter((item) => typeof item === 'string') : [];

  return (
    <div className="quick-chips-container">
      <div className="popular-chips">
        <span className="chips-label">Popular:</span>
        <div className="chips-wrapper">
          {POPULAR_CITIES.map((c) => (
            <button key={c} className="chip-btn" onClick={() => onSelectCity(c)}>
              {c}
            </button>
          ))}
        </div>
      </div>

      {safeHistory.length > 0 && (
        <div className="history-chips">
          <div className="history-header">
            <span className="chips-label">Recent Searches:</span>
            <button className="clear-history-btn" onClick={onClearHistory}>
              Clear
            </button>
          </div>
          <div className="chips-wrapper">
            {safeHistory.map((c) => (
              <button
                key={c}
                className="chip-btn history-chip"
                onClick={() => onSelectCity(c)}
              >
                🕒 {c}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
