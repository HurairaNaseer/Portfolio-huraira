

// 'use client'

// import { useEffect, useRef } from 'react'
// import Image from 'next/image' // Next.js Image import

// const BARS = [
//   { label: 'Machine Learning & AI',            pct: 90 },
//   { label: 'Data Analysis & Visualization',    pct: 85 },
//   { label: 'Full Stack Development',           pct: 80 },
// ]

// const sec: React.CSSProperties = {
//   maxWidth: 1100, // Thori si width badhai hai
//   margin: '0 auto', 
//   padding: '5rem 1.75rem',
// }

// const card: React.CSSProperties = {
//   background: '#111118', 
//   border: '1px solid rgba(255,255,255,0.09)',
//   borderRadius: 14, 
//   padding: '1.5rem',
// }

// export default function About() {
//   const ref = useRef<HTMLDivElement>(null)

//   useEffect(() => {
//     const observer = new IntersectionObserver(entries => {
//       entries.forEach(e => {
//         if (e.isIntersecting) {
//           e.target.querySelectorAll<HTMLElement>('.bar-fill').forEach(bar => {
//             const pct = bar.dataset.pct ?? '0'
//             setTimeout(() => { bar.style.width = pct + '%' }, 200)
//           })
//         }
//       })
//     }, { threshold: 0.3 })
//     if (ref.current) observer.observe(ref.current)
//     return () => observer.disconnect()
//   }, [])

//   return (
//     <section id="about" style={sec}>
//       {/* Section heading */}
//       <div style={{ marginBottom: '2.5rem' }}>
//         <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
//           fontSize: '0.72rem', letterSpacing: '0.12em', textTransform: 'uppercase',
//           color: '#06b6d4', fontWeight: 600, marginBottom: '0.5rem' }}>
//           <span style={{ width: 20, height: 1, background: '#06b6d4', display: 'inline-block' }} />
//           About me
//         </span>
//         <h2 style={{ fontFamily: 'var(--font-space)', fontSize: 'clamp(1.7rem,4vw,2.3rem)',
//           fontWeight: 700, letterSpacing: '-0.02em', color: '#fff', lineHeight: 1.15 }}>
//           Engineer by training,<br />builder by passion
//         </h2>
//       </div>

//       <div style={{ 
//         display: 'grid', 
//         // 1. Image area ko "auto" ki jagah specify kiya take bra ho sake
//         gridTemplateColumns: 'minmax(200px, 1fr) 2fr', 
//         gap: '2.5rem', 
//         alignItems: 'start' 
//       }}>
//         {/* Left: avatar + badges */}
//         <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
//           {/* ---- IMAGE CONTAINER UPDATED ---- */}
//           <div style={{
//             // 2. Image container size increased to 170x170
//             width: 170, 
//             height: 170, 
//             borderRadius: '50%',
//             overflow: 'hidden', 
//             background: 'linear-gradient(135deg,#6366f1,#8b5cf6,#06b6d4)',
//             position: 'relative', 
//             marginBottom: '1.5rem', // Thora margin bra diya
//             boxShadow: '0 0 40px rgba(99,102,241,0.2)', // Thori softer shadow
//             border: '3px solid rgba(255,255,255,0.05)', // Thora bra aur deeper border
//           }}>
//             {/* <Image 
//               src="/image.png" // APNI IMAGE KA PATH
//               alt="Abu Horrara"
//               fill 
//               style={{ objectFit: 'cover' }} 
//               priority 
//               quality={100} // 3. Image quality ko max set kiya hai pixels issues solve krne ke liye
//             /> */}
//             <Image 
//   src="/image.png" 
//   alt="Abu Horrara"
//   fill 
//   sizes="(max-width: 768px) 100vw, 170px" // Yeh error hatane ke liye zaroori hai
//   style={{ objectFit: 'cover' }} 
//   priority 
// />
//           </div>
//           {/* ---- IMAGE SECTION END ---- */}

//           <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', justifyContent: 'center' }}>
//             {['GCU Faisalabad', '🇵🇰 Pakistan', 'BS IT', '2022–2026'].map(b => (
//               <span key={b} style={{
//                 padding: '0.22rem 0.65rem', borderRadius: 999, fontSize: '0.72rem',
//                 fontWeight: 500, border: '1px solid rgba(99,102,241,0.3)',
//                 background: 'rgba(99,102,241,0.1)', color: '#a5b4fc',
//               }}>{b}</span>
//             ))}
//           </div>
//         </div>

