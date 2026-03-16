import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';

// Layout Components
import Navbar from './components/layout/Navbar.jsx';
import Footer from './components/layout/Footer.jsx';

// Pages
import Home from './pages/Home.jsx';
import Explore from './pages/Explore.jsx';
import QuizPage from './pages/QuizPage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import AlchemyPage from './pages/AlchemyPage.jsx';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  // Global scroll reveal observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            if (!entry.target.classList.contains('plant-card')) {
              observer.unobserve(entry.target);
            }
          }
        });
      },
      { threshold: 0.06 }
    );

    // Initial observe
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }); 
  
  // Stagger delays for initial load
  useEffect(() => {
    const reveals = document.querySelectorAll('.reveal:not([style*="transition"])');
    reveals.forEach((el, i) => {
      el.style.transitionDelay = (i % 5) * 0.08 + 's';
    });
  }, []);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Navbar />
      
      <main className="main-content" style={{ minHeight: '80vh', paddingTop: '60px' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/alchemy" element={<AlchemyPage />} />
          <Route path="/quiz" element={<QuizPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </main>

      <Footer />
    </BrowserRouter>
  );
}
