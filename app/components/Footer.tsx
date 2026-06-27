'use client'

export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid rgba(255,255,255,0.08)',
      padding: '1.5rem',
      textAlign: 'center',
    }}>
      <p style={{ color: '#8888a4', fontSize: '0.82rem' }}>
        Designed &amp; built by{' '}
        <span style={{ color: '#fff', fontWeight: 600 }}>Abu Horrara</span>
        {' '}· BS IT, GC University Faisalabad · 2026
      </p>
      <p style={{ color: 'rgba(136,136,164,0.5)', fontSize: '0.73rem', marginTop: '0.3rem' }}>
        ML Engineer · Data Analyst · Full Stack Developer
      </p>
    </footer>
  )
}