//         {/* Right: bio + bars */}
//         <div ref={ref}>
//           <h3 style={{ fontFamily: 'var(--font-space)', fontSize: '1.05rem', fontWeight: 600, color: '#fff', marginBottom: '0.8rem' }}>
//             Hello, I&apos;m Abu Horrara 👋
//           </h3>
//           {[
//             `I'm a final-year BS Information Technology student at GC University Faisalabad with a deep passion for machine learning, data intelligence, and modern web development. I don't just build models — I build solutions that explain themselves.`,
//             `My work spans the full data pipeline: from exploratory analysis and feature engineering to deploying predictive models and surfacing insights through interactive dashboards. On the web front, I architect clean, performant applications with Next.js.`,
//           ].map((p, i) => (
//             <p key={i} style={{ color: '#8888a4', fontSize: '0.87rem', lineHeight: 1.8, marginBottom: '0.75rem' }}>{p}</p>
//           ))}

//           {/* Skill bars */}
//           <div style={{ marginTop: '1.5rem' }}>
//             {BARS.map(b => (
//               <div key={b.label} style={{ marginBottom: '1rem' }}>
//                 <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', marginBottom: '0.35rem' }}>
//                   <span style={{ color: '#8888a4' }}>{b.label}</span>
//                   <span style={{ color: '#6366f1', fontWeight: 600 }}>{b.pct}%</span>
//                 </div>
//                 <div style={{ height: 3, background: '#1a1a24', borderRadius: 999, overflow: 'hidden' }}>
//                   <div className="bar-fill" data-pct={b.pct} style={{
//                     height: '100%', background: 'linear-gradient(90deg,#6366f1,#06b6d4)', borderRadius: 999,
//                   }} />
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* Education */}
//           <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
//             <div style={{
//               width: 38, height: 38, borderRadius: '50%',
//               background: 'linear-gradient(135deg,#6366f1,#8b5cf6)',
//               display: 'flex', alignItems: 'center', justifyContent: 'center',
//               fontSize: '1rem', flexShrink: 0,
//               boxShadow: '0 0 14px rgba(99,102,241,0.35)',
//             }}>🎓</div>
//             <div>
//               <div style={{ fontFamily: 'var(--font-space)', fontWeight: 600, color: '#fff', fontSize: '0.9rem' }}>
//                 BS Information Technology
//               </div>
//               <div style={{ color: '#06b6d4', fontSize: '0.75rem', fontWeight: 600, marginBottom: '0.3rem' }}>
//                 2022–2026 · GC University Faisalabad
//               </div>
//               <p style={{ color: '#8888a4', fontSize: '0.8rem', lineHeight: 1.7 }}>
//                 Focusing on machine learning, data science, and software engineering. Active in AI research and applied ML projects.
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }

'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'

const BARS = [
  { label: 'Machine Learning & AI',         pct: 90 },
  { label: 'Data Analysis & Visualization', pct: 85 },
  { label: 'Full Stack Development',        pct: 80 },
]

