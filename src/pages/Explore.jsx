import React, { useState, useEffect } from 'react';
import DiscoveryFilter from '../components/DiscoveryFilter.jsx';
import DiscoveriesGrid from '../components/DiscoveriesGrid.jsx';

export default function Explore() {
  const [discoveries, setDiscoveries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  useEffect(() => {
    fetch('/api/plants')
      .then(res => {
        if (!res.ok) throw new Error('Network response was not ok');
        return res.json();
      })
      .then(data => {
        setDiscoveries(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const filteredDiscoveries = discoveries.filter(d => {
    const matchCat = activeCategory === 'all' || d.category.includes(activeCategory);
    if (!matchCat) return false;
    if (!searchQuery.trim()) return true;
    const query = searchQuery.toLowerCase().trim();
    const searchString = `${d.id} ${d.name} ${d.latin} ${d.category.join(' ')}`.toLowerCase();
    return searchString.includes(query);
  });

  useEffect(() => {
    if (loading) return;
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
      }),
      { threshold: 0.06 }
    );
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [filteredDiscoveries, loading]);

  if (loading) return <div className="container" style={{ padding: '100px 0', textAlign: 'center' }}>Loading Discoveries...</div>;
  if (error)   return <div className="container" style={{ padding: '100px 0', color: 'red' }}>Error: {error}</div>;

  return (
    <>
      {/* Search Section */}
      <div className="search-section">
        <div className="container">
          <div className="search-box">
            <span className="search-icon" aria-hidden="true">🔍</span>
            <input
              type="text"
              placeholder="Search — Zero, Raman, Sushruta, Aryabhata…"
              aria-label="Search Indian scientific discoveries"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button
                className="search-clear"
                aria-label="Clear search"
                onClick={() => setSearchQuery('')}
                style={{ display: 'block' }}
              >
                ✕
              </button>
            )}
          </div>
          <p className="search-msg" aria-live="polite">
            {searchQuery && filteredDiscoveries.length > 0 ? `Found ${filteredDiscoveries.length} result(s)` : ''}
          </p>
        </div>
      </div>

      <section id="plants" className="section plants-section" style={{ paddingTop: '2rem' }}>
        <div className="container">
          <div className="section-header reveal">
            <div className="section-label">Explore</div>
            <h2 className="section-title">Scientific Discoveries of India</h2>
            <p className="section-sub">From zero to quantum physics — each discovery a universe of history, ingenuity, and enduring global impact.</p>
          </div>

          <DiscoveryFilter activeCategory={activeCategory} onFilterChange={setActiveCategory} />
          <DiscoveriesGrid discoveries={filteredDiscoveries} />

          {filteredDiscoveries.length === 0 && (
            <p className="no-results" style={{ display: 'block' }}>
              No discoveries match your search. Try "Zero", "Raman" or "Sushruta".
            </p>
          )}
        </div>
      </section>
    </>
  );
}
