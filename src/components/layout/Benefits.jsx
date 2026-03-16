import React from 'react';

export default function Benefits() {
  return (
    <section id="benefits" className="section benefits-section">
      <div className="container">
        <div className="section-header reveal">
          <div className="section-label">Why It Matters</div>
          <h2 className="section-title">India's Scientific Legacy</h2>
          <p className="section-sub">India's contributions to science are not footnotes — they are the foundations on which modern civilisation was built.</p>
        </div>
        <div className="benefits-grid">
          <div className="benefit-card reveal"><div className="benefit-icon">🔢</div><h3>Mathematics</h3><p>Zero, the decimal system, binary numbers, calculus, and the Fibonacci sequence — all originated in India, enabling every branch of modern science and technology.</p></div>
          <div className="benefit-card reveal"><div className="benefit-icon">⚛️</div><h3>Physics</h3><p>From Kanada's atomic theory (600 BCE) to the Raman Effect and Bose-Einstein Statistics — Indian physicists shaped our understanding of matter and energy at every scale.</p></div>
          <div className="benefit-card reveal"><div className="benefit-icon">🏥</div><h3>Medicine</h3><p>Sushruta's surgery, India's variolation practice, and yoga's clinical benefits — Indian medicine pioneered systematic healthcare millennia before modern institutions.</p></div>
          <div className="benefit-card reveal"><div className="benefit-icon">⚙️</div><h3>Engineering</h3><p>Wootz steel, stepwell hydraulics, tidal docks, and the world's finest textiles — Indian engineers solved problems that stumped the rest of the ancient world.</p></div>
          <div className="benefit-card reveal"><div className="benefit-icon">🌌</div><h3>Astronomy</h3><p>Aryabhata's heliocentric model, precise eclipse calculations, and the Kerala School's calculus-based planetary models — India mapped the cosmos with extraordinary accuracy.</p></div>
          <div className="benefit-card reveal"><div className="benefit-icon">🌍</div><h3>Global Impact</h3><p>Indian knowledge transmitted through Arab scholars to Europe directly enabled the Renaissance, the Scientific Revolution, and the digital age we live in today.</p></div>
        </div>
      </div>
    </section>
  );
}
