import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import '../index.css';

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filterOptions = ['All', 'Web', 'Mobile', 'UI/UX', 'Branding'];

  const allProjects = [
    {
      id: 1,
      title: "Lumina Fintech Platform",
      category: "UI/UX",
      categoryClass: "cat-ui-ux",
      year: "2024",
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
      layoutClass: "card-wide"
    },
    {
      id: 2,
      title: "Zenith Health App",
      category: "Mobile",
      categoryClass: "cat-mobile",
      year: "2024",
      image: "https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&w=800&q=80",
      layoutClass: "card-tall"
    },
    {
      id: 3,
      title: "Nova Minimalist Store",
      category: "Web",
      categoryClass: "cat-web",
      year: "2023",
      image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=800&q=80",
      layoutClass: "card-tall"
    },
    {
      id: 4,
      title: "Echo Branding System",
      category: "Branding",
      categoryClass: "cat-branding",
      year: "2023",
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
      layoutClass: "card-wide"
    }
  ];

  // Dynamic filter engine
  const filteredProjects = activeFilter === 'All' 
    ? allProjects 
    : allProjects.filter(project => project.category === activeFilter);

  return (
    <div className="portfolio-wrapper">
      <div className="portfolio-container">
        
        {/* ================= HEADER SECTION ================= */}
        <header className="portfolio-header">
          <h1>Selected Works</h1>
          <p>
            A curation of digital experiences that blend atmospheric depth with boutique precision.
          </p>
        </header>

        {/* ================= FILTER NAVIGATION ================= */}
        <nav className="filter-nav">
          {filterOptions.map((option) => (
            <button
              key={option}
              className={`filter-btn ${activeFilter === option ? 'active' : ''}`}
              onClick={() => setActiveFilter(option)}
            >
              {option}
            </button>
          ))}
        </nav>

        {/* ================= ASYMMETRIC MASONRY GRID ================= */}
        <main className="portfolio-grid">
          {filteredProjects.map((project) => (
            <div key={project.id} className={`portfolio-card ${project.layoutClass}`}>
              <div className="portfolio-img-box">
                <img src={project.image} alt={project.title} />
              </div>
              <div className="portfolio-info-row">
                <div>
                  <span className={`portfolio-category ${project.categoryClass}`}>
                    {project.category === 'Web' || project.category === 'Mobile' 
                      ? `${project.category.toUpperCase()} DEVELOPMENT` 
                      : `${project.category.toUpperCase()} DESIGN`}
                  </span>
                  <h3 className="portfolio-title">{project.title}</h3>
                </div>
                <span className="portfolio-year">{project.year}</span>
              </div>
            </div>
          ))}
        </main>

        {/* ================= LOWER CALL TO ACTION ================= */}
        <footer className="portfolio-footer-cta">
          <h2>Let's Build Your<br />Next Story.</h2>
          <div className="portfolio-footer-right">
            <p>
              Transforming complex problems into elegant digital narratives designed for the luminous canvas.
            </p>
            <Link to="/contact" className="btn-portfolio-cta">
              Start a Project <ArrowRight size={16} />
            </Link>
          </div>
        </footer>

      </div>
    </div>
  );
}