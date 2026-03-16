import React from 'react';

export default function DiscoveryFilter({ activeCategory, onFilterChange }) {
  const CATEGORIES = [
    { key: 'all',         label: '🔬 All Discoveries' },
    { key: 'mathematics', label: '🔢 Mathematics' },
    { key: 'physics',     label: '⚛️ Physics' },
    { key: 'medicine',    label: '🏥 Medicine' },
    { key: 'astronomy',   label: '🌌 Astronomy' },
    { key: 'engineering', label: '⚙️ Engineering' },
  ];

  function handleClick(cat) {
    onFilterChange(cat);
    setTimeout(() => {
      document.querySelectorAll('.plant-card.reveal:not(.visible)').forEach(el => {
        el.classList.add('visible');
      });
    }, 50);
  }

  return (
    <div className="plant-filter" role="group" aria-label="Filter discoveries by category">
      {CATEGORIES.map(({ key, label }) => (
        <button
          key={key}
          className={`filter-btn ${activeCategory === key ? ' active' : ''}`}
          onClick={() => handleClick(key)}
          aria-pressed={activeCategory === key}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
