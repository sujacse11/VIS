import React, { useState } from 'react';
import '../careers.css';

export default function CareersPageExact() {
  const [activeFilter, setActiveFilter] = useState('All Roles');

  const openPositions = [
    {
      id: 1,
      title: "Senior Product Designer",
      location: "London / Remote",
      type: "Full-time",
      category: "Design",
      icon: "✒️"
    },
    {
      id: 2,
      title: "Full Stack Engineer (React/Node)",
      location: "Singapore / Remote",
      type: "Full-time",
      category: "Engineering",
      icon: "⚡"
    },
    {
      id: 3,
      title: "Digital Strategist",
      location: "Remote",
      type: "Full-time",
      category: "Marketing",
      icon: "📢"
    }
  ];

  const filteredPositions = activeFilter === 'All Roles' 
    ? openPositions 
    : openPositions.filter(pos => pos.category === activeFilter);

  return (
    <div className="careers-exact-body">

      {/* ================= HERO BLOCK SECTION ================= */}
      <section className="vis-section-container hero-flex-layout">
        <div className="hero-text-panel">
          <h1>Join the <span className="gradient-highlight">Future</span> of Digital Innovation</h1>
          <p>We're a collective of makers, thinkers, and explorers building the next generation of digital experiences. Your talent belongs here.</p>
          <button className="btn-pill-gradient" onClick={() => document.getElementById('open-positions-section').scrollIntoView({ behavior: 'smooth' })}>
            View Open Roles
          </button>
        </div>
        <div className="hero-media-panel">
          {/* Visual asset from image_d7a642.jpg */}
          <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80" alt="VIS Collective Team Working" />
        </div>
      </section>

      {/* ================= WHY WORK WITH US MATRIX ================= */}
      <section className="vis-section-container">
        <div className="vis-centered-header">
          <h2>Why Work With Us</h2>
          <p>We've built an environment where talent thrives and boundaries are meant to be pushed.</p>
        </div>
        
        <div className="vis-four-col-grid">
          <div className="vis-feature-card">
            <div className="card-icon-wrapper">🚀</div>
            <h3>Fast-Paced Impact</h3>
            <p>See your work live in weeks, not years. We ship daily and value immediate real-world feedback.</p>
          </div>
          <div className="vis-feature-card">
            <div className="card-icon-wrapper">🤝</div>
            <h3>Radical Inclusion</h3>
            <p>Your perspective matters. We cultivate a space where diverse voices drive our creative engine.</p>
          </div>
          <div className="vis-feature-card">
            <div className="card-icon-wrapper">🛡️</div>
            <h3>Holistic Wellness</h3>
            <p>Unlimited PTO, comprehensive healthcare, and dedicated mental health days to keep you at your best.</p>
          </div>
          <div className="vis-feature-card">
            <div className="card-icon-wrapper">🎖️</div>
            <h3>Expert Mentorship</h3>
            <p>Learn from industry leaders through 1:1 coaching and our internal academy program.</p>
          </div>
        </div>
      </section>

      {/* ================= OUR BENEFITS MATRIX ================= */}
      <section className="vis-section-container vis-section-bg-tint" style={{ borderRadius: '40px' }}>
        <div className="vis-centered-header">
          <h2>Our Benefits</h2>
          <p>Comprehensive support designed to empower your career and enhance your life.</p>
        </div>

        <div className="vis-four-col-grid">
          <div className="vis-feature-card">
            <div className="card-icon-wrapper">🏥</div>
            <h3>Premium Healthcare</h3>
            <p>Full medical, dental, and vision coverage for you and your family.</p>
          </div>
          <div className="vis-feature-card">
            <div className="card-icon-wrapper">🎓</div>
            <h3>Learning & Growth</h3>
            <p>Annual stipends for courses, books, and conferences to help you level up.</p>
          </div>
          <div className="vis-feature-card">
            <div className="card-icon-wrapper">📍</div>
            <h3>Flexible & Remote</h3>
            <p>Work from where you're most productive with our 'Remote First' approach.</p>
          </div>
          <div className="vis-feature-card">
            <div className="card-icon-wrapper">🧘</div>
            <h3>Wellness Program</h3>
            <p>Monthly fitness stipends and mental health support to keep you balanced.</p>
          </div>
        </div>
      </section>

      {/* ================= PLAYGROUND PHOTO COLLAGE GALLERY ================= */}
      <section className="vis-section-container">
        <div className="vis-centered-header">
          <h2>Life at VIS</h2>
          <p>A glimpse into our world, our people, and our playground.</p>
        </div>

        <div className="collage-grid-layout">
          <div className="collage-left">
            <img src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=600&q=80" alt="Team Session" />
          </div>
          <div className="collage-right">
            <div className="collage-right-top-split">
              <div className="collage-img-container">
                <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=400&q=80" alt="Dinner Gathering" />
              </div>
              <div className="collage-img-container">
                <img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=400&q=80" alt="Desk Setup" />
              </div>
            </div>
            <div className="collage-img-container">
              <img src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=600&q=80" alt="Kitchen Lounge Chat" />
            </div>
          </div>
        </div>
      </section>

      {/* ================= CULTURE VALUES ROW ================= */}
      <section className="vis-section-container">
        <div className="vis-centered-header" style={{ textAlign: 'left', margin: '0 0 48px 0', maxWidth: 'none' }}>
          <h2 style={{ fontSize: '52px' }}>Our Culture</h2>
          <p style={{ maxWidth: '600px' }}>We don't just build products; we build teams where everyone has the room to breathe, grow, and lead.</p>
        </div>

        <div className="vis-three-col-grid">
          <div className="vis-feature-card">
            <div className="card-icon-wrapper">🏠</div>
            <h3>Remote First</h3>
            <p>Work from anywhere. We believe in outcomes over office hours, giving you the freedom to design your ideal workspace.</p>
          </div>
          <div className="vis-feature-card">
            <div className="card-icon-wrapper">💡</div>
            <h3>Innovation-Led</h3>
            <p>R&D is in our DNA. Spend 10% of your time exploring new technologies and unconventional digital solutions.</p>
          </div>
          <div className="vis-feature-card">
            <div className="card-icon-wrapper">📈</div>
            <h3>Continuous Growth</h3>
            <p>Annual learning stipends, weekly mentorship sessions, and a clear path to leadership. We grow when you grow.</p>
          </div>
        </div>
      </section>

      {/* ================= OPEN POSITIONS INDEX BLOCK ================= */}
      <section id="open-positions-section" className="vis-section-container">
        <div className="roles-filter-bar-header">
          <div>
            <div className="context-mini-badge">Career Opportunities</div>
            <h2 style={{ fontSize: '48px', fontWeight: '800', margin: '12px 0 0 0' }}>Open Positions</h2>
          </div>
          <div className="roles-filter-row">
            {['All Roles', 'Design', 'Engineering'].map((pill) => (
              <button 
                key={pill} 
                className={`filter-pill ${activeFilter === pill ? 'active-pill' : ''}`}
                onClick={() => setActiveFilter(pill)}
              >
                {pill}
              </button>
            ))}
          </div>
        </div>

        <div className="job-rows-stack">
          {filteredPositions.map((job) => (
            <div key={job.id} className="job-row-strip">
              <div className="job-strip-meta">
                <div className="job-strip-icon-circle">{job.icon}</div>
                <div className="job-strip-details">
                  <h4>{job.title}</h4>
                  <div className="job-strip-submeta-pills">
                    <span>📍 {job.location}</span>
                    <span>🕒 {job.type}</span>
                  </div>
                </div>
              </div>
              <button className="btn-strip-action">Apply Now</button>
            </div>
          ))}
        </div>

        {/* Spontaneous Placement Card Frame */}
        <div className="vis-rounded-cta-banner">
          <h3>Don't see a fit?</h3>
          <p>We're always looking for exceptional talent. Send us an open application and tell us how you can help VIS shape the future.</p>
          <button className="btn-banner-white">Send Open Application</button>
        </div>
      </section>

      {/* ================= GLOBAL BRAND NEWSLETTER FOOTER ================= */}
      <footer className="brand-footer-block">
        <div className="brand-footer-grid">
          <div className="footer-desc-col">
            <h3>VIS</h3>
            <p>We build teams where everyone has the room to breathe, grow, and lead. Shaping the future of digital innovation together.</p>
          </div>
          <div className="footer-links-col">
            <h4>Company</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#portfolio">Portfolio</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#ready-solutions">Ready Solutions</a></li>
            </ul>
          </div>
          <div className="footer-links-col">
            <h4>Resources</h4>
            <ul>
              <li><a href="#blog">Blog</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#careers" style={{ fontWeight: '800', color: '#1A1A1A' }}>Careers</a></li>
              <li><a href="#contact">Contact</a></li>
              <li><a href="#privacy">Privacy Policy</a></li>
            </ul>
          </div>
          <div className="footer-newsletter-col">
            <h4>Newsletter</h4>
            <p>Stay updated with our latest thoughts and openings.</p>
            <div className="newsletter-input-wrap">
              <input type="email" placeholder="Enter your email for creative sparks" />
            </div>
            <button className="btn-footer-subscribe">Subscribe</button>
          </div>
        </div>

        <div className="footer-bottom-meta-line">
          <div className="copyright-text">
            © 2024 VIS Agency. Designed for the Luminous Canvas.
          </div>
          <div className="social-icons-row">
            <span className="social-svg-icon">📸</span>
            <span className="social-svg-icon">💼</span>
            <span className="social-svg-icon">🎨</span>
          </div>
        </div>
      </footer>

    </div>
  );
}