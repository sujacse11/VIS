import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '32px' }}>
          <div style={{ maxWidth: '360px' }}>
            <span style={{ fontSize: '24px', fontWeight: '800', color: '#8B5CF6', display: 'block', marginBottom: '16px' }}>VIS</span>
            <p style={{ color: '#4B5563', fontSize: '14px', lineHeight: '1.6' }}>Curation and creation of high-impact digital experiences. We bridge the gap between human intuition and technical precision.</p>
          </div>
          <div style={{ display: 'flex', gap: '60px' }}>
            <div>
              <h4 style={{ fontSize: '12px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '16px', color: '#1F2937' }}>Agency</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <Link to="/" style={{ fontSize: '14px', color: '#4B5563', textDecoration: 'none' }}>Home</Link>
                <Link to="/portfolio" style={{ fontSize: '14px', color: '#4B5563', textDecoration: 'none' }}>Portfolio</Link>
                <Link to="/services" style={{ fontSize: '14px', color: '#4B5563', textDecoration: 'none' }}>Services</Link>
              </div>
            </div>
            <div>
              <h4 style={{ fontSize: '12px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '16px', color: '#1F2937' }}>Company</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <Link to="/blog" style={{ fontSize: '14px', color: '#4B5563', textDecoration: 'none' }}>Blog</Link>
                <Link to="/about" style={{ fontSize: '14px', color: '#4B5563', textDecoration: 'none' }}>About</Link>
                <Link to="/careers" style={{ fontSize: '14px', color: '#4B5563', textDecoration: 'none' }}>Careers</Link>
              </div>
            </div>
          </div>
        </div>
        <div style={{ borderTop: '1px solid #E5E7EB', paddingTop: '24px', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', fontSize: '13px', color: '#9CA3AF' }}>
          <p>© 2026 VIS Agency. All rights reserved.</p>
          <p>Designed for the Luminous Canvas.</p>
        </div>
      </div>
    </footer>
  );
}