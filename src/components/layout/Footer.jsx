import React from 'react';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo-wrap">
              <span className="footer-leaf">🔬</span>
              <div>
                <div className="footer-name">Vigyan Virasat</div>
                <div className="footer-tagline">विज्ञान विरासत — India's Scientific Heritage</div>
              </div>
            </div>
            <p className="footer-desc">A comprehensive educational resource on India's scientific discoveries and inventions, developed in support of the Indian Knowledge System (IKS) initiative under NEP 2020.</p>
          </div>
          <div className="footer-col">
            <h4>Pages</h4>
            <a href="#home">Home</a>
            <a href="#iks">About IKS</a>
            <a href="#plants">Discoveries</a>
            <a href="#benefits">Legacy</a>
            <a href="#doshas">Eras</a>
            <a href="#quiz">Quiz</a>
          </div>
          <div className="footer-col">
            <h4>Discoveries</h4>
            <a href="#plants">Zero · Aryabhata</a>
            <a href="#plants">Raman Effect · Bose</a>
            <a href="#plants">Sushruta · Yoga</a>
            <a href="#plants">Wootz Steel · Stepwells</a>
            <a href="#plants">Calculus · Binary</a>
          </div>
          <div className="footer-col">
            <h4>Resources</h4>
            <a href="https://iksindia.org" target="_blank" rel="noreferrer">IKS Division MoE</a>
            <a href="https://www.insa.nic.in" target="_blank" rel="noreferrer">Indian National Science Academy</a>
            <a href="https://www.isro.gov.in" target="_blank" rel="noreferrer">ISRO</a>
            <a href="https://www.csir.res.in" target="_blank" rel="noreferrer">CSIR India</a>
            <a href="https://pubmed.ncbi.nlm.nih.gov" target="_blank" rel="noreferrer">PubMed</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>🔬 Created for the <strong>Indian Knowledge System (IKS) Project</strong> — Promoting India's scientific heritage in modern education under <strong>NEP 2020</strong>.</p>
          <p className="footer-disclaimer">📚 For educational purposes only. All historical claims are based on peer-reviewed scholarship and documented sources.</p>
        </div>
      </div>
    </footer>
  );
}
