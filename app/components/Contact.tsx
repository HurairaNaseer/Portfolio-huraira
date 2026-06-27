// 'use client'

// import { useState } from 'react'

// const ITEMS = [
//   { icon: '📧', label: 'Email',     value: 'hurairanaseer817@gmail.com',                        href: null },
//   { icon: '📱', label: 'WhatsApp',  value: '+92 3476097806',                                    href: 'https://wa.me/923476097806' },
//   { icon: '🐙', label: 'GitHub',    value: 'github.com/HurairaNaseer',                         href: 'https://github.com/HurairaNaseer' },
//   { icon: '💼', label: 'LinkedIn',  value: 'linkedin.com/in/huraira-naseer',                   href: 'https://www.linkedin.com/in/huraira-naseer-5112b936a' },
//   { icon: '📍', label: 'Location',  value: 'Lahore, Pakistan',                                  href: null },
// ]

// const sec: React.CSSProperties = {
//   maxWidth: 1000, margin: '0 auto', padding: '5rem 1.75rem',
// }

// const inputStyle: React.CSSProperties = {
//   width: '100%', background: '#1a1a24',
//   border: '1px solid rgba(255,255,255,0.09)', borderRadius: 8,
//   padding: '0.62rem 0.9rem', color: '#fff', fontSize: '0.87rem',
//   outline: 'none', transition: 'border 0.2s', fontFamily: 'inherit',
// }

// const itemBase: React.CSSProperties = {
//   display: 'flex', alignItems: 'center', gap: '0.9rem',
//   padding: '0.9rem 1rem', background: '#111118',
//   border: '1px solid rgba(255,255,255,0.09)', borderRadius: 12,
//   transition: 'all 0.2s', textDecoration: 'none',
// }

// export default function Contact() {
//   const [sent, setSent] = useState(false)

//   function handleSubmit(e: React.FormEvent) {
//     e.preventDefault()
//     setSent(true)
//     setTimeout(() => setSent(false), 3500)
//   }

//   return (
//     <section id="contact" style={sec}>
//       <div style={{ marginBottom: '2.5rem' }}>
//         <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
//           fontSize: '0.72rem', letterSpacing: '0.12em', textTransform: 'uppercase',
//           color: '#06b6d4', fontWeight: 600, marginBottom: '0.5rem' }}>
//           <span style={{ width: 20, height: 1, background: '#06b6d4', display: 'inline-block' }} />
//           Contact
//         </span>
//         <h2 style={{ fontFamily: 'var(--font-space)', fontSize: 'clamp(1.7rem,4vw,2.3rem)',
//           fontWeight: 700, letterSpacing: '-0.02em', color: '#fff' }}>
//           Let&apos;s build something
//         </h2>
//         <p style={{ color: '#8888a4', fontSize: '0.88rem', marginTop: '0.4rem', maxWidth: 460 }}>
//           Open to internships, full-time roles, research collaborations, and freelance ML/data projects.
//         </p>
//       </div>

//       <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>

//         {/* ── FORM ── */}
//         <form onSubmit={handleSubmit} style={{
//           background: '#111118', border: '1px solid rgba(255,255,255,0.09)',
//           borderRadius: 14, padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem',
//         }}>
//           {[
//             { id: 'name',    label: 'Your Name',     type: 'text',  ph: 'Jane Smith' },
//             { id: 'email',   label: 'Email Address', type: 'email', ph: 'jane@company.com' },
//             { id: 'subject', label: 'Subject',       type: 'text',  ph: 'ML Engineering Role / Collaboration' },
//           ].map(f => (
//             <div key={f.id}>
//               <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: 600,
//                 color: '#8888a4', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.4rem' }}>
//                 {f.label}
//               </label>
//               <input type={f.type} placeholder={f.ph} required style={inputStyle}
//                 onFocus={e => (e.currentTarget.style.borderColor = '#6366f1')}
//                 onBlur={e => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.09)')}
//               />
//             </div>
//           ))}
//           <div>
//             <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: 600,
//               color: '#8888a4', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.4rem' }}>
//               Message
//             </label>
//             <textarea rows={4} placeholder="Tell me about the opportunity or project..." required
//               style={{ ...inputStyle, resize: 'none', height: 90 }}
//               onFocus={e => (e.currentTarget.style.borderColor = '#6366f1')}
//               onBlur={e => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.09)')}
//             />
//           </div>
//           <button type="submit" style={{
//             width: '100%', padding: '0.7rem',
//             background: sent ? 'linear-gradient(135deg,#10b981,#059669)' : 'linear-gradient(135deg,#6366f1,#8b5cf6)',
//             border: 'none', borderRadius: 8, color: '#fff',
//             fontSize: '0.88rem', fontWeight: 600, cursor: 'pointer', transition: 'all 0.25s',
//           }}>
//             {sent ? '✓ Message sent!' : 'Send Message →'}
//           </button>
//         </form>

