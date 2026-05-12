'use client';

const steps = [
  { num: 1, title: 'Discover', desc: 'Deep dive into your business, competitors, and target audience.' },
  { num: 2, title: 'Design', desc: 'Crafting high-fidelity UI/UX mockups for your approval.' },
  { num: 3, title: 'Develop', desc: 'Building your site with clean, scalable, and modern code.' },
  { num: 4, title: 'Deploy', desc: 'Launching your site and ensuring everything is optimized.' },
];

export default function Process() {
  return (
    <section className="section" id="process">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '6rem' }}>
          <span className="badge" style={{ color: 'var(--black)', background: 'var(--grey-100)' }}>The Roadmap</span>
          <h2 className="font-display" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}>Our Proven Process.</h2>
        </div>

        <div className="process-grid">
          {steps.map((step, index) => (
            <div key={index} className="process-card">
              <div className="pr-icon">{step.num}</div>
              <h3 className="pr-title">{step.title}</h3>
              <p className="pr-desc">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
