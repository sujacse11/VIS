import React from 'react';
import { Link } from 'react-router-dom';
import '../about.css';

export default function AboutPage() {
  return (
    <div className="about-page-wrapper">
      <div className="about-container">
        
        {/* ================= HERO HEADER ================= */}
        <header style={{ paddingTop: '40px' }}>
          <div className="about-top-badge">OUR IDENTITY</div>
          <h1 className="about-main-title">
            Crafting Digital <br />Ecosystems with <span className="gradient-text">Precision.</span>
          </h1>
          <p className="about-subtitle">
            We are an design-driven product development group bridging the gap between artistic intentionality and high-performance system execution.
          </p>
        </header>

        {/* ================= METRICS / STATS BAR ================= */}
        <section className="about-stats-row">
          <div className="stat-block">
            <div className="stat-number">48+</div>
            <div className="stat-label">Shipped Products</div>
          </div>
          <div className="stat-block">
            <div className="stat-number">99.2%</div>
            <div className="stat-label">Success Pipeline</div>
          </div>
          <div className="stat-block">
            <div className="stat-number">12M+</div>
            <div className="stat-label">End User Reach</div>
          </div>
          <div className="stat-block">
            <div className="stat-number">6+</div>
            <div className="stat-label">Global Accolades</div>
          </div>
        </section>

        {/* ================= STORY SECTION ================= */}
        <section className="about-story-section">
          <div className="story-left">
            <h2>Human Intuition Meets Technical Scale.</h2>
          </div>
          <div className="story-right">
            <p>
              Founded with the conviction that software should feel as deep and intentional as a physical artifact, we challenge the standard templates of the modern internet loop.
            </p>
            <p>
              We operate symmetrically as strategic product advisors and implementation engineers. This ensures your conceptual layout maps onto production stacks with zero feature-dilution along the way.
            </p>
          </div>
        </section>

        {/* ================= LOWER BANNER CALLOUT ================= */}
        <section className="agency-bottom-cta-block">
          <h2>Ready to Evolve?</h2>
          <p>
            Let's bypass common development bottlenecks and create standard-setting digital architectures for your brand footprint.
          </p>
          <div className="agency-dual-btn-row">
            <Link to="/contact" className="btn-agency-gradient">Initiate Project</Link>
            <Link to="/portfolio" className="btn-agency-outline">Browse Portfolio</Link>
          </div>
        </section>

      </div>

      {/* ================= SHARED COMPONENT GLOBAL FOOTER ================= */}
      <footer className="agency-footer-component">
        <div className="agency-footer-grid">
          <div className="footer-brand-column">
            <h3>VIS</h3>
            <p>Pioneering digital excellence through premium tailored structural solutions and boutique engineering.</p>
          </div>
          <div className="footer-nav-column">
            <h4>Explore</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/portfolio">Portfolio</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/ready-solutions">Ready Solutions</Link></li>
            </ul>
          </div>
          <div className="footer-nav-column">
            <h4>Company</h4>
            <ul>
              <li><Link to="/blog">Blog</Link></li>
              <li><Link to="/about" className="active-footer-link">About</Link></li>
              <li><Link to="/careers">Careers</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          <div className="footer-nav-column">
            <h4>Connect</h4>
            <div className="footer-social-row">
              <span className="social-circle-badge">📷</span>
              <span className="social-circle-badge">💼</span>
              <span className="social-circle-badge">🎨</span>
            </div>
            <div className="footer-copyright-text">
              © 2024 VIS Agency. Designed for the Luminous Canvas.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}