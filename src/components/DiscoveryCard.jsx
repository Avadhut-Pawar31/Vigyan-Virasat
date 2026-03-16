import React, { useState } from 'react';

export default function DiscoveryCard({ plant: discovery }) {
  const [activeTab, setActiveTab] = useState('trad');
  const [imgError,  setImgError]  = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);

  const TAB_LABELS = {
    trad:     'Historical',
    benefits: 'Impact',
    science:  'Science',
  };

  return (
    <article
      className="plant-card reveal"
      data-search-name={discovery.id + ' ' + discovery.name.toLowerCase() + ' ' + discovery.latin.toLowerCase()}
      data-search-cat={discovery.category.join(' ')}
      data-search-latin={discovery.latin.toLowerCase()}
    >
      <div className={`card-img ${discovery.bg}`}>
        {discovery.imageUrl && !imgError ? (
          <>
            <img
              src={discovery.imageUrl}
              alt={`${discovery.name} — ${discovery.latin}`}
              className={`card-photo${imgLoaded ? ' loaded' : ''}`}
              onLoad={() => setImgLoaded(true)}
              onError={() => setImgError(true)}
              loading="lazy"
              draggable="false"
            />
            <div className="card-photo-overlay" />
          </>
        ) : (
          <span className="card-emoji" role="img" aria-label={discovery.name}>
            {discovery.emoji}
          </span>
        )}
        <div className="card-img-footer">
          <span className="card-latin">{discovery.latin}</span>
        </div>
        <span className={`card-badge ${discovery.badgeClass}`}>{discovery.badge}</span>
      </div>

      <div className="card-body">
        <h3 className="card-title">{discovery.name}</h3>
        <p className="card-subtitle">{discovery.subtitle}</p>
        <p className="card-desc">{discovery.desc}</p>

        <div className="card-tabs" role="tablist" aria-label={`${discovery.name} information tabs`}>
          {Object.entries(TAB_LABELS).map(([key, label]) => (
            <button
              key={key}
              role="tab"
              aria-selected={activeTab === key}
              className={`tab-btn${activeTab === key ? ' active' : ''}`}
              onClick={() => setActiveTab(key)}
            >
              {label}
            </button>
          ))}
        </div>

        <div
          className="tab-content"
          role="tabpanel"
          aria-label={`${discovery.name} ${TAB_LABELS[activeTab]}`}
        >
          <ul>
            {discovery.tabs[activeTab].map((item, i) => (
              <li key={i} dangerouslySetInnerHTML={{ __html: item }} />
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}
