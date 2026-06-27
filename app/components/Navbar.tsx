// 'use client'

// import { useState, useEffect } from 'react'

// const links = ['About', 'Skills', 'Projects', 'Research', 'Contact']

// export default function Navbar() {
//   const [scrolled, setScrolled]   = useState(false)
//   const [menuOpen, setMenuOpen]   = useState(false)

//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 50)
//     window.addEventListener('scroll', onScroll)
//     return () => window.removeEventListener('scroll', onScroll)
//   }, [])

//   const navStyle: React.CSSProperties = {
//     position:        'fixed',
//     top:             0,
//     width:           '100%',
//     zIndex:          100,
//     height:          56,
//     display:         'flex',
//     alignItems:      'center',
//     justifyContent:  'space-between',
//     padding:         '0 2rem',
//     background:      scrolled ? 'rgba(10,10,15,0.96)' : 'rgba(10,10,15,0.82)',
//     backdropFilter:  'blur(18px)',
//     borderBottom:    '1px solid rgba(255,255,255,0.08)',
//     transition:      'background 0.3s',
//   }

//   return (
//     <nav style={navStyle}>
//       {/* Logo */}
//       <span className="gradient-text" style={{ fontFamily: 'var(--font-space)', fontWeight: 700, fontSize: '1.05rem' }}>
//         Abu Horrara
//       </span>

//       {/* Desktop links */}
//       <ul style={{ display: 'flex', gap: '1.75rem', listStyle: 'none', margin: 0, padding: 0 }}
//           className="desktop-nav">
//         {links.map(l => (
//           <li key={l}>
//             <a
//               href={`#${l.toLowerCase()}`}
//               style={{ color: '#8888a4', textDecoration: 'none', fontSize: '0.83rem', fontWeight: 500, transition: 'color 0.2s' }}
//               onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
//               onMouseLeave={e => (e.currentTarget.style.color = '#8888a4')}
//             >
//               {l}
//             </a>
//           </li>
//         ))}
//       </ul>

//       {/* Hire Me */}
//       <a
//         href="#contact"
//         style={{
//           padding: '0.42rem 1.1rem',
//           background: 'linear-gradient(135deg,#6366f1,#8b5cf6)',
//           borderRadius: 8,
//           color: '#fff',
//           fontSize: '0.82rem',
//           fontWeight: 600,
//           textDecoration: 'none',
//           transition: 'transform 0.2s',
//         }}
//         onMouseEnter={e => (e.currentTarget.style.transform = 'translateY(-1px)')}
//         onMouseLeave={e => (e.currentTarget.style.transform = 'translateY(0)')}
//       >
//         Hire me
//       </a>
//     </nav>
//   )
// }

'use client'

import { useState, useEffect } from 'react'

