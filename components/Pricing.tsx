'use client';

const packages = [
  { 
    title: 'Basic Package', 
    price: '₹ 3,599', 
    desc: 'Perfect for landing pages and small businesses needing a clean digital presence.',
    features: ['Single Page Design', 'Responsive Dev', 'Contact Form', 'Basic SEO']
  },
  { 
    title: 'Pro Package', 
    price: '₹ 5,999', 
    desc: 'Comprehensive solutions for growing brands needing multi-page authority.',
    features: ['Multi-page Website', 'SEO Audit', 'Priority Support', 'Contact Form']
  },
];

export default function Pricing() {
  return (
    <section className="section" id="pricing">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '6rem' }}>
          <span className="badge" style={{ color: 'var(--black)', background: 'var(--grey-100)' }}>Pricing Plans</span>
          <h2 className="font-display" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}>Simple, Transparent Pricing.</h2>
        </div>

        <div className="pricing-layout">
          {packages.map((pkg, index) => (
            <div key={index} className="package-card">
              <h3 className="pkg-title">{pkg.title}</h3>
              <div style={{ fontSize: '2.5rem', fontFamily: 'var(--font-display)', margin: '1.5rem 0', color: 'var(--gold)' }}>
                {pkg.price}
              </div>
              <p style={{ opacity: 0.6 }}>{pkg.desc}</p>
              <ul className="pkg-list">
                {pkg.features.map((feature, fIndex) => (
                  <li key={fIndex}>{feature}</li>
                ))}
              </ul>
              <a href="https://forms.gle/pYxPxpgPengcSFAq9" target="_blank" rel="noopener noreferrer" className="button" style={{ marginTop: '2rem', width: '100%' }}>
                <span className="inner" style={{ width: '100%' }}>Get Started →</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
