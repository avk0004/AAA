'use client';

import { useState } from 'react';
import Loader from '@/components/Loader';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import Services from '@/components/Services';
import Process from '@/components/Process';
import Portfolio from '@/components/Portfolio';
import Pricing from '@/components/Pricing';
import FAQ from '@/components/FAQ';
import Footer from '@/components/Footer';
import CustomCursor from '@/components/CustomCursor';

export default function Home() {
  const [loading, setLoading] = useState(true);

  const handleLoaderComplete = () => {
    setLoading(false);
    document.body.classList.remove('no-scroll');
  };

  return (
    <main>
      <div className="noise-overlay"></div>
      <CustomCursor />
      <Loader onComplete={handleLoaderComplete} />
      
      {!loading && (
        <>
          <Navbar />
          <Hero />
          <Marquee />
          <Services />
          
          <section className="section" style={{ background: 'var(--grey-100)' }} id="about">
            <div className="container why-grid">
              <div className="why-left">
                <span className="badge" style={{ color: 'var(--black)', background: 'var(--white)' }}>Why Four Root Digital</span>
                <h2 className="why-title">We Don&apos;t Just Build Websites. We Build Systems.</h2>
                <p style={{ fontSize: '1.1rem', opacity: 0.7, marginBottom: '2.5rem' }}>
                  Our approach combines aesthetic excellence with technical precision to drive measurable business growth.
                </p>
                <a href="#pricing" className="button">
                  <span className="inner">Work With Us</span>
                </a>
              </div>

              <div className="why-right">
                <div className="promise-grid">
                  {[
                    { num: '01', title: 'Strategy First', desc: 'We analyze your business goals before a single line of code is written.' },
                    { num: '02', title: 'Premium Aesthetics', desc: 'High-end designs that position your brand at the top of your industry.' },
                    { num: '03', title: 'Performance Led', desc: 'Lightning-fast load times for better SEO and higher user retention.' },
                    { num: '04', title: 'Global Reach', desc: 'Serving ambitious brands across the globe from our digital-first studio.' },
                  ].map((p, i) => (
                    <div key={i} className="promise-item">
                      <span className="p-num">{p.num}</span>
                      <div className="p-content">
                        <h3>{p.title}</h3>
                        <p>{p.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <Process />
          <Portfolio />
          <Pricing />
          
          <section className="section" style={{ background: 'var(--grey-100)' }}>
            <div className="container">
              <div style={{ textAlign: 'center' }}>
                <span className="badge" style={{ color: 'var(--black)', background: 'var(--white)' }}>Insights</span>
                <h2 className="font-display" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '2rem' }}>Digital Journal</h2>
                <div style={{ padding: '4rem', border: '1px dashed var(--grey-300)', borderRadius: 'var(--radius)', color: 'var(--grey-800)', opacity: 0.5 }}>
                  Insights & Articles Coming Soon.
                </div>
              </div>
            </div>
          </section>

          <FAQ />
          <Footer />
        </>
      )}
    </main>
  );
}
