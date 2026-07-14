import type { Metadata } from 'next'
import './globals.css'
import { profile } from '@/data/profile'

export const metadata: Metadata = {
  metadataBase: new URL('https://sarabjeet-kaur.vercel.app'),
  title: {
    default: `${profile.name} | Academic Portfolio & Research`,
    template: `%s | ${profile.name}`,
  },
  description: `Academic portfolio of ${profile.name}, ${profile.role} at ${profile.institution}. Researcher in materials science, nanomaterials, radiation shielding, and sustainable technologies.`,
  keywords: [
    'Dr. Sarabjeet Kaur',
    'CGC Landran',
    'Applied Sciences',
    'Material Science',
    'Nanomaterials',
    'Radiation Shielding',
    'Academic Portfolio',
    'Research',
    'Patents',
  ],
  openGraph: {
    title: `${profile.name} — Academic Portfolio`,
    description: `${profile.role} at ${profile.institution}. Research in materials science, nanomaterials, and sustainable technologies.`,
    type: 'website',
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <a
          href="#main"
          className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-lg bg-ink px-4 py-2 text-sm text-paper transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  )
}
