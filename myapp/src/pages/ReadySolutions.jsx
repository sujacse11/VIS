import React from 'react';
import '../readySolutions.css';

export default function ReadySolutionsPage() {
  return (
    <div className="agency-page-wrapper">
      <div className="agency-container">
        
        {/* Header Content Section from image_d73da2.png */}
        <header style={{ position: 'relative' }}>
          <div className="agency-filter-pill-box" style={{ position: 'absolute', top: '-60px', left: '50%', transform: 'translateX(-50%)' }}>
            <span style={{ color: '#9CA3AF', padding: '0 15px', display: 'flex', alignItems: 'center', fontSize: '14px' }}>🔍 Search</span>
          </div>
          
          <div style={{ backgroundColor: '#EAE5FD', color: '#6D28D9', fontSize: '11px', fontWeight: '800', display: 'inline-block', padding: '4px 12px', borderRadius: '20px', marginBottom: '24px', letterSpacing: '0.05em' }}>
            PRE-BUILT EXCELLENCE
          </div>
          
          <h1 className="agency-main-title">
            Ready <span className="gradient-text">Solutions</span><br />for Modern Enterprise.
          </h1>
          <p className="agency-subtitle">
            Skip the development cycle with our battle-tested, highly customizable software ecosystems. Designed for scale, security, and seamless integration.
          </p>
        </header>

        {/* Solutions Grid Blocks from image_d73da8.jpg */}
        <main className="solutions-product-grid">
          
          {/* Item 1: Billing Software */}
          <div className="solution-product-card">
            <div className="solution-card-img-wrapper">
              <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80" alt="Document template demonstration visual" />
            </div>
            <div className="solution-card-header-row">
              <h3 className="solution-card-title">Billing Software</h3>
              <span className="solution-card-icon" style={{ color: '#7A22FE' }}>📄</span>
            </div>
            <p className="solution-card-description">
              Automate complex revenue cycles with our enterprise-grade billing engine. Supports recurring subscriptions, multi-currency, and global tax compliance.
            </p>
            <div className="solution-tag-container">
              <span className="solution-pill-tag">Auto-Invoicing</span>
              <span className="solution-pill-tag">Revenue Recovery</span>
              <span className="solution-pill-tag">API First</span>
            </div>
            <button className="btn-solution-demo-cta">Request Demo →</button>
          </div>

          {/* Item 2: Inventory System */}
          <div className="solution-product-card">
            <div className="solution-card-img-wrapper">
              <img src="https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=600&q=80" alt="Data display tracking template asset visual" />
            </div>
            <div className="solution-card-header-row">
              <h3 className="solution-card-title">Inventory System</h3>
              <span className="solution-card-icon" style={{ color: '#FA4B17' }}>📦</span>
            </div>
            <p className="solution-card-description">
              Real-time visibility into your supply chain. Intelligent stock forecasting, multi-warehouse management, and barcode integration.
            </p>
            <div className="solution-tag-container">
              <span className="solution-pill-tag">Smart Forecasting</span>
              <span className="solution-pill-tag">RFID Support</span>
              <span className="solution-pill-tag">Batch Tracking</span>
            </div>
            <button className="btn-solution-demo-cta">Request Demo →</button>
          </div>

          {/* Item 3: IoT Systems */}
          <div className="solution-product-card">
            <div className="solution-card-img-wrapper">
              <img src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80" alt="World connection metrics background map visual" />
            </div>
            <div className="solution-card-header-row">
              <h3 className="solution-card-title">IoT Systems</h3>
              <span className="solution-card-icon" style={{ color: '#7A22FE' }}>🌐</span>
            </div>
            <p className="solution-card-description">
              Connect, manage, and scale your connected infrastructure securely with centralized network data layers.
            </p>
            <div className="solution-tag-container">
              <span className="solution-pill-tag">Edge Computing</span>
              <span className="solution-pill-tag">MQTT Protocol</span>
              <span className="solution-pill-tag">Real-time Node Monitoring</span>
            </div>
            <button className="btn-solution-demo-cta">Request Demo →</button>
          </div>

          {/* Item 4: Voice Billing System */}
          <div className="solution-product-card">
            <div className="solution-card-img-wrapper">
              <img src="https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&w=600&q=80" alt="Corporate specialist profile headshot asset visual" />
            </div>
            <div className="solution-card-header-row">
              <h3 className="solution-card-title">Voice Billing System</h3>
              <span className="solution-card-icon" style={{ color: '#FA4B17' }}>👤</span>
            </div>
            <p className="solution-card-description">
              Voice-activated account payment commands processing pipelines driven smoothly over fully end-to-end cloud speech architectures.
            </p>
            <div className="solution-tag-container">
              <span className="solution-pill-tag">Speech-to-Text Conversion</span>
              <span className="solution-pill-tag">Biometric Validation</span>
              <span className="solution-pill-tag">Instant Settlements</span>
            </div>
            <button className="btn-solution-demo-cta">Request Demo →</button>
          </div>

        </main>

        {/* Footer Callout Card from image_d73dc2.png */}
        <section className="agency-bottom-cta-block" style={{ backgroundColor: '#F9F6F3' }}>
          <h2>Need a Custom Êit?</h2>
          <p>
            Our ready solutions are built to be modular. We can tailor every single component to meet your unique business logic and brand identity.
          </p>
          <div className="agency-dual-btn-row">
            <a href="#consult" className="btn-agency-gradient" style={{ borderRadius: '20px' }}>Consult Our Architects</a>
            <a href="#models" className="btn-agency-outline" style={{ borderRadius: '20px' }}>View Pricing Models</a>
          </div>
        </section>

      </div>

      {/* Global Bottom Footer Navigation Grid Block Component from image_d73dc2.png */}
      <footer className="agency-footer-component">
        <div className="agency-footer-grid">
          <div className="footer-brand-column">
            <h3 style={{ color: '#6D28D9' }}>VIS</h3>
            <p>Pioneering digital excellence through ready-to-deploy enterprise architectures.</p>
          </div>
          <div className="footer-nav-column">
            <h4>Explore</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#portfolio">Portfolio</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#ready" className="active-footer-link">Ready Solutions</a></li>
            </ul>
          </div>
          <div className="footer-nav-column">
            <h4>Company</h4>
            <ul>
              <li><a href="#blog">Blog</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#careers">Careers</a></li>
              <li><a href="#contact">Contact</a></li>
              <li><a href="#privacy">Privacy Policy</a></li>
            </ul>
          </div>
          <div className="footer-nav-column">
            <h4>Connect</h4>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
              <span style={{ background: '#EAE5FD', padding: '10px', borderRadius: '50%' }}>📷</span>
              <span style={{ background: '#EAE5FD', padding: '10px', borderRadius: '50%' }}>💼</span>
              <span style={{ background: '#EAE5FD', padding: '10px', borderRadius: '50%' }}>🎨</span>
            </div>
            <div style={{ fontSize: '11px', color: '#A1A1AA', marginTop: '16px' }}>
              © 2024 VIS Agency. Designed for the Luminous Canvas.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}