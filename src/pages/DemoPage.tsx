import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import HeroSection from '../components/HeroSection';
import PhoneMockup from '../components/PhoneMockup';
import FeatureGrid from '../components/FeatureGrid';

export interface BizData {
  name: string;
  industry: string;
  city: string;
  booking: string;
}

export default function DemoPage() {
  const [searchParams] = useSearchParams();
  const [data, setData] = useState<BizData>({
    name: 'Your Business',
    industry: 'Home Service',
    city: 'City',
    booking: 'https://calendly.com/'
  });

  useEffect(() => {
    setData({
      name: searchParams.get('biz_name') || 'Your Business',
      industry: searchParams.get('industry') || 'Home Service',
      city: searchParams.get('city') || 'City',
      booking: searchParams.get('booking') || 'https://calendly.com/'
    });
  }, [searchParams]);

  return (
    <>
      <div className="bg-wave" />
      
      {/* Decorative floaties */}
      <div className="floatie" style={{ top: '15%', left: '5%', width: '120px', height: '120px', animationDelay: '0s' }}></div>
      <div className="floatie" style={{ top: '65%', right: '8%', width: '200px', height: '200px', animationDelay: '2s' }}></div>
      <div className="floatie" style={{ bottom: '10%', left: '15%', width: '80px', height: '80px', animationDelay: '4s' }}></div>

      {/* ── Navbar ── */}
      <header style={{ position: 'sticky', top: 0, zIndex: 100, background: 'rgba(4, 11, 22, 0.8)', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(56, 189, 248, 0.1)' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem 1.5rem', flexWrap: 'wrap', gap: '1.5rem' }}>
          <div>
            <img src="/logo.png" alt="Elegant Options" style={{ height: '70px', objectFit: 'contain' }} />
          </div>
          <a href={data.booking} target="_blank" rel="noreferrer" className="btn btn-secondary" style={{ padding: '0.6rem 1.25rem', fontSize: '0.85rem' }}>
            Book a Strategy Call
          </a>
        </div>
      </header>

      {/* ── MAIN HERO GRID ── */}
      <main className="container section-pad" style={{ paddingTop: '8rem', paddingBottom: '8rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6rem', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ flex: '1 1 550px' }}>
            <HeroSection data={data} />
          </div>
          <div style={{ flexShrink: 0, margin: '0 auto' }}>
            <PhoneMockup data={data} />
          </div>
        </div>
      </main>

      <div className="section-divider" style={{ marginBottom: '4rem' }} />

      {/* ── Features Card Grid ── */}
      <section className="section-pad" style={{ paddingTop: 0 }}>
        <FeatureGrid data={data} />
      </section>

      {/* ── Footer ── */}
      <footer style={{ textAlign: 'center', padding: '3rem 1.5rem', color: 'var(--col-text-sub)', fontSize: '0.8125rem', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <p style={{ marginBottom: '1rem' }}>Powered by Elegant Options AI © 2026</p>
        <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center' }}>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Contact Support</a>
        </div>
      </footer>
    </>
  );
}
