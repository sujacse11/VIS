import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Terminal, 
  Smartphone, 
  PenTool, 
  TrendingUp, 
  Zap, 
  Sparkles, 
  Shield,
  CheckCircle2,
  ArrowLeft,
  ArrowRightCircle
} from 'lucide-react';

export default function Services() {
  return (
    <div style={{ backgroundColor: '#FAF8F6', minHeight: '100vh', fontFamily: 'system-ui, sans-serif' }}>
      <div className="container" style={{ padding: '80px 24px' }}>
        
        {/* ================= HERO SECTION ================= */}
        <section style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
          gap: '48px', 
          alignItems: 'center',
          marginBottom: '100px'
        }}>
          <div>
            <span style={{ 
              backgroundColor: '#EEE7FF', 
              color: '#6366F1', 
              padding: '6px 16px', 
              borderRadius: '50px', 
              fontSize: '12px', 
              fontWeight: '700',
              letterSpacing: '0.05em'
            }}>
              CAPABILITIES
            </span>
            <h1 style={{ 
              fontSize: '56px', 
              fontWeight: '900', 
              lineHeight: '1.1', 
              margin: '20px 0', 
              color: '#111111',
              letterSpacing: '-0.02em'
            }}>
              Precision Digital <br />
              <span style={{ color: '#6366F1' }}>Engineering.</span>
            </h1>
            <p style={{ color: '#4B5563', fontSize: '16px', lineHeight: '1.7', marginBottom: '36px', maxWidth: '540px' }}>
              We don't just build websites; we craft high-performance digital ecosystems. Our boutique approach merges technical mastery with atmospheric design to elevate your brand's digital presence.
            </p>
            
            {/* Inline Badges */}
            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: '#F3F4F6', padding: '10px 20px', borderRadius: '50px', fontSize: '14px', fontWeight: '600', color: '#1F2937' }}>
                <Zap size={16} style={{ color: '#8B5CF6' }} /> Fast Performance
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: '#F3F4F6', padding: '10px 20px', borderRadius: '50px', fontSize: '14px', fontWeight: '600', color: '#1F2937' }}>
                <Sparkles size={16} style={{ color: '#F97316' }} /> Custom Design
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: '#F3F4F6', padding: '10px 20px', borderRadius: '50px', fontSize: '14px', fontWeight: '600', color: '#1F2937' }}>
                <Shield size={16} style={{ color: '#EF4444' }} /> Scalable Infrastructure
              </div>
            </div>
          </div>

          {/* Right Hero Image */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div style={{ 
              position: 'relative',
              width: '100%',
              maxWidth: '480px',
              height: '450px',
              borderRadius: '40px',
              overflow: 'hidden',
              boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
            }}>
              <img 
                src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80" 
                alt="Atmospheric abstract 3D fluid art" 
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
          </div>
        </section>

        {/* ================= CORE EXPERTISE SECTION ================= */}
        <section style={{ marginBottom: '120px' }}>
          <div style={{ display: 'flex', justifyContent: 'between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '24px', marginBottom: '48px' }}>
            <div style={{ flex: 1, minWidth: '280px' }}>
              <h2 style={{ fontSize: '42px', fontWeight: '800', color: '#111', letterSpacing: '-0.02em', marginBottom: '12px' }}>
                Our Core Expertise
              </h2>
              <p style={{ color: '#6B7280', fontSize: '15px', maxWidth: '480px', lineHeight: '1.5' }}>
                Strategic solutions tailored to your unique business challenges, delivered with creative flair and technical precision.
              </p>
            </div>
            
            {/* Slider Navigation Controls */}
            <div style={{ display: 'flex', gap: '12px' }}>
              <button style={{ background: '#FFF', border: '1px solid #E5E7EB', width: '48px', height: '48px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#1F2937' }}>
                <ArrowLeft size={18} />
              </button>
              <button style={{ background: '#FFF', border: '1px solid #E5E7EB', width: '48px', height: '48px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#1F2937' }}>
                <ArrowRight size={18} />
              </button>
            </div>
          </div>

          {/* 4-Column Row Layout */}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', 
            gap: '24px' 
          }}>
            
            {/* Card 1: Web Development */}
            <div style={{ background: '#FFF', padding: '32px', borderRadius: '32px', boxShadow: '0 4px 20px rgba(0,0,0,0.02)', display: 'flex', flexDirection: 'column', minHeight: '420px' }}>
              <div style={{ background: '#EEE7FF', color: '#6366F1', width: '48px', height: '48px', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
                <Terminal size={22} />
              </div>
              <h3 style={{ fontSize: '22px', fontWeight: '800', marginBottom: '12px', color: '#111' }}>Web Development</h3>
              <p style={{ color: '#6B7280', fontSize: '14px', lineHeight: '1.6', marginBottom: '24px' }}>
                Next-generation web applications built for speed, accessibility, and search engine dominance.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '32px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', fontWeight: '600', color: '#374151' }}><CheckCircle2 size={16} style={{ color: '#6366F1' }} /> Headless Architectures</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', fontWeight: '600', color: '#374151' }}><CheckCircle2 size={16} style={{ color: '#6366F1' }} /> E-commerce Engines</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', fontWeight: '600', color: '#374151' }}><CheckCircle2 size={16} style={{ color: '#6366F1' }} /> Progressive Web Apps</div>
              </div>
              <Link to="/services/web" style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: '6px', color: '#6366F1', textDecoration: 'none', fontWeight: '700', fontSize: '14px' }}>
                Explore Service <ArrowRight size={16} />
              </Link>
            </div>

            {/* Card 2: App Development */}
            <div style={{ background: '#FFF', padding: '32px', borderRadius: '32px', boxShadow: '0 4px 20px rgba(0,0,0,0.02)', display: 'flex', flexDirection: 'column', minHeight: '420px' }}>
              <div style={{ background: '#FFEFE3', color: '#F97316', width: '48px', height: '48px', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
                <Smartphone size={22} />
              </div>
              <h3 style={{ fontSize: '22px', fontWeight: '800', marginBottom: '12px', color: '#111' }}>App Development</h3>
              <p style={{ color: '#6B7280', fontSize: '14px', lineHeight: '1.6', marginBottom: '24px' }}>
                Native and cross-platform mobile experiences that users love to touch and interact with every day.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '32px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', fontWeight: '600', color: '#374151' }}><CheckCircle2 size={16} style={{ color: '#F97316' }} /> iOS & Android Native</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', fontWeight: '600', color: '#374151' }}><CheckCircle2 size={16} style={{ color: '#F97316' }} /> React Native Experts</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', fontWeight: '600', color: '#374151' }}><CheckCircle2 size={16} style={{ color: '#F97316' }} /> Backend Integration</div>
              </div>
              <Link to="/services/apps" style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: '6px', color: '#F97316', textDecoration: 'none', fontWeight: '700', fontSize: '14px' }}>
                Explore Service <ArrowRight size={16} />
              </Link>
            </div>

            {/* Card 3: UI/UX Design */}
            <div style={{ background: '#FFF', padding: '32px', borderRadius: '32px', boxShadow: '0 4px 20px rgba(0,0,0,0.02)', display: 'flex', flexDirection: 'column', minHeight: '420px' }}>
              <div style={{ background: '#FFEBF0', color: '#F43F5E', width: '48px', height: '48px', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
                <PenTool size={22} />
              </div>
              <h3 style={{ fontSize: '22px', fontWeight: '800', marginBottom: '12px', color: '#111' }}>UI/UX Design</h3>
              <p style={{ color: '#6B7280', fontSize: '14px', lineHeight: '1.6', marginBottom: '24px' }}>
                User-centric design systems that balance aesthetic brilliance with seamless functional clarity.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '32px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', fontWeight: '600', color: '#374151' }}><CheckCircle2 size={16} style={{ color: '#F43F5E' }} /> Prototyping & Wireframing</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', fontWeight: '600', color: '#374151' }}><CheckCircle2 size={16} style={{ color: '#F43F5E' }} /> Visual Brand Identity</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', fontWeight: '600', color: '#374151' }}><CheckCircle2 size={16} style={{ color: '#F43F5E' }} /> Usability Auditing</div>
              </div>
              <Link to="/services/design" style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: '6px', color: '#F43F5E', textDecoration: 'none', fontWeight: '700', fontSize: '14px' }}>
                Explore Service <ArrowRight size={16} />
              </Link>
            </div>

            {/* Card 4: Digital Marketing */}
            <div style={{ background: '#FFF', padding: '32px', borderRadius: '32px', boxShadow: '0 4px 20px rgba(0,0,0,0.02)', display: 'flex', flexDirection: 'column', minHeight: '420px' }}>
              <div style={{ background: '#E6F9F0', color: '#10B981', width: '48px', height: '48px', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
                <TrendingUp size={22} />
              </div>
              <h3 style={{ fontSize: '22px', fontWeight: '800', marginBottom: '12px', color: '#111' }}>Digital Marketing</h3>
              <p style={{ color: '#6B7280', fontSize: '14px', lineHeight: '1.6', marginBottom: '24px' }}>
                Data-driven growth strategies that convert passive observers into loyal brand advocates.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '32px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', fontWeight: '600', color: '#374151' }}><CheckCircle2 size={16} style={{ color: '#10B981' }} /> SEO Optimization</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', fontWeight: '600', color: '#374151' }}><CheckCircle2 size={16} style={{ color: '#10B981' }} /> Paid Media Strategy</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', fontWeight: '600', color: '#374151' }}><CheckCircle2 size={16} style={{ color: '#10B981' }} /> Content Lifecycle</div>
              </div>
              <Link to="/services/marketing" style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: '6px', color: '#10B981', textDecoration: 'none', fontWeight: '700', fontSize: '14px' }}>
                Explore Service <ArrowRight size={16} />
              </Link>
            </div>

          </div>
        </section>

        {/* ================= CALL TO ACTION BANNER ================= */}
        <section style={{ 
          background: 'linear-gradient(135deg, #7A22FE 0%, #FA4B17 100%)', 
          borderRadius: '40px', 
          padding: '60px 80px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '32px',
          color: '#FFF'
        }}>
          <div style={{ maxWidth: '520px' }}>
            <h2 style={{ fontSize: '44px', fontWeight: '800', lineHeight: '1.1', marginBottom: '16px' }}>
              Ready to launch your project?
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '15px', lineHeight: '1.6' }}>
              Our team is standing by to help you translate your vision into a market-leading digital product.
            </p>
          </div>
          
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <Link to="/get-estimate" style={{ 
              backgroundColor: '#FFF', 
              color: '#7A22FE', 
              padding: '16px 36px', 
              borderRadius: '50px', 
              fontWeight: '700', 
              fontSize: '15px', 
              textDecoration: 'none',
              boxShadow: '0 10px 20px rgba(0,0,0,0.05)'
            }}>
              Get Started
            </Link>
            <Link to="/contact" style={{ 
              backgroundColor: 'transparent', 
              color: '#FFF', 
              padding: '16px 36px', 
              borderRadius: '50px', 
              fontWeight: '700', 
              fontSize: '15px', 
              textDecoration: 'none',
              border: '1px solid rgba(255,255,255,0.3)'
            }}>
              Schedule Call
            </Link>
          </div>
        </section>

      </div>
    </div>
  );
}