import React from 'react';

export default function IKSSection() {
  return (
    <section id="iks" className="section iks-section">
      <div className="container">
        <div className="section-header reveal">
          <div className="section-label">About</div>
          <h2 className="section-title">Indian Knowledge System</h2>
        </div>
        <div className="iks-layout">
          <div className="iks-text reveal">
            <blockquote className="iks-quote">"India was the motherland of our race and Sanskrit the mother of Europe's languages. India was the mother of our philosophy, of much of our mathematics, of the ideals embodied in Christianity… of self-government and democracy." — Will Durant</blockquote>
            <p>The <strong>Indian Knowledge System (IKS)</strong> encompasses millennia of structured inquiry across mathematics, astronomy, medicine, metallurgy, linguistics, and philosophy. These are not myths — they are documented, verifiable contributions that shaped the modern world.</p>
            <p>From Aryabhata's heliocentric model (499 CE) to Bose-Einstein Statistics (1924), Indian scientists and scholars made foundational discoveries that Europe and the world built upon — often without attribution.</p>
            <p>Under <strong>NEP 2020</strong>, the Government of India has formally integrated IKS into national education through the IKS Division, Ministry of Education — ensuring these contributions are taught and celebrated.</p>
            <div className="iks-timeline">
              <div className="tl-item"><div className="tl-dot">📜</div><div><h4>~3000 BCE — Indus Valley</h4><p>World's first urban planning, tidal docks, standardised weights, and cotton textiles.</p></div></div>
              <div className="tl-item"><div className="tl-dot">🔬</div><div><h4>~600 BCE — Classical Period</h4><p>Kanada's atomic theory, Sushruta's surgery, Pingala's binary system, Panini's formal grammar.</p></div></div>
              <div className="tl-item"><div className="tl-dot">🌍</div><div><h4>499–1400 CE — Golden Age</h4><p>Aryabhata, Brahmagupta, Madhava — mathematics and astronomy centuries ahead of Europe.</p></div></div>
              <div className="tl-item"><div className="tl-dot">📚</div><div><h4>1920s–Present — Modern Era</h4><p>Raman Effect, Bose-Einstein Statistics, ISRO, IITs — India's scientific renaissance continues.</p></div></div>
            </div>
          </div>
          <div className="iks-cards reveal">
            <div className="iks-card"><div className="iks-icon">🔢</div><h3>Zero & Decimal</h3><p>India gave the world zero and the decimal system — without which modern mathematics, computing, and science would be impossible.</p></div>
            <div className="iks-card"><div className="iks-icon">📚</div><h3>NEP 2020 Included</h3><p>IKS formally integrated into Indian national education — taught across schools, colleges and research institutions.</p></div>
            <div className="iks-card"><div className="iks-icon">🔬</div><h3>Modern Validation</h3><p>Discoveries once dismissed as mythology are now confirmed by archaeology, carbon dating, and peer-reviewed science.</p></div>
            <div className="iks-card"><div className="iks-icon">🏆</div><h3>Nobel Laureates</h3><p>C.V. Raman (Physics 1930), Har Gobind Khorana (Medicine 1968), Venkatraman Ramakrishnan (Chemistry 2009).</p></div>
            <div className="iks-card"><div className="iks-icon">🚀</div><h3>ISRO Legacy</h3><p>India's space programme — built on ancient astronomical traditions — achieved Mars orbit on its first attempt in 2014.</p></div>
            <div className="iks-card"><div className="iks-icon">🧪</div><h3>Priority Claims</h3><p>Scholars worldwide now acknowledge Indian priority in calculus, binary, atomic theory, and surgery — centuries before Western counterparts.</p></div>
          </div>
        </div>
      </div>
    </section>
  );
}