const links = ['About', 'Skills', 'Projects', 'Research', 'Contact']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        height: 60,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 1.5rem',
        background: scrolled
          ? 'rgba(10,10,15,0.98)'
          : 'rgba(10,10,15,0.92)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(99,102,241,0.15)',
        boxShadow: scrolled ? '0 4px 30px rgba(0,0,0,0.5)' : 'none',
        transition: 'all 0.3s ease',
      }}>

        {/* Logo */}
        <span style={{
          fontFamily: 'var(--font-space)',
          fontWeight: 700,
          fontSize: '1.1rem',
          background: 'linear-gradient(135deg,#6366f1,#8b5cf6,#06b6d4)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          flexShrink: 0,
        }}>
          Abu Horrara
        </span>

        {/* Desktop links — hidden on mobile */}
        <ul style={{
          display: 'flex',
          gap: '2rem',
          listStyle: 'none',
          margin: 0,
          padding: 0,
        }}
          className="desktop-links"
        >
          {links.map(l => (
            <li key={l}>
              <a
                href={`#${l.toLowerCase()}`}
                style={{
                  color: '#a0a0bc',
                  textDecoration: 'none',
                  fontSize: '0.85rem',
                  fontWeight: 500,
                  letterSpacing: '0.02em',
                  transition: 'color 0.2s',
                  padding: '0.25rem 0',
                  borderBottom: '2px solid transparent',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.color = '#fff'
                  e.currentTarget.style.borderBottomColor = '#6366f1'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.color = '#a0a0bc'
                  e.currentTarget.style.borderBottomColor = 'transparent'
                }}
              >
                {l}
              </a>
            </li>
          ))}
        </ul>

        {/* Right side — Hire Me (desktop) + Hamburger (mobile) */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>

          {/* Hire Me button — desktop only */}
          <a
            href="#contact"
            className="hire-btn"
            style={{
              padding: '0.45rem 1.2rem',
              background: 'linear-gradient(135deg,#6366f1,#8b5cf6)',
              borderRadius: 8,
              color: '#fff',
              fontSize: '0.83rem',
              fontWeight: 600,
              textDecoration: 'none',
              transition: 'all 0.2s',
              boxShadow: '0 0 16px rgba(99,102,241,0.3)',
              whiteSpace: 'nowrap',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'translateY(-1px)'
              e.currentTarget.style.boxShadow = '0 0 24px rgba(99,102,241,0.5)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.boxShadow = '0 0 16px rgba(99,102,241,0.3)'
            }}
          >
            Hire me
          </a>

          {/* Hamburger — mobile only */}
          <button
            className="hamburger-btn"
            onClick={() => setMenuOpen(o => !o)}
            style={{
              background: 'rgba(99,102,241,0.1)',
              border: '1px solid rgba(99,102,241,0.25)',
              borderRadius: 8,
              width: 40,
              height: 40,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 5,
              cursor: 'pointer',
              padding: 0,
              flexShrink: 0,
            }}
            aria-label="Toggle menu"
          >
            <span style={{
              display: 'block',
              width: 18,
              height: 2,
              background: '#fff',
              borderRadius: 2,
              transition: 'transform 0.3s ease, opacity 0.2s ease',
              transform: menuOpen ? 'translateY(7px) rotate(45deg)' : 'none',
            }} />
            <span style={{
              display: 'block',
              width: 18,
              height: 2,
              background: '#fff',
              borderRadius: 2,
              transition: 'opacity 0.2s ease',
              opacity: menuOpen ? 0 : 1,
            }} />
            <span style={{
              display: 'block',
              width: 18,
              height: 2,
              background: '#fff',
              borderRadius: 2,
              transition: 'transform 0.3s ease',
              transform: menuOpen ? 'translateY(-7px) rotate(-45deg)' : 'none',
            }} />
          </button>

        </div>
      </nav>

      {/* ── MOBILE DROPDOWN ── */}
      <div style={{
        position: 'fixed',
        top: 60,
        left: 0,
        right: 0,
        zIndex: 999,
        background: 'rgba(10,10,15,0.98)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderBottom: menuOpen ? '1px solid rgba(99,102,241,0.15)' : 'none',
        maxHeight: menuOpen ? '400px' : '0px',
        overflow: 'hidden',
        transition: 'max-height 0.4s cubic-bezier(0.4,0,0.2,1)',
      }}
        className="mobile-menu"
      >
        <div style={{ padding: '0.5rem 1.5rem 1.5rem' }}>
          {links.map((l, i) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                padding: '0.85rem 0',
                borderBottom: i < links.length - 1
                  ? '1px solid rgba(255,255,255,0.06)'
                  : 'none',
                color: '#a0a0bc',
                textDecoration: 'none',
                fontSize: '0.95rem',
                fontWeight: 500,
                transition: `color 0.2s, opacity 0.35s ease ${i * 0.06}s, transform 0.35s ease ${i * 0.06}s`,
                opacity: menuOpen ? 1 : 0,
                transform: menuOpen ? 'translateX(0)' : 'translateX(-12px)',
              }}
              onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
              onMouseLeave={e => (e.currentTarget.style.color = '#a0a0bc')}
            >
              <span style={{
                width: 6,
                height: 6,
                borderRadius: '50%',
                background: 'linear-gradient(135deg,#6366f1,#06b6d4)',
                flexShrink: 0,
              }} />
              {l}
            </a>
          ))}

          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            style={{
              display: 'block',
              marginTop: '1rem',
              padding: '0.75rem',
              background: 'linear-gradient(135deg,#6366f1,#8b5cf6)',
              borderRadius: 10,
              color: '#fff',
              textDecoration: 'none',
              textAlign: 'center',
              fontWeight: 600,
              fontSize: '0.9rem',
              boxShadow: '0 0 20px rgba(99,102,241,0.3)',
              opacity: menuOpen ? 1 : 0,
              transition: `opacity 0.35s ease 0.3s`,
            }}
          >
            Hire me ✦
          </a>
        </div>
      </div>

      {/* Backdrop */}
      {menuOpen && (
        <div
          onClick={() => setMenuOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 998,
            background: 'rgba(0,0,0,0.5)',
            backdropFilter: 'blur(3px)',
          }}
        />
      )}

      {/* Responsive CSS */}
      <style>{`
        @media (min-width: 768px) {
          .hamburger-btn { display: none !important; }
          .mobile-menu   { display: none !important; }
          .desktop-links { display: flex !important; }
        }
        @media (max-width: 767px) {
          .desktop-links { display: none !important; }
          .hire-btn      { display: none !important; }
          .hamburger-btn { display: flex !important; }
        }
      `}</style>
    </>
  )
}