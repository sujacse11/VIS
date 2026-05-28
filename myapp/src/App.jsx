import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Portfolio from './pages/Portfolio';
import Services from './pages/Services';
import ReadySolutions from './pages/ReadySolutions';
import Blog from './pages/Blog';
import About from './pages/About';
import Careers from './pages/Careers';
import Contact from './pages/Contact';
import GetEstimate from './pages/GetEstimate';

export default function App() {
  return (
    <Router>
      <Navbar />
      <main style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/services" element={<Services />} />
          <Route path="/ready-solutions" element={<ReadySolutions />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/about" element={<About />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/get-estimate" element={<GetEstimate />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}