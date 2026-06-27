
// import type { Metadata } from 'next'
// import { Inter, Space_Grotesk } from 'next/font/google'
// import './globals.css'

// const inter = Inter({ subsets: ['latin'], display: 'swap' })

// const spaceGrotesk = Space_Grotesk({
//   subsets: ['latin'],
//   display: 'swap',
//   variable: '--font-space',
// })

// export const metadata: Metadata = {
//   title: 'Abu Horrara — ML Engineer & Full Stack Developer',
//   description:
//     'Portfolio of Abu Horrara — ML Engineer, Data Analyst, and Full Stack Developer based in Faisalabad, Pakistan.',
// }

// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode
// }) {
//   return (
//     <html lang="en" className={`${inter.className} ${spaceGrotesk.variable}`}>
//       <body>{children}</body>
//     </html>
//   )
// }


import type { Metadata } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import './globals.css'
import Navbar from './components/Navbar'

const inter = Inter({ subsets: ['latin'], display: 'swap' })
const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], display: 'swap', variable: '--font-space' })

export const metadata: Metadata = {
  title: 'Abu Horrara — ML Engineer & Full Stack Developer',
  description: 'Portfolio of Abu Horrara — ML Engineer, Data Analyst, and Full Stack Developer.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.className} ${spaceGrotesk.variable} h-full scroll-smooth`}>
      <body className="h-full antialiased bg-slate-950 text-slate-50">
        <Navbar />
        <main className="pt-16">
          {children}
        </main>
      </body>
    </html>
  )
}