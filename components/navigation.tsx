'use client'

import { useState, useEffect, useCallback } from 'react'
import { Menu, X } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const links = [
  { name: 'About', href: '/#about' },
  { name: 'Experience', href: '/#experience' },
  { name: 'Education', href: '/#education' },
  { name: 'Publications', href: '/#publications' },
  { name: 'Certifications', href: '/certificates' },
]

export function Navigation() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (open) {
      document.body.classList.add('nav-open')
    } else {
      document.body.classList.remove('nav-open')
    }
    return () => document.body.classList.remove('nav-open')
  }, [open])

  // Close on Escape key
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false)
    }
    if (open) window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [open])

  // Close on outside click
  const handleBackdropClick = useCallback(() => setOpen(false), [])

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 20)
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      setProgress(docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const getHref = (href: string) => {
    if (pathname === '/' && href.startsWith('/#')) return href.replace('/', '')
    return href
  }

  return (
    <>
      <div
        className="scroll-progress"
        style={{ width: `${progress}%` }}
        role="progressbar"
        aria-valuenow={Math.round(progress)}
        aria-valuemin={0}
        aria-valuemax={100}
      />

      <header
        className={`fixed left-1/2 -translate-x-1/2 z-50 transition-all duration-300 w-[calc(100%-1.5rem)] sm:w-[calc(100%-2rem)] max-w-[1200px] ${
          scrolled
            ? 'top-3 sm:top-4 rounded-[20px] sm:rounded-[24px] border border-border bg-white/70 backdrop-blur-md shadow-glass py-0.5'
            : 'top-4 sm:top-6 rounded-[20px] sm:rounded-[24px] border border-border/40 bg-white/40 backdrop-blur-sm py-0.5'
        }`}
      >
        <nav
          className="mx-auto flex h-[60px] sm:h-[72px] w-full items-center justify-between px-4 sm:px-6 md:px-8"
          aria-label="Primary"
        >
          <Link
            href={pathname === '/' ? '#home' : '/#home'}
            className="font-serif text-[18px] sm:text-[20px] md:text-[24px] font-bold tracking-tight text-ink transition-colors hover:text-accent whitespace-nowrap"
          >
            Dr. Sarabjeet Kaur
          </Link>

          {/* Desktop links */}
          <div className="hidden items-center gap-6 xl:gap-8 md:flex">
            {links.map((link) => (
              <Link
                className="text-[14px] xl:text-[15px] font-medium text-muted transition-colors hover:text-ink"
                href={getHref(link.href)}
                key={link.name}
              >
                {link.name}
              </Link>
            ))}
            <Link
              className="inline-flex h-[38px] xl:h-[42px] items-center justify-center rounded-[12px] bg-accent px-4 xl:px-5 text-[13px] xl:text-sm font-semibold text-white transition-all hover:bg-accent-hover hover:scale-[1.02] active:scale-100"
              href={pathname === '/' ? '#contact' : '/#contact'}
            >
              Get in touch
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="relative z-10 rounded-[12px] p-2 transition-colors hover:bg-white/50 md:hidden"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label="Toggle menu"
          >
            <div className="relative h-[22px] w-[22px] flex items-center justify-center">
              <span className={`absolute h-[2px] w-[18px] bg-ink rounded-full transition-all duration-300 ${open ? 'rotate-45 translate-y-0' : '-translate-y-[5px]'}`} />
              <span className={`absolute h-[2px] w-[18px] bg-ink rounded-full transition-all duration-300 ${open ? 'opacity-0 translate-x-2' : 'opacity-100'}`} />
              <span className={`absolute h-[2px] w-[18px] bg-ink rounded-full transition-all duration-300 ${open ? '-rotate-45 translate-y-0' : 'translate-y-[5px]'}`} />
            </div>
          </button>
        </nav>

        {/* Mobile menu backdrop */}
        {open && (
          <div
            className="fixed inset-0 bg-black/20 backdrop-blur-sm md:hidden z-[-1]"
            onClick={handleBackdropClick}
            aria-hidden="true"
          />
        )}

        {/* Mobile menu panel */}
        <div
          className={`absolute left-0 right-0 top-[calc(100%+8px)] overflow-hidden rounded-[20px] border border-border bg-white/95 backdrop-blur-md shadow-premium transition-all duration-300 md:hidden ${
            open
              ? 'opacity-100 translate-y-0 pointer-events-auto'
              : 'opacity-0 -translate-y-2 pointer-events-none'
          }`}
        >
          <div className="flex flex-col px-5 py-5 gap-3">
            {links.map((link) => (
              <Link
                onClick={() => setOpen(false)}
                className="py-2.5 font-serif text-lg text-ink transition-colors hover:text-accent border-b border-border/30 last:border-b-0"
                href={getHref(link.href)}
                key={link.name}
              >
                {link.name}
              </Link>
            ))}
            <Link
              href={pathname === '/' ? '#contact' : '/#contact'}
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex justify-center rounded-[12px] bg-accent px-6 py-3 font-semibold text-white transition-all hover:bg-accent-hover"
            >
              Get in touch
            </Link>
          </div>
        </div>
      </header>
    </>
  )
}