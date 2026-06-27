'use client'

const PAPERS = [
  {
    idx: '01',
    title: 'An AI-driven multi-disease framework for early detection of pancreatic cancer and neurodegenerative disorders using synthetic EHR data',
    journal: 'Spectrum of Engineering Sciences',
    meta: 'Vol. 4, No. 5 (2026) · pp. 2002–2012',
    desc: 'Proposed PCN_Early — a unified XGBoost framework on synthetic electronic health records achieving 81% accuracy and ROC-AUC 0.8936 for simultaneous detection of pancreatic cancer and neurodegenerative disorders. Features PCN-AI: a Groq Llama3-powered conversational assistant using retrieval-augmented generation. Deployed via FastAPI + Streamlit.',
    tags: ['XGBoost','EHR Data','RAG','LLM','FastAPI','Healthcare AI','Published 2026'],
    url: 'https://thesesjournal.com/index.php/1/article/view/2929',
    pdf: 'https://thesesjournal.com/index.php/1/article/download/2929/2174',
  },
  {
    idx: '02',
    title: 'Sentiment analysis of social media data for Pakistani fashion brand monitoring using machine learning',
    journal: 'Spectrum of Engineering Sciences',
    meta: 'Vol. 4, No. 6 (2026) · pp. 1689–1703',
    desc: 'Introduced Brand Pulse — a bilingual English + Romanized Urdu brand monitoring system. Random Forest (250 estimators) achieved 94% accuracy on 10,602 data points across 7 platforms (Instagram, TikTok, Facebook, Daraz.pk) for 17 top Pakistani fashion brands. Full FastAPI + Streamlit deployment.',
    tags: ['NLP','Random Forest','Bilingual Lexicon','Brand Monitoring','FastAPI','Streamlit','Published 2026'],
    url: 'https://thesesjournal.com/index.php/1/article/view/3247',
    pdf: 'https://thesesjournal.com/index.php/1/article/download/3247/2406',
  },
]

const sec: React.CSSProperties = {
  maxWidth: 1000, margin: '0 auto', padding: '5rem 1.75rem',
}

const btnBase: React.CSSProperties = {
  display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
  padding: '0.36rem 0.9rem', borderRadius: 7, fontSize: '0.75rem',
  fontWeight: 600, textDecoration: 'none', transition: 'all 0.2s',
}

export default function Research() {
  return (
    <section id="research" style={sec}>
      <div style={{ marginBottom: '2.5rem' }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
          fontSize: '0.72rem', letterSpacing: '0.12em', textTransform: 'uppercase',
          color: '#06b6d4', fontWeight: 600, marginBottom: '0.5rem' }}>
          <span style={{ width: 20, height: 1, background: '#06b6d4', display: 'inline-block' }} />
          Research
        </span>
        <h2 style={{ fontFamily: 'var(--font-space)', fontSize: 'clamp(1.7rem,4vw,2.3rem)',
          fontWeight: 700, letterSpacing: '-0.02em', color: '#fff' }}>
          Published work
        </h2>
        <p style={{ color: '#8888a4', fontSize: '0.88rem', marginTop: '0.4rem' }}>
          Peer-reviewed papers in Spectrum of Engineering Sciences (ISSN: 3007-3138).
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {PAPERS.map(p => (
          <div
            key={p.idx}
            style={{
              background: '#111118', border: '1px solid rgba(255,255,255,0.09)',
              borderRadius: 14, padding: '1.5rem',
              display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '1.25rem',
              transition: 'all 0.25s',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = 'rgba(6,182,212,0.3)'
              e.currentTarget.style.transform = 'translateX(4px)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.09)'
              e.currentTarget.style.transform = 'translateX(0)'
            }}
          >
            {/* Index */}
            <div style={{ fontFamily: 'var(--font-space)', fontSize: '2.2rem', fontWeight: 700,
              color: 'rgba(99,102,241,0.14)', lineHeight: 1, minWidth: '2.2rem' }}>
              {p.idx}
            </div>

            <div>
              <h3 style={{ fontFamily: 'var(--font-space)', fontSize: '0.97rem', fontWeight: 600,
                color: '#fff', marginBottom: '0.3rem', lineHeight: 1.4 }}>
                {p.title}
              </h3>
              <div style={{ fontSize: '0.73rem', color: 'rgba(6,182,212,0.85)', fontWeight: 600, marginBottom: '0.6rem' }}>
                {p.journal} · {p.meta}
              </div>
              <p style={{ color: '#8888a4', fontSize: '0.8rem', lineHeight: 1.75, marginBottom: '0.75rem' }}>
                {p.desc}
              </p>

              {/* Tags */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginBottom: '0.85rem' }}>
                {p.tags.map(t => (
                  <span key={t} style={{
                    padding: '0.18rem 0.55rem', background: 'rgba(6,182,212,0.08)',
                    border: '1px solid rgba(6,182,212,0.2)', borderRadius: 4,
                    fontSize: '0.7rem', color: '#67e8f9', fontWeight: 500,
                  }}>{t}</span>
                ))}
              </div>

              {/* Buttons */}
              <div style={{ display: 'flex', gap: '0.6rem' }}>
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ ...btnBase, background: 'linear-gradient(135deg,#6366f1,#8b5cf6)', color: '#fff' }}
                  onMouseEnter={e => (e.currentTarget.style.transform = 'translateY(-1px)')}
                  onMouseLeave={e => (e.currentTarget.style.transform = 'translateY(0)')}
                >
                  ↗ View paper
                </a>
                <a
                  href={p.pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ ...btnBase, border: '1px solid rgba(255,255,255,0.15)', color: '#fff' }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = 'rgba(99,102,241,0.5)'
                    e.currentTarget.style.background = 'rgba(99,102,241,0.08)'
                    e.currentTarget.style.transform = 'translateY(-1px)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'
                    e.currentTarget.style.background = 'transparent'
                    e.currentTarget.style.transform = 'translateY(0)'
                  }}
                >
                  ↓ Download PDF
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Journal badge */}
      <div style={{
        marginTop: '1rem', padding: '0.9rem 1.1rem',
        background: '#111118', border: '1px solid rgba(99,102,241,0.2)',
        borderRadius: 12, display: 'flex', alignItems: 'center', gap: '0.8rem', flexWrap: 'wrap',
      }}>
        <div style={{ width: 32, height: 32, background: 'rgba(99,102,241,0.15)',
          borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>📰</div>
        <div style={{ fontSize: '0.8rem' }}>
          <span style={{ color: '#fff', fontWeight: 600 }}>Spectrum of Engineering Sciences</span>
          <span style={{ color: '#8888a4', marginLeft: '0.5rem', fontSize: '0.72rem' }}>ISSN: 3007-3138 · Open Access · Indexed Journal</span>
        </div>
        <a href="https://thesesjournal.com/index.php/1" target="_blank" rel="noopener noreferrer"
          style={{ marginLeft: 'auto', color: '#06b6d4', fontSize: '0.78rem', textDecoration: 'none' }}>
          Visit journal →
        </a>
      </div>
    </section>
  )
}