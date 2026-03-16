import React, { useState, useEffect } from 'react';

export default function DiscoveryTicker() {
  const [discoveries, setDiscoveries] = useState([]);

  useEffect(() => {
    fetch('/api/plants')
      .then(res => res.json())
      .then(data => setDiscoveries(data))
      .catch(err => console.error("Failed to fetch ticker data", err));
  }, []);

  if (discoveries.length === 0) return null;

  const tickerItems = [...discoveries, ...discoveries, ...discoveries];

  return (
    <div className="plant-ticker" aria-hidden="true">
      <div className="ticker-track">
        {tickerItems.map((d, i) => (
          <span key={i} className="ticker-item">
            <span className="ticker-emoji">{d.emoji}</span>
            {d.name}
          </span>
        ))}
      </div>
    </div>
  );
}
