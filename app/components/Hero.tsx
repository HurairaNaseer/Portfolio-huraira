'use client'

import { useEffect, useState } from 'react'

const ROLES = ['ML Engineer','Deep Learning', 'Data Analyst', 'Full Stack Developer', 'AI Researcher']

const sec: React.CSSProperties = {
  minHeight: '95vh',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  maxWidth: 1000,
  margin: '0 auto',
  padding: '5rem 1.75rem 3rem',
}

export default function Hero() {
  const [text, setText]       = useState('')
  const [ri, setRi]           = useState(0)
  const [ci, setCi]           = useState(0)
  const [del, setDel]         = useState(false)

  useEffect(() => {
    const role = ROLES[ri]
    const id = setTimeout(() => {
      if (!del) {
        setText(role.slice(0, ci + 1))
        if (ci + 1 === role.length) setTimeout(() => setDel(true), 1800)
        else setCi(c => c + 1)
      } else {
        setText(role.slice(0, ci - 1))
        if (ci - 1 < 0) { setDel(false); setCi(0); setRi(i => (i + 1) % ROLES.length) }
        else setCi(c => c - 1)
      }
    }, del ? 55 : 95)
    return () => clearTimeout(id)
  }, [ci, del, ri])

  return (
    <section id="home" style={sec}>
      {/* Available badge */}
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.72rem',
        letterSpacing: '0.14em', textTransform: 'uppercase', color: '#06b6d4', fontWeight: 600, marginBottom: '1.25rem' }}>
        <span className="pulse-dot" style={{
          width: 7, height: 7, borderRadius: '50%', background: '#10b981', display: 'inline-block',
        }} />
        Available for opportunities
      </div>

      {/* Title */}
      <h1 style={{
        fontFamily: 'var(--font-space)', fontSize: 'clamp(2.2rem,6vw,4rem)',
        fontWeight: 700, lineHeight: 1.08, letterSpacing: '-0.03em', color: '#fff', marginBottom: '1.2rem',
      }}>
        Building intelligent<br />
        <span className="gradient-text">
          Systems &amp;&nbsp;{text}
        </span>
        <span className="blink" style={{ color: '#6366f1' }}>|</span>
      </h1>

      {/* Sub */}
      <p style={{ color: '#8888a4', fontSize: '1rem', maxWidth: 500, marginBottom: '2rem', lineHeight: 1.8 }}>
        ML Engineer · Data Analyst · Full Stack Developer — crafting data-driven solutions
        that bridge raw insight and real-world impact.
      </p>

      {/* Buttons */}
      <div style={{ display: 'flex', gap: '0.8rem', flexWrap: 'wrap', marginBottom: '3rem' }}>
        <a href="#projects" style={{
          padding: '0.68rem 1.6rem', background: 'linear-gradient(135deg,#6366f1,#8b5cf6)',
          borderRadius: 8, color: '#fff', fontWeight: 600, fontSize: '0.88rem',
          textDecoration: 'none', boxShadow: '0 0 22px rgba(99,102,241,0.32)',
          transition: 'transform 0.2s',
        }}
          onMouseEnter={e => (e.currentTarget.style.transform = 'translateY(-2px)')}
          onMouseLeave={e => (e.currentTarget.style.transform = 'translateY(0)')}>
          View my work →
        </a>
        <a href="#contact" style={{
          padding: '0.68rem 1.6rem', background: 'transparent',
          border: '1px solid rgba(99,102,241,0.4)', borderRadius: 8,
          color: '#fff', fontWeight: 600, fontSize: '0.88rem', textDecoration: 'none',
          transition: 'all 0.2s',
        }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(99,102,241,0.1)'; e.currentTarget.style.transform = 'translateY(-2px)' }}
          onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.transform = 'translateY(0)' }}>
          Get in touch
        </a>
      </div>

      {/* Stats */}
      <div style={{ display: 'flex', gap: '2.5rem', paddingTop: '2rem',
        borderTop: '1px solid rgba(255,255,255,0.08)', flexWrap: 'wrap' }}>
        {[
          { num: '3+', lbl: 'Projects shipped' },
          { num: '2',  lbl: 'Published papers' },
          { num: '10+',lbl: 'Technologies' },
          { num: '2026', lbl: 'Expected graduation' },
        ].map(s => (
          <div key={s.lbl}>
            <div className="gradient-text" style={{ fontFamily: 'var(--font-space)', fontSize: '1.8rem', fontWeight: 700 }}>{s.num}</div>
            <div style={{ color: '#8888a4', fontSize: '0.72rem', marginTop: 2 }}>{s.lbl}</div>
          </div>
        ))}
      </div>
    </section>
  )
}


