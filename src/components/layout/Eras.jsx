import React from 'react';

export default function Eras() {
  return (
    <section id="eras" className="section doshas-section">
      <div className="container">
        <div className="section-header reveal">
          <div className="section-label">Historical Framework</div>
          <h2 className="section-title">Three Eras of Indian Science</h2>
          <p className="section-sub">India's scientific tradition spans over 5,000 years — from the Indus Valley to the modern era — across three distinct periods of innovation.</p>
        </div>
        <div className="doshas-grid">
          <div className="dosha-card vata reveal">
            <div className="dosha-symbol">🏛️</div>
            <h3 className="dosha-name">Ancient Era</h3>
            <div className="dosha-element">~3000 BCE – 500 CE</div>
            <p>The age of foundational discoveries — zero, atomic theory, surgery, binary numbers, and the decimal system. Indian scholars built the mathematical and scientific framework the world still uses.</p>
            <ul className="dosha-herbs">
              <li>🔢 <strong>Key figures:</strong> Kanada, Sushruta, Pingala, Aryabhata</li>
              <li>🔢 <strong>Fields:</strong> Mathematics, Medicine, Astronomy</li>
              <li>🔢 <strong>Legacy:</strong> Zero, Surgery, Binary, Heliocentric model</li>
            </ul>
          </div>
          <div className="dosha-card pitta reveal">
            <div className="dosha-symbol">📜</div>
            <h3 className="dosha-name">Classical Era</h3>
            <div className="dosha-element">500 CE – 1600 CE</div>
            <p>The Golden Age of Indian mathematics and astronomy. Brahmagupta, Madhava, and the Kerala School produced results in calculus, infinite series, and algebra centuries ahead of Europe.</p>
            <ul className="dosha-herbs">
              <li>🔢 <strong>Key figures:</strong> Brahmagupta, Bhaskara, Madhava</li>
              <li>🔢 <strong>Fields:</strong> Calculus, Algebra, Trigonometry</li>
              <li>🔢 <strong>Legacy:</strong> Infinite series, Pi, Calculus</li>
            </ul>
          </div>
          <div className="dosha-card kapha reveal">
            <div className="dosha-symbol">🚀</div>
            <h3 className="dosha-name">Modern Era</h3>
            <div className="dosha-element">1800 CE – Present</div>
            <p>India's scientific renaissance — Nobel Prizes, space exploration, and digital revolution. C.V. Raman, S.N. Bose, and ISRO placed India back at the frontier of global science.</p>
            <ul className="dosha-herbs">
              <li>🔢 <strong>Key figures:</strong> C.V. Raman, S.N. Bose, A.P.J. Abdul Kalam</li>
              <li>🔢 <strong>Fields:</strong> Physics, Space Science, Computing</li>
              <li>🔢 <strong>Legacy:</strong> Raman Effect, Bosons, Mars Mission</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
