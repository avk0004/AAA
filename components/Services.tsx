'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const services = [
  { num: '01', title: 'Custom Website Design', desc: 'Bespoke UI/UX design tailored to your brand\'s unique voice and business objectives.' },
  { num: '02', title: 'Responsive Development', desc: 'High-performance coding ensuring your site looks and works perfectly on every device.' },
  { num: '03', title: 'Landing Pages', desc: 'Conversion-focused pages built to turn traffic into leads and revenue.' },
  { num: '04', title: 'SEO Optimisation', desc: 'Technical and content-level SEO to help your business rank where it matters.' },
];

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (gridRef.current) {
      gsap.from(gridRef.current.querySelectorAll('.service-card'), {
        scrollTrigger: {
          trigger: gridRef.current,
          start: "top 85%",
        },
        y: 40,
        opacity: 0,
        stagger: 0.15,
        duration: 1,
        ease: "power3.out"
      });
    }
  }, []);

  return (
    <section className="section" id="services" ref={sectionRef}>
      <div className="container">
        <div className="section-head reveal">
          <span className="badge" style={{ color: 'var(--black)', background: 'var(--grey-100)' }}>Our Services</span>
          <h2 className="font-display" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '4rem' }}>
            We Build Digital Success.
          </h2>
        </div>

        <div className="services-grid" ref={gridRef}>
          {services.map((svc, index) => (
            <div key={index} className="service-card">
              <span className="svc-num">{svc.num}</span>
              <h3 className="svc-title">{svc.title}</h3>
              <p className="svc-desc">{svc.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