//         {/* ── CONTACT INFO ── */}
//         <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
//           {ITEMS.map(item => {
//             // Sirf GitHub, LinkedIn, WhatsApp clickable hain
//             const isLink = item.href !== null

//             const inner = (
//               <>
//                 <div style={{
//                   width: 40, height: 40, borderRadius: 10,
//                   background: 'rgba(99,102,241,0.15)', display: 'flex',
//                   alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem', flexShrink: 0,
//                 }}>
//                   {item.icon}
//                 </div>
//                 <div>
//                   <div style={{ fontSize: '0.68rem', color: '#8888a4', textTransform: 'uppercase',
//                     letterSpacing: '0.07em', fontWeight: 600 }}>{item.label}</div>
//                   <div style={{ fontSize: '0.85rem', color: '#fff', fontWeight: 500, marginTop: 2 }}>{item.value}</div>
//                 </div>
//                 {isLink && (
//                   <div style={{ marginLeft: 'auto', color: '#6366f1', fontSize: '0.75rem' }}>↗</div>
//                 )}
//               </>
//             )

//             if (isLink) {
//               return (
//                 <a key={item.label} href={item.href!} target="_blank" rel="noopener noreferrer"
//                   style={itemBase}
//                   onMouseEnter={e => {
//                     e.currentTarget.style.borderColor = 'rgba(99,102,241,0.35)'
//                     e.currentTarget.style.transform = 'translateX(4px)'
//                     e.currentTarget.style.background = '#16162a'
//                   }}
//                   onMouseLeave={e => {
//                     e.currentTarget.style.borderColor = 'rgba(255,255,255,0.09)'
//                     e.currentTarget.style.transform = 'translateX(0)'
//                     e.currentTarget.style.background = '#111118'
//                   }}
//                 >
//                   {inner}
//                 </a>
//               )
//             }

//             // Non-clickable items (Email, Location) — sirf dark card, koi link nahi
//             return (
//               <div key={item.label} style={itemBase}>
//                 {inner}
//               </div>
//             )
//           })}

//           {/* Availability notice */}
//           <div style={{
//             padding: '1rem', marginTop: '0.3rem',
//             background: 'rgba(99,102,241,0.07)', border: '1px solid rgba(99,102,241,0.2)',
//             borderRadius: 12, fontSize: '0.8rem', color: '#8888a4', lineHeight: 1.7,
//           }}>
//             <span className="pulse-dot" style={{
//               display: 'inline-block', width: 7, height: 7, borderRadius: '50%',
//               background: '#10b981', marginRight: 6,
//             }} />
//             <span style={{ color: '#10b981', fontWeight: 600 }}>Currently available</span>
//             {' '}for ML engineering roles, data science positions, and research collaborations. Response typically within 24 hours.
//           </div>
//         </div>

//       </div>
//     </section>
//   )
// }

'use client'

import { useState } from 'react'

const ITEMS = [
  { icon: '📧', label: 'Email',    value: 'hurairanaseer817@gmail.com',                     href: null },
  { icon: '📱', label: 'WhatsApp', value: '+92 3476097806',                                 href: 'https://wa.me/923476097806' },
  { icon: '🐙', label: 'GitHub',   value: 'github.com/HurairaNaseer',                      href: 'https://github.com/HurairaNaseer' },
  { icon: '💼', label: 'LinkedIn', value: 'linkedin.com/in/huraira-naseer',                href: 'https://www.linkedin.com/in/huraira-naseer-5112b936a' },
  { icon: '📍', label: 'Location', value: 'Lahore, Pakistan',                               href: null },
]

const inputStyle: React.CSSProperties = {
  width: '100%', background: '#1a1a24',
  border: '1px solid rgba(255,255,255,0.09)', borderRadius: 8,
  padding: '0.62rem 0.9rem', color: '#fff', fontSize: '0.87rem',
  outline: 'none', transition: 'border 0.2s', fontFamily: 'inherit',
}

const itemBase: React.CSSProperties = {
  display: 'flex', alignItems: 'center', gap: '0.9rem',
  padding: '0.9rem 1rem', background: '#111118',
  border: '1px solid rgba(255,255,255,0.09)', borderRadius: 12,
  transition: 'all 0.2s', textDecoration: 'none',
}

