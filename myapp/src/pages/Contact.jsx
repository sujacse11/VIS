import React, { useState } from 'react';
import '../contact.css';

export default function ContactPageExact() {
  // State layout system tracking active FAQ accordion item
  const [openFaqId, setOpenFaqId] = useState(null);

  const toggleFaq = (id) => {
    setOpenFaqId(openFaqId === id ? null : id);
  };

  const faqData = [
    {
      id: 1,
      question: "What is your typical project timeline?",
      answer: "Depending on scale, design discovery takes 2-3 weeks, followed by iterative development phases spanning 4-8 weeks to achieve standard compliance."
    },
    {
      id: 2,
      question: "Do you offer post-launch support?",
      answer: "Yes, we provide dedicated maintenance plans, operational updates, optimization support, and technical monitoring options after deployment."
    },
    {
      id: 3,
      question: "How do you handle project pricing?",
      answer: "Projects are evaluated individually and tailored into milestone scopes or fixed retainers to maximize efficiency and maintain full predictability."
    },
    {
      id: 4,
      question: "Can you work with our existing brand?",
      answer: "Absolutely. We seamlessly adapt to and scale your existing guidelines or design systems, polishing them to excel across digital touchpoints."
    },
    {
      id: 5,
      question: "What technologies do you specialize in?",
      answer: "We specialize in modern frontend ecosystems (React, Next.js), robust architectures (Node, Python), native apps, and custom headless CMS engines."
    }
  ];

  return (
    <div className="contact-page-body">

      {/* ================= BRAND HEADER APP NAVIGATION ================= */}
      <nav className="contact-navbar">
        <a href="#home" className="nav-logo">VIS</a>
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#portfolio">Portfolio</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#ready-solutions">Ready Solutions</a></li>
          <li><a href="#blog">Blog</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#careers">Careers</a></li>
          <li><a href="#contact" className="active-link">Contact</a></li>
        </ul>
        <button className="btn-nav-estimate">Get Estimate</button>
      </nav>

      {/* ================= HERO INTRO BANNER CONTAINER ================= */}
      <main className="contact-container">
        <section className="contact-hero">
          <h1>Let's Build the <span className="gradient-text">Luminous</span> Future.</h1>
          <p>
            Whether you have a fully-formed idea or just a spark of inspiration, 
            we're here to curate your digital presence into a masterpiece.
          </p>
        </section>

        {/* ================= OUR STUDIO CORE INFORMATION PANEL ================= */}
        <section className="info-panel-card">
          
          <div className="info-block-row">
            <div className="info-block-title">
              <span className="icon-purple">📍</span> Our Studios
            </div>
            <div className="info-block-content">
              88 Luminous Drive, Creative Quarter<br />
              San Francisco, CA 94103<br />
              United States
            </div>
          </div>

          <div className="info-block-row">
            <div className="info-block-title">
              <span className="icon-purple">✉️</span> Direct Connect
            </div>
            <div className="info-block-content">
              <a href="mailto:hello@vis-digital.com">hello@vis-digital.com</a><br />
              +1 (555) 234-5678
            </div>
          </div>

          <div className="info-block-row">
            <div className="info-block-title">
              <span className="icon-purple">🌐</span> Global Network
            </div>
            <div className="social-circle-row">
              <div className="social-circle-btn" title="Global Site">🌐</div>
              <div className="social-circle-btn" title="LinkedIn">🔗</div>
              <div className="social-circle-btn" title="Network Ecosystem">🔀</div>
            </div>
          </div>

        </section>

        {/* ================= GRAPHIC ARTISTIC WORLD VECTOR CONTAINER ================= */}
        <section className="artistic-map-wrapper">
          <img 
            className="artistic-map-img" 
            src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80" 
            alt="Artistic abstract world topology background" 
          />
          <div className="map-overlay-accent-bar" />
        </section>

        {/* ================= INTERACTIVE ACCORDION FAQ BLOCK ================= */}
        <section className="faq-section">
          <div className="faq-header">
            <h2>Common <span className="gradient-text">Questions</span></h2>
            <p>Quick answers to help you navigate our collaborative process.</p>
          </div>

          <div className="faq-stack">
            {faqData.map((item) => (
              <div 
                key={item.id} 
                className={`faq-item-wrapper ${openFaqId === item.id ? 'open-item' : ''}`}
              >
                <button className="faq-trigger-btn" onClick={() => toggleFaq(item.id)}>
                  <h4>{item.question}</h4>
                  <span className="faq-arrow-icon">▼</span>
                </button>
                <div className="faq-content-pane">
                  <div className="faq-content-text">
                    {item.answer}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* ================= COMPACT UTILITY SYSTEM FOOTER ================= */}
      <footer className="minimal-brand-footer">
        <div className="footer-brand-logo">VIS</div>
        <div className="footer-meta-links">
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms of Service</a>
          <a href="#cookie-settings">Cookie Settings</a>
          <a href="#offices">Global Offices</a>
        </div>
        <div className="footer-copyright-notice">
          © 2024 VIS Digital Solutions. Built for the Luminous Canvas.
        </div>
      </footer>

    </div>
  );
}