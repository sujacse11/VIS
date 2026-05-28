import React from 'react';
import { Link } from 'react-router-dom';
import '../blog.css';

export default function Blog() {
  return (
    <div className="blog-page-wrapper">
      <div className="blog-container">
        
        {/* ================= HEADER SECTION ================= */}
        <header style={{ marginTop: '40px' }}>
          <div className="blog-journal-tag">
            <span>✨</span> Luminous Journal
          </div>
          <h1 className="blog-main-title">
            Insights & <span className="gradient-text">Innovation</span>
          </h1>
          <p className="blog-subtitle">
            Exploring the intersection of high-end design, future-proof engineering, and creative strategy for the modern digital era.
          </p>
        </header>

        {/* ================= FEATURED HERO POST ================= */}
        <section className="featured-blog-card">
          <div className="featured-img-frame">
            <img 
              src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1000&q=80" 
              alt="Conceptual Future of UI Design ecosystem setup visual" 
            />
          </div>
          <div className="featured-content-box">
            <div className="meta-category-row">
              <span className="category-pill">AI & DESIGN</span>
              <span className="read-time">12 min read</span>
            </div>
            <h2 className="featured-title">
              How Generative AI is Redefining the Creative Workflow in 2024
            </h2>
            <p className="featured-excerpt">
              Discover the tools and methodologies our agency uses to augment human creativity with machine intelligence, delivering faster yet more soulful digital experiences.
            </p>
            <div className="featured-author-row">
              <div className="author-profile">
                <img 
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80" 
                  className="author-avatar" 
                  alt="Elena Vance profile view" 
                />
                <div>
                  <h4 className="author-name">Elena Vance</h4>
                  <p className="author-role">Creative Director</p>
                </div>
              </div>
              <button className="btn-read-more">Read More →</button>
            </div>
          </div>
        </section>

        {/* ================= RECENT ARTICLES GRID ================= */}
        <section>
          <div className="section-title-bar">
            <h2>Recent Articles</h2>
            <button className="filter-icon-btn" aria-label="Filter articles">
              <span style={{ fontSize: '18px' }}>⌥</span>
            </button>
          </div>

          <div className="articles-grid">
            
            {/* Article 1 */}
            <article className="article-card">
              <div className="article-img-box">
                <img 
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=500&q=80" 
                  alt="Code terminal running performance workflows" 
                />
                <span className="card-category-badge" style={{ backgroundColor: '#4F46E5' }}>Web Dev</span>
              </div>
              <div className="article-card-body">
                <h3>Performance-First Architectures</h3>
                <p>Building for speed without compromising aesthetic integrity. Why hydration matters in the modern web stack.</p>
                <Link to="/blog/performance" className="btn-card-link">Read Full Story →</Link>
              </div>
            </article>

            {/* Article 2 */}
            <article className="article-card">
              <div className="article-img-box">
                <img 
                  src="https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=500&q=80" 
                  alt="Minimalist geometric texture rendering design strategy visual" 
                />
                <span className="card-category-badge" style={{ backgroundColor: '#D946EF' }}>Design</span>
              </div>
              <div className="article-card-body">
                <h3>Beyond Minimalism: The Return of Detail</h3>
                <p>Exploring the shift from flat design towards layered, texture-rich interfaces that demand emotional engagement.</p>
                <Link to="/blog/minimalism" className="btn-card-link" style={{ color: '#EA580C' }}>Read Full Story →</Link>
              </div>
            </article>

            {/* Article 3 */}
            <article className="article-card">
              <div className="article-img-box">
                <img 
                  src="https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&w=500&q=80" 
                  alt="Executive modeling tech workflows analytics visual" 
                />
                <span className="card-category-badge" style={{ backgroundColor: '#EF4444' }}>Business</span>
              </div>
              <div className="article-card-body">
                <h3>The ROI of User Delight</h3>
                <p>Quantifying the impact of micro-interactions and brand personality on long-term user retention and conversion rates.</p>
                <Link to="/blog/roi" className="btn-card-link" style={{ color: '#EF4444' }}>Read Full Story →</Link>
              </div>
            </article>

          </div>

          <div className="load-more-wrapper">
            <button className="btn-load-more">Load More Articles</button>
          </div>
        </section>

        {/* ================= NEWSLETTER ROW ================= */}
        <section className="newsletter-banner">
          <h2>Stay Luminous</h2>
          <p>
            Join over 5,000+ creators and innovators. Get curated insights on design and digital strategy delivered straight to your inbox once a month.
          </p>
          <div className="newsletter-form">
            <input type="email" placeholder="Enter your email address" aria-label="Email address for subscription" />
            <button className="btn-newsletter-submit">Subscribe</button>
          </div>
          <span className="newsletter-disclaimer">We value your privacy. No spam, ever.</span>
        </section>

      </div>

      {/* ================= GLOBAL BRAND FOOTER ================= */}
      <footer className="brand-footer">
        <div className="brand-footer-grid">
          <div className="footer-intro">
            <h3>VIS</h3>
            <p>Curation and creation of high-impact digital experiences. We bridge the gap between human intuition and technical precision.</p>
            <div className="footer-socials">
              <span className="footer-social-icon">📷</span>
              <span className="footer-social-icon">💼</span>
              <span className="footer-social-icon">🎨</span>
            </div>
          </div>
          <div className="footer-links-col">
            <h4>Navigation</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/portfolio">Portfolio</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/ready-solutions">Ready Solutions</Link></li>
            </ul>
          </div>
          <div className="footer-links-col">
            <h4>Company</h4>
            <ul>
              <li><Link to="/blog" className="active-link">Blog</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/careers">Careers</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          <div className="footer-links-col">
            <h4>Newsletter</h4>
            <div className="footer-input-box">
              <label>Enter your email for creative sparks</label>
              <input type="email" placeholder="Email address" />
              <button className="btn-footer-subscribe">Subscribe</button>
            </div>
          </div>
        </div>
        <div className="footer-bottom-row">
          <span>© 2024 VIS Agency. Designed for the Luminous Canvas.</span>
          <div className="footer-legal-links">
            <a href="#privacy">Privacy Policy</a>
            <a href="#instagram">Instagram</a>
            <a href="#linkedin">LinkedIn</a>
            <a href="#dribbble">Dribbble</a>
          </div>
        </div>
      </footer>
    </div>
  );
}