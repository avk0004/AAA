'use client';

const projects = [
  { title: 'Bella Vista Fine Dining', category: 'Restaurant · Concept' },
  { title: 'Maison Blanc Fashion', category: 'Retail · Concept' },
];

export default function Portfolio() {
  return (
    <section className="section" style={{ background: 'var(--black)', color: 'var(--white)' }} id="work">
      <div className="container">
        <div style={{ marginBottom: '6rem' }}>
          <span className="badge" style={{ background: 'rgba(255,255,255,0.1)', color: 'var(--white)' }}>Selected Work</span>
          <h2 className="font-display" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}>Proof of Craft.</h2>
        </div>

        <div className="portfolio-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <div className="project-img">
                <div style={{ 
                  width: '100%', 
                  height: '100%', 
                  background: '#1a1a1a', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  color: 'rgba(255,255,255,0.1)', 
                  fontSize: '2rem', 
                  fontFamily: 'var(--font-display)' 
                }}>
                  {project.title.split(' ')[0]}
                </div>
              </div>
              <div className="project-info">
                <span className="project-category">{project.category}</span>
                <h3 className="project-title">{project.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