export default function Contact() {
  const [sent, setSent] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSent(true)
    setTimeout(() => setSent(false), 3500)
  }

  return (
    <section id="contact" style={{ maxWidth: 1000, margin: '0 auto', padding: '5rem 1.5rem' }}>

      {/* Heading */}
      <div style={{ marginBottom: '2.5rem' }}>
        <span style={{
          display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
          fontSize: '0.72rem', letterSpacing: '0.12em', textTransform: 'uppercase',
          color: '#06b6d4', fontWeight: 600, marginBottom: '0.5rem',
        }}>
          <span style={{ width: 20, height: 1, background: '#06b6d4', display: 'inline-block' }} />
          Contact
        </span>
        <h2 style={{
          fontFamily: 'var(--font-space)', fontSize: 'clamp(1.7rem,4vw,2.3rem)',
          fontWeight: 700, letterSpacing: '-0.02em', color: '#fff',
        }}>
          Let&apos;s build something
        </h2>
        <p style={{ color: '#8888a4', fontSize: '0.88rem', marginTop: '0.4rem', maxWidth: 460 }}>
          Open to internships, full-time roles, research collaborations, and freelance ML/data projects.
        </p>
      </div>

      {/* Grid — 2 col desktop, 1 col mobile */}
      <div className="contact-grid">

        {/* ── FORM ── */}
        <form onSubmit={handleSubmit} style={{
          background: '#111118', border: '1px solid rgba(255,255,255,0.09)',
          borderRadius: 14, padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem',
        }}>
          {[
            { id: 'name',    label: 'Your Name',     type: 'text',  ph: 'Jane Smith' },
            { id: 'email',   label: 'Email Address', type: 'email', ph: 'jane@company.com' },
            { id: 'subject', label: 'Subject',       type: 'text',  ph: 'ML Engineering Role / Collaboration' },
          ].map(f => (
            <div key={f.id}>
              <label style={{
                display: 'block', fontSize: '0.72rem', fontWeight: 600,
                color: '#8888a4', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.4rem',
              }}>
                {f.label}
              </label>
              <input
                type={f.type} placeholder={f.ph} required style={inputStyle}
                onFocus={e => (e.currentTarget.style.borderColor = '#6366f1')}
                onBlur={e => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.09)')}
              />
            </div>
          ))}

          <div>
            <label style={{
              display: 'block', fontSize: '0.72rem', fontWeight: 600,
              color: '#8888a4', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.4rem',
            }}>
              Message
            </label>
            <textarea
              rows={4} placeholder="Tell me about the opportunity or project..." required
              style={{ ...inputStyle, resize: 'none', height: 90 }}
              onFocus={e => (e.currentTarget.style.borderColor = '#6366f1')}
              onBlur={e => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.09)')}
            />
          </div>

          <button type="submit" style={{
            width: '100%', padding: '0.7rem',
            background: sent
              ? 'linear-gradient(135deg,#10b981,#059669)'
              : 'linear-gradient(135deg,#6366f1,#8b5cf6)',
            border: 'none', borderRadius: 8, color: '#fff',
            fontSize: '0.88rem', fontWeight: 600, cursor: 'pointer', transition: 'all 0.25s',
          }}>
            {sent ? '✓ Message sent!' : 'Send Message →'}
          </button>
        </form>

        {/* ── CONTACT INFO ── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
          {ITEMS.map(item => {
            const isLink = item.href !== null

            const inner = (
              <>
                <div style={{
                  width: 40, height: 40, borderRadius: 10,
                  background: 'rgba(99,102,241,0.15)', display: 'flex',
                  alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.1rem', flexShrink: 0,
                }}>
                  {item.icon}
                </div>
                <div style={{ minWidth: 0 }}>
                  <div style={{
                    fontSize: '0.68rem', color: '#8888a4',
                    textTransform: 'uppercase', letterSpacing: '0.07em', fontWeight: 600,
                  }}>
                    {item.label}
                  </div>
                  <div style={{
                    fontSize: '0.82rem', color: '#fff', fontWeight: 500, marginTop: 2,
                    overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                  }}>
                    {item.value}
                  </div>
                </div>
                {isLink && (
                  <div style={{ marginLeft: 'auto', color: '#6366f1', fontSize: '0.75rem', flexShrink: 0 }}>↗</div>
                )}
              </>
            )

            if (isLink) {
              return (
                <a
                  key={item.label}
                  href={item.href!}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={itemBase}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = 'rgba(99,102,241,0.35)'
                    e.currentTarget.style.transform = 'translateX(4px)'
                    e.currentTarget.style.background = '#16162a'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.09)'
                    e.currentTarget.style.transform = 'translateX(0)'
                    e.currentTarget.style.background = '#111118'
                  }}
                >
                  {inner}
                </a>
              )
            }

            return (
              <div key={item.label} style={itemBase}>
                {inner}
              </div>
            )
          })}

          {/* Availability */}
          <div style={{
            padding: '1rem', marginTop: '0.3rem',
            background: 'rgba(99,102,241,0.07)',
            border: '1px solid rgba(99,102,241,0.2)',
            borderRadius: 12, fontSize: '0.8rem', color: '#8888a4', lineHeight: 1.7,
          }}>
            <span className="pulse-dot" style={{
              display: 'inline-block', width: 7, height: 7,
              borderRadius: '50%', background: '#10b981', marginRight: 6,
            }} />
            <span style={{ color: '#10b981', fontWeight: 600 }}>Currently available</span>
            {' '}for ML engineering roles, data science positions, and research collaborations. Response typically within 24 hours.
          </div>
        </div>
      </div>

      {/* Responsive */}
      <style>{`
        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2rem;
        }
        @media (max-width: 640px) {
          .contact-grid {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }
        }
      `}</style>
    </section>
  )
}