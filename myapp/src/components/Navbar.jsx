import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const location = useLocation();
  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Services', path: '/services' },
    { name: 'Ready Solutions', path: '/ready-solutions' },
    { name: 'Blog', path: '/blog' },
    { name: 'About', path: '/about' },
    { name: 'Careers', path: '/careers' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="navbar">
      <Link to="/" style={{ fontSize: '24px', fontWeight: '800', color: '#8B5CF6', textDecoration: 'none', letterSpacing: '-0.02em' }}>VIS</Link>
      <div className="nav-links">
        {navItems.map((item) => (
          <Link
            key={item.name}
            to={item.path}
            className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
          >
            {item.name}
          </Link>
        ))}
      </div>
      <Link to="/get-estimate" className="btn-gradient" style={{ fontSize: '14px', padding: '10px 22px' }}>
        Get Estimate
      </Link>
    </nav>
  );
}