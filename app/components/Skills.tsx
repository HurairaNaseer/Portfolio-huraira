'use client'

const CATS = [
  { icon: '🧠', color: 'rgba(99,102,241,0.2)',  title: 'Data Science & ML',
    skills: ['Python','Scikit-Learn','TensorFlow','Keras','NumPy','Pandas','Matplotlib','Seaborn','Deep Learning'] },
  { icon: '📊', color: 'rgba(6,182,212,0.2)',   title: 'Data Analysis & BI',
    skills: ['Power BI','SQL','Excel (Advanced)','Dashboard Design','Statistical Analysis','EDA','Data Cleaning'] },
  { icon: '🌐', color: 'rgba(16,185,129,0.2)',  title: 'Web Development',
    skills: ['Next.js','JavaScript','React','REST APIs','Node.js','HTML/CSS','Backend Dev'] },
  { icon: '⚙️', color: 'rgba(245,158,11,0.2)', title: 'Tools & Collaboration',
    skills: ['Git','GitHub','Version Control','Jupyter','FastAPI','Streamlit'] },
]

const sec: React.CSSProperties = {
  maxWidth: 1000, margin: '0 auto', padding: '5rem 1.75rem',
}

export default function Skills() {
  return (
    <section id="skills" style={{ ...sec, background: 'linear-gradient(180deg,transparent,rgba(99,102,241,0.02),transparent)' }}>
      <div style={{ marginBottom: '2.5rem' }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
          fontSize: '0.72rem', letterSpacing: '0.12em', textTransform: 'uppercase',
          color: '#06b6d4', fontWeight: 600, marginBottom: '0.5rem' }}>
          <span style={{ width: 20, height: 1, background: '#06b6d4', display: 'inline-block' }} />
          Technical Skills
        </span>
        <h2 style={{ fontFamily: 'var(--font-space)', fontSize: 'clamp(1.7rem,4vw,2.3rem)',
          fontWeight: 700, letterSpacing: '-0.02em', color: '#fff' }}>
          Tools of the trade
        </h2>
        <p style={{ color: '#8888a4', fontSize: '0.88rem', marginTop: '0.4rem' }}>
          A curated stack for building, analyzing, and deploying intelligent systems.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: '1rem' }}>
        {CATS.map(cat => (
          <div
            key={cat.title}
            style={{
              background: '#111118', border: '1px solid rgba(255,255,255,0.09)',
              borderRadius: 14, padding: '1.25rem', transition: 'all 0.25s',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = 'rgba(99,102,241,0.3)'
              e.currentTarget.style.transform = 'translateY(-3px)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.09)'
              e.currentTarget.style.transform = 'translateY(0)'
            }}
          >
            {/* Title row */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.9rem' }}>
              <div style={{
                width: 28, height: 28, borderRadius: 8, background: cat.color,
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.9rem',
              }}>{cat.icon}</div>
              <span style={{ fontFamily: 'var(--font-space)', fontWeight: 600, color: '#fff', fontSize: '0.88rem' }}>
                {cat.title}
              </span>
            </div>

            {/* Chips */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
              {cat.skills.map(s => (
                <span key={s} style={{
                  padding: '0.22rem 0.6rem', background: '#1a1a24',
                  border: '1px solid rgba(255,255,255,0.09)', borderRadius: 5,
                  fontSize: '0.73rem', color: '#8888a4', transition: 'all 0.2s', cursor: 'default',
                }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = '#6366f1'; e.currentTarget.style.color = '#fff' }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.09)'; e.currentTarget.style.color = '#8888a4' }}
                >{s}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}