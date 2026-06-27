'use client'

const PROJECTS = [
  {
    num: '01',
    emoji: '📊',
    bg: 'linear-gradient(135deg,#1a1a2e,#16213e)',
    color: '#6366f1',
    title: 'Data Analysis Dashboard',
    desc: 'End-to-end BI dashboard transforming raw datasets into executive-level narratives — surfacing KPIs, trend lines, and anomaly flags in real time. Python ETL pipeline + Power BI front-end, cutting manual reporting by 60%.',
    tech: ['Power BI','Python','Pandas','SQL','Excel','GitHub'],
  },
  {
    num: '02',
    emoji: '🤖',
    bg: 'linear-gradient(135deg,#0f172a,#1e1b4b)',
    color: '#8b5cf6',
    title: 'ML Model for Predictive Analytics',
    desc: 'Production-grade predictive pipeline with rigorous feature engineering, cross-validation, and hyperparameter tuning. Entire workflow — from ingestion to evaluation — is version-controlled and reproducible via GitHub.',
    tech: ['Scikit-Learn','Python','NumPy','Matplotlib','Seaborn','GitHub'],
  },
  {
    num: '03',
    emoji: '❤️',
    bg: 'linear-gradient(135deg,#0c1a0c,#052e16)',
    color: '#10b981',
    title: 'Heart Disease Detection System',
    desc: 'Clinical decision-support classifier predicting cardiovascular disease risk from patient vitals. Benchmarked Logistic Regression, Random Forest, and SVM — optimized for sensitivity to minimize false negatives in triage settings.',
    tech: ['Scikit-Learn','Python','Pandas','Classification','Healthcare AI','GitHub'],
  },
]

const sec: React.CSSProperties = {
  maxWidth: 1000, margin: '0 auto', padding: '5rem 1.75rem',
}

export default function Projects() {
  return (
    <section id="projects" style={sec}>
      <div style={{ marginBottom: '2.5rem' }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
          fontSize: '0.72rem', letterSpacing: '0.12em', textTransform: 'uppercase',
          color: '#06b6d4', fontWeight: 600, marginBottom: '0.5rem' }}>
          <span style={{ width: 20, height: 1, background: '#06b6d4', display: 'inline-block' }} />
          Projects
        </span>
        <h2 style={{ fontFamily: 'var(--font-space)', fontSize: 'clamp(1.7rem,4vw,2.3rem)',
          fontWeight: 700, letterSpacing: '-0.02em', color: '#fff' }}>
          What I&apos;ve built
        </h2>
        <p style={{ color: '#8888a4', fontSize: '0.88rem', marginTop: '0.4rem' }}>
          Real problems, real solutions — with measurable outcomes.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '1.2rem' }}>
        {PROJECTS.map(p => (
          <div
            key={p.num}
            style={{
              background: '#111118', border: '1px solid rgba(255,255,255,0.09)',
              borderRadius: 14, overflow: 'hidden', display: 'flex', flexDirection: 'column',
              transition: 'all 0.28s', position: 'relative',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = 'rgba(99,102,241,0.32)'
              e.currentTarget.style.transform = 'translateY(-5px)'
              e.currentTarget.style.boxShadow = '0 20px 50px rgba(0,0,0,0.4)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.09)'
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.boxShadow = 'none'
            }}
          >
            {/* Image area */}
            <div style={{
              width: '100%', height: 130, background: p.bg,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '3rem', position: 'relative',
            }}>
              {p.emoji}
              {/* Top accent line */}
              <div style={{
                position: 'absolute', top: 0, left: 0, right: 0, height: 2,
                background: 'linear-gradient(90deg,#6366f1,#06b6d4)',
              }} />
            </div>

            {/* Content */}
            <div style={{ padding: '1.1rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
              <div style={{ fontSize: '0.7rem', color: '#6366f1', fontWeight: 700,
                letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                Project {p.num}
              </div>
              <h3 style={{ fontFamily: 'var(--font-space)', fontSize: '0.95rem', fontWeight: 600,
                color: '#fff', marginBottom: '0.6rem', lineHeight: 1.3 }}>
                {p.title}
              </h3>
              <p style={{ color: '#8888a4', fontSize: '0.8rem', lineHeight: 1.7, flex: 1 }}>{p.desc}</p>

              {/* Tech tags */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem',
                marginTop: '0.9rem', paddingTop: '0.9rem', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                {p.tech.map(t => (
                  <span key={t} style={{
                    padding: '0.18rem 0.55rem', background: 'rgba(99,102,241,0.1)',
                    border: '1px solid rgba(99,102,241,0.22)', borderRadius: 4,
                    fontSize: '0.7rem', color: '#a5b4fc', fontWeight: 500,
                  }}>{t}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}