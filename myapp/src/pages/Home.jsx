import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Code2, 
  Layout, 
  Rocket, 
  CheckCircle2, 
  Zap 
} from 'lucide-react';
import '../index.css';

export default function Home() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // EXACT data matched from image_d6c588.jpg
  const projects = [
    {
      id: 1,
      title: "Lumina Fintech Platform",
      category: "PRODUCT DESIGN",
      year: "2024",
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
      layoutClass: "card-wide" // Top left wide card
    },
    {
      id: 2,
      title: "Zenith Health App",
      category: "MOBILE DEVELOPMENT",
      year: "", // No year visible on this card in design
      image: "https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&w=800&q=80",
      layoutClass: "card-tall" // Top right vertical phone card
    },
    {
      id: 3,
      title: "Nova Minimalist Store",
      category: "E-COMMERCE",
      year: "", // No year visible on this card in design
      image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=800&q=80",
      layoutClass: "card-tall" // Bottom left vertical card
    },
    {
      id: 4,
      title: "Echo Branding System",
      category: "BRANDING",
      year: "2023",
      image: "/image_d6c588.jpg", // Referenced exactly as requested
      layoutClass: "card-wide" // Bottom right wide card
    }
  ];

  return (
    <div className="home-wrapper">
      
      {/* ================= HERO SECTION ================= */}
      <section className="hero-section">
        <div className="hero-container">
          <div>
            <h1 className="hero-title">
              Where Creativity <br />
              Meets <br />
              <span className="hero-gradient-text">Strategy.</span>
            </h1>
            <p className="hero-subtitle">
              We design and build bespoke digital experiences for forward-thinking brands. Boutique execution built to scale globally.
            </p>
            <div className="hero-buttons">
              <Link to="/contact" className="btn-primary">Start a Project</Link>
              <Link to="/portfolio" className="btn-secondary">
                Selected Works <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          <div className="graphic-stage">
            <div className="window-mock">
              <div className="window-dots">
                <div className="dot dot-red"></div>
                <div className="dot dot-yellow"></div>
                <div className="dot dot-green"></div>
              </div>
              <div className="wireframe-banner"></div>
              <div className="wireframe-line1"></div>
              <div className="wireframe-line2"></div>
              <div className="wireframe-grid">
                <div className="grid-block1"></div>
                <div className="grid-block2"></div>
                <div className="grid-block3"></div>
              </div>
            </div>
            <div className="floating-badge-retention">
              <div className="badge-value">98%</div>
              <div className="badge-label">CLIENT SATISFACTION</div>
            </div>
            <div className="floating-badge-delivery">
              <div className="badge-header">
                <div className="icon-circle-purple">
                  <Zap size={14} />
                </div>
                <span>Boutique Approach</span>
              </div>
              <p className="badge-desc">Precision engineering crafted for the luminous canvas.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CLIENT LOGO MARQUEE ================= */}
      <section className="marquee-section">
        <div className="marquee-container">
          <p className="marquee-title">Trusted by Industry Innovators</p>
          <div className="marquee-row">
            {['TECHNO', 'VELOCITY', 'AURA', 'S-CORP', 'NEBULA.'].map((logo, idx) => (
              <span key={idx} className="marquee-logo">{logo}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ================= EXPERTISE / SERVICES GRID ================= */}
      <section className="expertise-section">
        <div className="expertise-header">
          <div>
            <span className="expertise-badge">OUR SERVICES</span>
            <h2 className="expertise-main-title">
              Transforming complex problems into elegant digital narratives.
            </h2>
          </div>
          <Link to="/services" className="expertise-link">
            Explore Services <ArrowRight size={16} />
          </Link>
        </div>

        <div className="expertise-grid">
          <div className="service-card">
            <div className="service-icon-box icon-box-purple">
              <Code2 size={22} />
            </div>
            <h3>Web Development</h3>
            <p>Next-generation web architectures built for speed, responsiveness, and clean interactive fluidity.</p>
            <div className="service-features-list">
              <div className="feature-item"><CheckCircle2 size={16} style={{ color: '#7A22FE' }} /> Headless CMS Architecture</div>
              <div className="feature-item"><CheckCircle2 size={16} style={{ color: '#7A22FE' }} /> High-Performance Engines</div>
              <div className="feature-item"><CheckCircle2 size={16} style={{ color: '#7A22FE' }} /> Progressive Modern Web apps</div>
            </div>
          </div>

          <div className="service-card">
            <div className="service-icon-box icon-box-orange">
              <Layout size={22} />
            </div>
            <h3>UI/UX & Product Design</h3>
            <p>User-centric frameworks balancing absolute structural clarity with striking experimental aesthetics.</p>
            <div className="service-features-list">
              <div className="feature-item"><CheckCircle2 size={16} style={{ color: '#FA4B17' }} /> Unified Design Systems</div>
              <div className="feature-item"><CheckCircle2 size={16} style={{ color: '#FA4B17' }} /> Interactive Prototyping</div>
              <div className="feature-item"><CheckCircle2 size={16} style={{ color: '#FA4B17' }} /> Visual Experience Assets</div>
            </div>
          </div>

          <div className="service-card">
            <div className="service-icon-box icon-box-pink">
              <Rocket size={22} />
            </div>
            <h3>Digital Strategy</h3>
            <p>Data-backed creative plans tailored to maximize your conversion loop and search visibility metrics.</p>
            <div className="service-features-list">
              <div className="feature-item"><CheckCircle2 size={16} style={{ color: '#EC4899' }} /> Audits & Insights Mapping</div>
              <div className="feature-item"><CheckCircle2 size={16} style={{ color: '#EC4899' }} /> SEO Domain Ecosystems</div>
              <div className="feature-item"><CheckCircle2 size={16} style={{ color: '#EC4899' }} /> Conversion Optimization Paths</div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= WHY CHOOSE US ================= */}
      <section className="dark-pillars-wrapper">
        <div className="dark-pillars-card">
          <div>
            <h2>Boutique execution. Scalable results.</h2>
            <p>We treat design and code as an integrated canvas. Your technical partners throughout the discovery, layout, and launch processes.</p>
            <div className="metrics-matrix">
              <div><div className="metric-number-purple">50+</div><div className="metric-label">Products Launched</div></div>
              <div><div className="metric-number-orange">100%</div><div className="metric-label">Bespoke Design</div></div>
              <div><div className="metric-number-purple">12k</div><div className="metric-label">Hours Engineering</div></div>
              <div><div className="metric-number-orange">24/7</div><div className="metric-label">Product Support</div></div>
            </div>
          </div>
          <div>
            <div className="dark-image-frame">
              <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80" alt="Collaborative team" className="img-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* ================= PORTFOLIO CASE STUDIES ================= */}
      <section className="showcase-section">
        <div className="showcase-header">
          <h2>Crafted Excellence.</h2>
          <p>Selected works that define our standard of digital artistry.</p>
        </div>

        {/* Dynamic asymmetric grid container */}
        <div className="showcase-grid">
          {projects.map((proj) => (
            <div key={proj.id} className={`project-card ${proj.layoutClass}`}>
              <div className="project-img-box">
                <img src={proj.image} alt={proj.title} className="img-cover" />
              </div>
              <div className="project-info-row">
                <div>
                  <span className={`project-category cat-${proj.id}`}>{proj.category}</span>
                  <h4 className="project-title">{proj.title}</h4>
                </div>
                {proj.year && <span className="project-year">{proj.year}</span>}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= TESTIMONIALS ================= */}
      <section className="testimonial-section">
        <div className="testimonial-container">
          <h2>Client Perspectives</h2>
          <div className="testimonial-bubble">
            <span className="quote-mark">“</span>
            <p className="quote-text">
              "VIS brought a flawless level of execution to our product suite. Their unique convergence of atmospheric design aesthetics and technical engineering was outstanding."
            </p>
            <div className="author-box">
              <div className="author-avatar">
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80" alt="Marcus Sterling" className="img-cover" />
              </div>
              <div className="author-name">Marcus Sterling</div>
              <div className="author-role">Director, Technova Systems</div>
            </div>
          </div>
          <div className="carousel-indicators">
            {[0, 1, 2].map((i) => (
              <button 
                key={i} 
                onClick={() => setActiveTestimonial(i)}
                className="indicator-dot"
                style={{ background: activeTestimonial === i ? '#7A22FE' : '#D4D4D8' }} 
              />
            ))}
          </div>
        </div>
      </section>

      {/* ================= FINAL CTA ================= */}
      <section className="closing-cta-section">
        <div className="closing-cta-banner">
          <h2>Let's Build Your <br />Next Story.</h2>
          <p>Ready to bring absolute precision and visual depth to your digital interfaces? Let's connect.</p>
          <div className="closing-cta-buttons">
            <Link to="/contact" className="btn-banner-white">Start Your Project</Link>
            <Link to="/get-estimate" className="btn-banner-trans">Get Estimate</Link>
          </div>
        </div>
      </section>

    </div>
  );
}