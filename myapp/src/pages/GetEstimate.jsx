import React, { useState } from 'react';
import '../estimate.css';

export default function EstimatePage() {
  // Form input layout state systems
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: '',
    budgetRange: '',
    timeline: '',
    details: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Submitting Intake Structural Schema Matrix:', formData);
  };

  return (
    <div className="estimate-page-body">

      {/* ================= GLOBAL COMPONENT APP HEADER ================= */}
      <nav className="estimate-navbar">
        <a href="#home" className="est-logo">VIS</a>
        <ul className="est-nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#portfolio">Portfolio</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#ready-solutions">Ready Solutions</a></li>
          <li><a href="#blog">Blog</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#careers">Careers</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
        <button className="btn-est-nav-action">Get Estimate</button>
      </nav>

      {/* ================= INTAKE HERO INTERFACE HEADER ================= */}
      <main className="estimate-container">
        <header className="estimate-hero">
          <h1>Let's Build Something <br /><span className="gradient-text">Extraordinary.</span></h1>
          <p>
            Tell us about your vision. Our team of digital artisans will craft a tailored 
            strategy to bring your project to life.
          </p>
        </header>

        {/* ================= THE PROJECT INTAKE FORM SYSTEM FRAME ================= */}
        <section className="estimate-form-card">
          <form onSubmit={handleSubmit} className="estimate-form-matrix">
            
            <div className="form-group-block">
              <label htmlFor="name">Name</label>
              <input 
                type="text" 
                id="name" 
                name="name" 
                value={formData.name} 
                onChange={handleInputChange} 
                placeholder="Your full name"
                required
              />
            </div>

            <div className="form-group-block">
              <label htmlFor="email">Email Address</label>
              <input 
                type="email" 
                id="email" 
                name="email" 
                value={formData.email} 
                onChange={handleInputChange} 
                placeholder="you@example.com"
                required
              />
            </div>

            <div className="form-group-block">
              <label htmlFor="phone">Phone Number</label>
              <input 
                type="text" 
                id="phone" 
                name="phone" 
                value={formData.phone} 
                onChange={handleInputChange} 
                placeholder="Contact line number"
              />
            </div>

            <div className={`form-group-block ${formData.projectType ? 'dropdown-active' : ''}`}>
              <label htmlFor="projectType">Project Type</label>
              <select 
                id="projectType" 
                name="projectType" 
                value={formData.projectType} 
                onChange={handleInputChange}
                required
              >
                <option value="" disabled hidden>Select project blueprint type</option>
                <option value="web-ecosystem">Web Product & Ecosystem</option>
                <option value="mobile-app">Mobile Interface Architecture</option>
                <option value="brand-identity">Brand Identity Transformation</option>
                <option value="consulting">Boutique Technical Advising</option>
              </select>
              <span className="select-chevron-holder">▼</span>
            </div>

            <div className={`form-group-block ${formData.budgetRange ? 'dropdown-active' : ''}`}>
              <label htmlFor="budgetRange">Budget Range</label>
              <select 
                id="budgetRange" 
                name="budgetRange" 
                value={formData.budgetRange} 
                onChange={handleInputChange}
                required
              >
                <option value="" disabled hidden>Select budget scope scale</option>
                <option value="10k-25k">$10,000 – $25,000</option>
                <option value="25k-50k">$25,000 – $50,000</option>
                <option value="50k-100k">$50,000 – $100,000</option>
                <option value="100k+">$100,000+ Enterprise Tier</option>
              </select>
              <span className="select-chevron-holder">▼</span>
            </div>

            <div className={`form-group-block ${formData.timeline ? 'dropdown-active' : ''}`}>
              <label htmlFor="timeline">Timeline</label>
              <select 
                id="timeline" 
                name="timeline" 
                value={formData.timeline} 
                onChange={handleInputChange}
                required
              >
                <option value="" disabled hidden>Select desired execution speed</option>
                <option value="urgent">Ultra-Fast Kickoff (Less than 1 Month)</option>
                <option value="standard">Standard Iteration Cycle (1-3 Months)</option>
                <option value="flexible">Strategic Development Plan (3+ Months)</option>
              </select>
              <span className="select-chevron-holder">▼</span>
            </div>

            <div className="form-group-block full-width">
              <label htmlFor="details">Tell us about your project</label>
              <input 
                type="text" 
                id="details" 
                name="details" 
                value={formData.details} 
                onChange={handleInputChange} 
                placeholder="Describe your goals, requirements, or vision context..."
                required
              />
            </div>

            {/* Layout Row containing Form Action Buttons */}
            <div className="form-action-footer-row">
              <div className="secure-processing-notice">
                <span className="shield-icon">🛡️</span> 
                Your data is securely processed and never shared.
              </div>
              <button type="submit" className="btn-submit-estimate-form">
                Submit Estimate Request
              </button>
            </div>

          </form>
        </section>

        {/* ================= PERFORMANCE STRATEGY GRID CARDS ================= */}
        <section className="estimate-perks-row">
          <div className="perk-card-frame">
            <h3>Rapid Kickoff</h3>
            <p>Most estimate requests are reviewed and responded to within 24 hours.</p>
          </div>
          <div className="perk-card-frame">
            <h3>Expert Review</h3>
            <p>Your project is analyzed by our lead strategists, not just a sales rep.</p>
          </div>
          <div className="perk-card-frame">
            <h3>Tailored Strategy</h3>
            <p>Receive a custom roadmap and preliminary architecture for your vision.</p>
          </div>
        </section>
      </main>

      {/* ================= COMPREHENSIVE BRAND GRID FOOTER ================= */}
      <footer className="est-brand-footer">
        <div className="est-footer-inner-grid">
          
          <div className="footer-identity-summary">
            <h3>VIS</h3>
            <p>Curating the future of digital experiences through light, glass, and code. Elevating brands with precision and creativity.</p>
          </div>

          <div className="footer-directory-column">
            <h4>Navigation</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#portfolio">Portfolio</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#ready-solutions">Ready Solutions</a></li>
            </ul>
          </div>

          <div className="footer-directory-column">
            <h4>Company</h4>
            <ul>
              <li><a href="#blog">Blog</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#careers">Careers</a></li>
              <li><a href="#contact">Contact</a></li>
              <li><a href="#privacy">Privacy Policy</a></li>
            </ul>
          </div>

          <div className="footer-collect-column">
            <h4>Join the Collective</h4>
            <div className="footer-pill-input-box">
              <input type="email" placeholder="Enter your email for creative sparks" />
              <button className="btn-pill-submit-arrow" title="Subscribe to Updates">➔</button>
            </div>
            <div className="footer-social-badge-row">
              <span className="footer-social-icon-btn">📷</span>
              <span className="footer-social-icon-btn">💼</span>
              <span className="footer-social-icon-btn">🎨</span>
            </div>
          </div>

        </div>

        <div className="est-footer-bottom-bar">
          <p>© 2024 VIS Digital Solutions. Built for the Luminous Canvas.</p>
        </div>
      </footer>

    </div>
  );
}