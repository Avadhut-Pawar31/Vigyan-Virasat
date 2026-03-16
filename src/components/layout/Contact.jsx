import React, { useState } from 'react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (e.target.checkValidity()) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        e.target.reset();
      }, 5000);
    } else {
      e.target.reportValidity();
    }
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <div className="section-header reveal">
          <div className="section-label">Connect</div>
          <h2 className="section-title">References & Contact</h2>
        </div>
        <div className="contact-layout">
          <div className="references reveal">
            <h3 className="contact-heading">📚 Academic References</h3>
            <ul className="ref-list">
              <li><strong>Aryabhatiya</strong> (499 CE) — <em>Aryabhata's foundational mathematical-astronomical treatise</em></li>
              <li><strong>Brahmasphutasiddhanta</strong> (628 CE) — <em>Brahmagupta's treatise defining zero and negative numbers</em></li>
              <li><strong>Sushruta Samhita</strong> (~600 BCE) — <em>World's first surgical textbook with 300+ procedures</em></li>
              <li>Raman, C.V. (1928). <em>A new radiation.</em> Indian Journal of Physics, 2, 387–398.</li>
              <li>Bose, S.N. (1924). <em>Plancks Gesetz und Lichtquantenhypothese.</em> Zeitschrift für Physik, 26.</li>
              <li>Joseph, G.G. (2011). <em>The Crest of the Peacock: Non-European Roots of Mathematics.</em> Princeton UP.</li>
              <li>Holwell, J.Z. (1767). <em>An Account of the Manner of Inoculating for the Smallpox in the East Indies.</em></li>
              <li><strong>IKS Division, MoE</strong> — iksindia.org (National Education Policy 2020)</li>
              <li>Plofker, K. (2009). <em>Mathematics in India.</em> Princeton University Press.</li>
              <li>Needham, J. (1954). <em>Science and Civilisation in China</em> — comparative analysis with Indian science.</li>
            </ul>
          </div>
          <div className="contact-form-wrap reveal">
            <h3 className="contact-heading">✉️ Contact Us</h3>
            <form className="contact-form" noValidate onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group"><label htmlFor="fname">First Name</label><input type="text" id="fname" placeholder="Priya" required /></div>
                <div className="form-group"><label htmlFor="lname">Last Name</label><input type="text" id="lname" placeholder="Sharma" required /></div>
              </div>
              <div className="form-group"><label htmlFor="email">Email Address</label><input type="email" id="email" placeholder="priya@example.com" required /></div>
              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <select id="subject">
                  <option>General Enquiry</option>
                  <option>Suggest a Discovery</option>
                  <option>Academic Collaboration</option>
                  <option>IKS Project Feedback</option>
                  <option>Report an Error</option>
                </select>
              </div>
              <div className="form-group"><label htmlFor="message">Message</label><textarea id="message" rows="4" placeholder="Share your knowledge, suggest a discovery, or ask a question about Indian science…" required></textarea></div>
              <button type="submit" className="btn btn-primary">🔬 Send Message</button>
              {submitted && <div className="form-success" style={{ display: 'block' }}>🙏 Dhanyavaad! Your message has been received. We will respond shortly.</div>}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
