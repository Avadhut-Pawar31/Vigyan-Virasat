export default function Hero() {
  return (
    <section id="home" className="hero">

      {/* ── Background layers ── */}
      <div className="hero-bg-stars"    aria-hidden="true" />
      <div className="hero-bg-grid"     aria-hidden="true" />
      <div className="hero-bg-mandala"  aria-hidden="true" />

      {/* Floating ancient symbols */}
      <div className="hero-floats" aria-hidden="true">
        <span className="hf hf-1">ॐ</span>
        <span className="hf hf-2">⚛</span>
        <span className="hf hf-3">𑀲</span>
        <span className="hf hf-4">☸</span>
        <span className="hf hf-5">𑁍</span>
        <span className="hf hf-6">∞</span>
        <span className="hf hf-7">⚗</span>
        <span className="hf hf-8">𑀩</span>
      </div>

      {/* Decorative corner ornaments */}
      <div className="hero-corner hero-corner-tl" aria-hidden="true">
        <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M4 4 L76 4 M4 4 L4 76" stroke="rgba(196,122,16,0.35)" strokeWidth="1.5"/>
          <path d="M4 4 L28 4 M4 4 L4 28" stroke="rgba(196,122,16,0.70)" strokeWidth="2"/>
          <circle cx="4" cy="4" r="3" fill="rgba(196,122,16,0.60)"/>
          <path d="M14 4 Q14 14 4 14" stroke="rgba(196,122,16,0.45)" strokeWidth="1" fill="none"/>
          <circle cx="40" cy="4" r="1.5" fill="rgba(196,122,16,0.30)"/>
          <circle cx="4" cy="40" r="1.5" fill="rgba(196,122,16,0.30)"/>
        </svg>
      </div>
      <div className="hero-corner hero-corner-tr" aria-hidden="true">
        <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M76 4 L4 4 M76 4 L76 76" stroke="rgba(196,122,16,0.35)" strokeWidth="1.5"/>
          <path d="M76 4 L52 4 M76 4 L76 28" stroke="rgba(196,122,16,0.70)" strokeWidth="2"/>
          <circle cx="76" cy="4" r="3" fill="rgba(196,122,16,0.60)"/>
          <path d="M66 4 Q66 14 76 14" stroke="rgba(196,122,16,0.45)" strokeWidth="1" fill="none"/>
        </svg>
      </div>
      <div className="hero-corner hero-corner-bl" aria-hidden="true">
        <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M4 76 L76 76 M4 76 L4 4" stroke="rgba(196,122,16,0.35)" strokeWidth="1.5"/>
          <path d="M4 76 L28 76 M4 76 L4 52" stroke="rgba(196,122,16,0.70)" strokeWidth="2"/>
          <circle cx="4" cy="76" r="3" fill="rgba(196,122,16,0.60)"/>
        </svg>
      </div>
      <div className="hero-corner hero-corner-br" aria-hidden="true">
        <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M76 76 L4 76 M76 76 L76 4" stroke="rgba(196,122,16,0.35)" strokeWidth="1.5"/>
          <path d="M76 76 L52 76 M76 76 L76 52" stroke="rgba(196,122,16,0.70)" strokeWidth="2"/>
          <circle cx="76" cy="76" r="3" fill="rgba(196,122,16,0.60)"/>
        </svg>
      </div>

      {/* ── Content ── */}
      <div className="hero-content">
        <div className="hero-badge">
          <span className="badge-ornament">✦</span>
          Indian Knowledge System — IKS Project
          <span className="badge-ornament">✦</span>
        </div>

        <div className="hero-title-block">
          <div className="hero-title-rule" aria-hidden="true" />
          <h1 className="hero-title">
            <span className="hero-title-line1">Vigyan</span>
            <span className="hero-title-line2">Virasat</span>
          </h1>
          <div className="hero-title-rule" aria-hidden="true" />
        </div>

        <p className="hero-subtitle">
          <span className="subtitle-devanagari">विज्ञान विरासत</span>
          <span className="subtitle-sep">·</span>
          India's Scientific Heritage
        </p>

        <div className="hero-divider" aria-hidden="true">
          <span className="divider-line" />
          <span className="divider-gem">◆</span>
          <span className="divider-line" />
        </div>

        <p className="hero-desc">
          A comprehensive educational resource on India's landmark scientific discoveries and inventions —
          exploring their historical origins, global impact, and modern relevance
          as part of the IKS initiative under NEP 2020.
        </p>

        <div className="hero-cta">
          <a href="#plants" className="btn btn-primary">⚗ Explore Discoveries</a>
          <a href="#iks"    className="btn btn-outline">Learn About IKS</a>
        </div>
      </div>

      <div className="hero-scroll-hint" aria-hidden="true">
        <span>Scroll to explore</span>
        <div className="scroll-dot" />
      </div>
    </section>
  );
}
