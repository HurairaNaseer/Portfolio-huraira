// import Image from "next/image";

// export default function Home() {
//   return (
//     <div></div>
//   );
// }

import Navbar      from './components/Navbar'
import Hero        from './components/Hero'
import About       from './components/About'
import Skills      from './components/Skills'
import Projects    from './components/Projects'
import Research    from './components/Research'
import Contact     from './components/Contact'
import Footer      from './components/Footer'

export default function Home() {
  return (
    <main style={{ background: '#0a0a0f', position: 'relative', overflow: 'hidden' }}>
      {/* Background glow orbs */}
      <div style={{
        position: 'fixed', borderRadius: '50%', filter: 'blur(80px)',
        opacity: 0.09, pointerEvents: 'none', zIndex: 0,
        width: 420, height: 420, background: '#6366f1', top: -80, right: -80,
      }} />
      <div style={{
        position: 'fixed', borderRadius: '50%', filter: 'blur(80px)',
        opacity: 0.08, pointerEvents: 'none', zIndex: 0,
        width: 320, height: 320, background: '#06b6d4', bottom: '10%', left: -60,
      }} />

      <div style={{ position: 'relative', zIndex: 1 }}>
        <Navbar />
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Research />
        <Contact />
        <Footer />
      </div>
    </main>
  )
}