export default function About() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.querySelectorAll<HTMLElement>('.bar-fill').forEach(bar => {
            const pct = bar.dataset.pct ?? '0'
            setTimeout(() => { bar.style.width = pct + '%' }, 200)
          })
        }
      })
    }, { threshold: 0.3 })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" style={{ maxWidth: 1100, margin: '0 auto', padding: '5rem 1.5rem' }}>

      {/* ── Heading ── */}
      <div style={{ marginBottom: '2.5rem' }}>
        <span style={{
          display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
          fontSize: '0.72rem', letterSpacing: '0.12em', textTransform: 'uppercase',
          color: '#06b6d4', fontWeight: 600, marginBottom: '0.5rem',
        }}>
          <span style={{ width: 20, height: 1, background: '#06b6d4', display: 'inline-block' }} />
          About me
        </span>
        <h2 style={{
          fontFamily: 'var(--font-space)', fontSize: 'clamp(1.7rem,4vw,2.3rem)',
          fontWeight: 700, letterSpacing: '-0.02em', color: '#fff', lineHeight: 1.15,
        }}>
          Engineer by training,<br />builder by passion
        </h2>
      </div>

      {/* ── Grid — stacks on mobile ── */}
      <div className="about-grid">

        {/* Left: photo + badges */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{
            width: 160, height: 160, borderRadius: '50%', overflow: 'hidden',
            background: 'linear-gradient(135deg,#6366f1,#8b5cf6,#06b6d4)',
            position: 'relative', marginBottom: '1.25rem',
            boxShadow: '0 0 40px rgba(99,102,241,0.25)',
            border: '3px solid rgba(99,102,241,0.25)',
            flexShrink: 0,
          }}>
            <Image
              src="/image.png"
              alt="Abu Horrara"
              fill
              sizes="160px"
              style={{ objectFit: 'cover' }}
              priority
            />
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', justifyContent: 'center' }}>
            {['GCU Faisalabad', '🇵🇰 Pakistan', 'BS IT', '2022–2026'].map(b => (
              <span key={b} style={{
                padding: '0.22rem 0.65rem', borderRadius: 999, fontSize: '0.72rem',
                fontWeight: 500, border: '1px solid rgba(99,102,241,0.3)',
                background: 'rgba(99,102,241,0.1)', color: '#a5b4fc',
              }}>{b}</span>
            ))}
          </div>
        </div>

        {/* Right: bio + bars + education */}
        <div ref={ref}>
          <h3 style={{
            fontFamily: 'var(--font-space)', fontSize: '1.05rem',
            fontWeight: 600, color: '#fff', marginBottom: '0.8rem',
          }}>
            Hello, I&apos;m Abu Horrara 👋
          </h3>

          {[
            `I'm a final-year BS Information Technology student at GC University Faisalabad with a deep passion for machine learning, data intelligence, and modern web development. I don't just build models — I build solutions that explain themselves.`,
            `My work spans the full data pipeline: from exploratory analysis and feature engineering to deploying predictive models and surfacing insights through interactive dashboards. On the web front, I architect clean, performant applications with Next.js.`,
          ].map((p, i) => (
            <p key={i} style={{ color: '#8888a4', fontSize: '0.87rem', lineHeight: 1.8, marginBottom: '0.75rem' }}>{p}</p>
          ))}

          {/* Skill bars */}
          <div style={{ marginTop: '1.5rem' }}>
            {BARS.map(b => (
              <div key={b.label} style={{ marginBottom: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', marginBottom: '0.35rem' }}>
                  <span style={{ color: '#8888a4' }}>{b.label}</span>
                  <span style={{ color: '#6366f1', fontWeight: 600 }}>{b.pct}%</span>
                </div>
                <div style={{ height: 3, background: '#1a1a24', borderRadius: 999, overflow: 'hidden' }}>
                  <div className="bar-fill" data-pct={b.pct} style={{
                    height: '100%',
                    background: 'linear-gradient(90deg,#6366f1,#06b6d4)',
                    borderRadius: 999,
                  }} />
                </div>
              </div>
            ))}
          </div>

          {/* Education */}
          <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
            <div style={{
              width: 38, height: 38, borderRadius: '50%',
              background: 'linear-gradient(135deg,#6366f1,#8b5cf6)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '1rem', flexShrink: 0,
              boxShadow: '0 0 14px rgba(99,102,241,0.35)',
            }}>🎓</div>
            <div>
              <div style={{ fontFamily: 'var(--font-space)', fontWeight: 600, color: '#fff', fontSize: '0.9rem' }}>
                BS Information Technology
              </div>
              <div style={{ color: '#06b6d4', fontSize: '0.75rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                2022–2026 · GC University Faisalabad
              </div>
              <p style={{ color: '#8888a4', fontSize: '0.8rem', lineHeight: 1.7 }}>
                Focusing on machine learning, data science, and software engineering. Active in AI research and applied ML projects.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Responsive styles */}
      <style>{`
        .about-grid {
          display: grid;
          grid-template-columns: 220px 1fr;
          gap: 2.5rem;
          align-items: start;
        }

        @media (max-width: 640px) {
          .about-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
        }
      `}</style>
    </section>
  )
}