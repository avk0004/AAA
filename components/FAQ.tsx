'use client';

const faqs = [
  { q: 'How long does a project take?', a: 'Most websites take between 2 to 4 weeks depending on the complexity and content readiness. We prioritize quality and technical perfection in every build.' },
  { q: 'Do you work with global clients?', a: 'Yes, we serve ambitious brands worldwide. Our digital-first workflow allows us to collaborate seamlessly across different time zones.' },
  { q: 'Will my site be mobile-friendly?', a: 'Every site we build is mobile-first. We ensure your digital presence is flawless across all devices, from smartphones to large desktop screens.' },
  { q: 'Can I update the content myself?', a: 'Yes, we build our sites with user-friendly systems that allow you to manage text and images easily without touching any code.' },
  { q: 'Do you provide SEO services?', a: 'All our builds include foundational technical SEO. We also offer advanced SEO strategies to help your business gain visibility and drive organic traffic.' },
];

export default function FAQ() {
  return (
    <section className="section" id="faq">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '6rem' }}>
          <span className="badge" style={{ color: 'var(--black)', background: 'var(--grey-100)' }}>FAQ</span>
          <h2 className="font-display" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}>Common Questions.</h2>
        </div>

        <div className="faq-list">
          {faqs.map((faq, index) => (
            <details key={index} className="faq-item">
              <summary className="faq-summary">
                <span className="faq-q">{faq.q}</span>
                <div className="faq-plus"><span></span><span></span></div>
              </summary>
              <p className="faq-a">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
