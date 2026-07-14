'use client'

import {
  ArrowRight,
  ArrowUpRight,
} from 'lucide-react'
import { Navigation } from '@/components/navigation'
import { Reveal } from '@/components/reveal'
import { StatsCounter } from '@/components/stats-counter'
import { ExperienceCards } from '@/components/experience-timeline'
import { EducationSection } from '@/components/education-section'
import { PublicationsSection } from '@/components/publications-section'
import { profile } from '@/data/profile'

export default function Home() {
  return (
    <>
      <Navigation />
      <main id="main" className="grain overflow-hidden bg-bg">
        {/* ──────────────── HERO ──────────────── */}
        <section id="home" className="relative min-h-[100dvh] flex items-center bg-bg pt-[100px] sm:pt-[120px] pb-[60px] sm:pb-[80px] px-5 sm:px-8 md:px-12 lg:px-20">
          <div className="mx-auto w-full max-w-[1400px]">
            <div className="grid gap-10 sm:gap-12 lg:gap-[80px] lg:grid-cols-[55%_45%] items-center">

              {/* Left Column */}
              <Reveal className="order-2 lg:order-1 flex flex-col justify-center">
                <p className="mb-4 sm:mb-6 flex items-center gap-2 sm:gap-3 text-caption font-bold uppercase tracking-[.22em] text-accent flex-wrap">
                  <span className="h-px w-8 sm:w-10 bg-accent shrink-0" />
                  Professor • Researcher • Educator
                </p>

                <h1 className="text-display max-w-[650px] text-ink">
                  Advancing Research. <br />
                  Empowering Education.
                </h1>

                <p className="mt-5 sm:mt-8 max-w-[580px] text-body text-muted font-sans leading-[1.7] sm:leading-[1.8]">
                  Bridging scientific inquiry with evidence-based teaching to inspire and empower the next generation of learners.
                </p>

                <div className="mt-6 sm:mt-10 flex flex-col sm:flex-row gap-3 sm:gap-5 w-full sm:w-auto">
                  <a
                    className="group inline-flex h-[52px] sm:h-[58px] w-full sm:w-auto items-center justify-center gap-2 rounded-[14px] sm:rounded-[16px] bg-accent px-6 sm:px-[30px] text-sm font-semibold text-white transition-all duration-300 hover:bg-accent-hover hover:-translate-y-0.5 hover:shadow-soft hover:scale-[1.02] active:scale-100"
                    href="#publications"
                  >
                    View Publications
                    <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                  </a>
                  <a
                    className="group inline-flex h-[52px] sm:h-[58px] w-full sm:w-auto items-center justify-center gap-2 rounded-[14px] sm:rounded-[16px] border border-border bg-white/40 backdrop-blur-sm px-6 sm:px-[30px] text-sm font-semibold text-ink transition-all duration-300 hover:bg-neutral-100/60 hover:-translate-y-0.5 hover:scale-[1.02] active:scale-100"
                    href="/certificates"
                  >
                    View Certifications
                    <ArrowUpRight size={16} className="text-muted transition-colors group-hover:text-ink" />
                  </a>
                </div>
              </Reveal>

              {/* Right Column: Hero Image Card */}
              <Reveal delay={0.15} className="order-1 lg:order-2 flex justify-center items-center">
                <div className="bg-white border border-border/80 p-4 sm:p-6 md:p-8 lg:p-10 rounded-[20px] sm:rounded-card shadow-soft w-full max-w-[400px] sm:max-w-[500px] flex justify-center items-center">
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[24px] sm:rounded-[32px] bg-bg shadow-glass">
                    <img
                      src="/hero-portrait.png"
                      alt="Dr. Sarabjeet Kaur - Portrait"
                      className="h-full w-full object-cover"
                      loading="eager"
                    />
                    <div className="absolute inset-0 rounded-[24px] sm:rounded-[32px] ring-1 ring-inset ring-ink/5" />
                  </div>
                </div>
              </Reveal>

            </div>
          </div>
        </section>

        {/* ──────────────── NUMBERS/STATS ──────────────── */}
        <section id="stats" className="py-10 sm:py-12 px-5 sm:px-8 md:px-12 lg:px-20 bg-bg">
          <div className="relative overflow-hidden bg-accent rounded-[24px] sm:rounded-[32px] md:rounded-[48px] py-10 sm:py-12 md:py-16 px-4 sm:px-6 md:px-12 shadow-premium">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>

            <div className="relative mx-auto w-full max-w-[1400px]">
              <Reveal>
                <div className="flex flex-row justify-between sm:grid sm:grid-cols-5 gap-1 sm:gap-8 lg:gap-12 text-center w-full">
                  {[
                     { label: 'Years Experience', value: 18, suffix: '+' },
                     { label: 'Research Papers', value: 50, suffix: '+' },
                     { label: 'Students Guided', value: 1000, suffix: '+' },
                     { label: 'Research Projects', value: 50, suffix: '+' },
                     { label: 'Patents & Awards', value: 10, suffix: '+' }
                  ].map((stat, i) => (
                    <div key={stat.label} className="flex flex-col items-center">
                      <p className="text-[clamp(1.1rem,4vw,3.5rem)] min-[375px]:text-[clamp(1.25rem,4vw,3.5rem)] font-serif font-bold text-white mb-1 sm:mb-3 leading-none">
                        <StatsCounter stats={[stat]} variant="inline" />
                      </p>
                      <p className="text-[7px] min-[375px]:text-[8px] sm:text-[11px] md:text-caption font-bold uppercase tracking-wider sm:tracking-[.2em] text-white/80 max-w-[65px] sm:max-w-[160px] leading-[1.2] sm:leading-tight">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ──────────────── ABOUT ──────────────── */}
        <section id="about" className="section bg-white border-b border-border">
          <div className="mx-auto w-full max-w-[1000px] text-center flex flex-col items-center justify-center">
            <Reveal>
              <h2 className="text-display text-ink mb-4 sm:mb-6 font-serif font-extrabold leading-none tracking-tight">
                About
              </h2>
              <div className="flex items-center justify-center gap-3 sm:gap-4 mb-6 sm:mb-8">
                <span className="h-[3px] sm:h-[4px] w-16 sm:w-20 lg:w-28 bg-accent rounded-full" />
                <span className="h-3 w-3 sm:h-3.5 sm:w-3.5 rounded-full bg-accent" />
                <span className="h-[3px] sm:h-[4px] w-16 sm:w-20 lg:w-28 bg-accent rounded-full" />
              </div>
              <p className="text-h3 sm:text-h2 text-accent font-serif italic max-w-[90%] sm:max-w-[850px] mx-auto leading-relaxed">
                {profile.aboutHeading}
              </p>
            </Reveal>

            <div className="mt-8 sm:mt-12 text-[clamp(1rem,2vw,1.5rem)] font-serif text-muted leading-[1.7] sm:leading-[1.8] text-center max-w-[90%] sm:max-w-[900px]">
              <Reveal delay={0.1}>
                <p>
                  {profile.about.biography}
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ──────────────── EXPERIENCE ──────────────── */}
        <section id="experience" className="section bg-bg border-b border-border/40">
          <div className="mx-auto w-full max-w-[1400px] text-center flex flex-col items-center justify-center">
            <Reveal>
              <h2 className="text-display text-ink mb-4 sm:mb-6 font-serif font-extrabold leading-none tracking-tight">
                Experience
              </h2>
              <div className="flex items-center justify-center gap-3 sm:gap-4 mb-6 sm:mb-8">
                <span className="h-[3px] sm:h-[4px] w-16 sm:w-20 lg:w-28 bg-accent rounded-full" />
                <span className="h-3 w-3 sm:h-3.5 sm:w-3.5 rounded-full bg-accent" />
                <span className="h-[3px] sm:h-[4px] w-16 sm:w-20 lg:w-28 bg-accent rounded-full" />
              </div>
              <p className="text-h3 sm:text-h2 text-accent font-serif italic max-w-[90%] sm:max-w-[850px] mx-auto leading-relaxed">
                18+ Years of Academic Excellence & Innovation
              </p>
            </Reveal>

            <div className="mt-10 sm:mt-16 w-full px-4 sm:px-6 md:px-0">
              <ExperienceCards />
            </div>
          </div>
        </section>

        {/* ──────────────── EDUCATION ──────────────── */}
        <section id="education" className="section bg-white border-t border-b border-border">
          <div className="mx-auto w-full max-w-[1400px] text-center flex flex-col items-center justify-center">
            <Reveal>
              <h2 className="text-display text-ink mb-4 sm:mb-6 font-serif font-extrabold leading-none tracking-tight">
                Education
              </h2>
              <div className="flex items-center justify-center gap-3 sm:gap-4 mb-6 sm:mb-8">
                <span className="h-[3px] sm:h-[4px] w-16 sm:w-20 lg:w-28 bg-accent rounded-full" />
                <span className="h-3 w-3 sm:h-3.5 sm:w-3.5 rounded-full bg-accent" />
                <span className="h-[3px] sm:h-[4px] w-16 sm:w-20 lg:w-28 bg-accent rounded-full" />
              </div>
              <p className="text-h3 sm:text-h2 text-accent font-serif italic max-w-[90%] sm:max-w-[850px] mx-auto leading-relaxed">
                A strong academic foundation built across Management, Commerce, Economics, and Education, complemented by continuous professional learning.
              </p>
            </Reveal>

            <div className="mt-10 sm:mt-16 w-full px-4 sm:px-6 md:px-0">
              <EducationSection />
            </div>
          </div>
        </section>

        {/* ──────────────── PUBLICATIONS ──────────────── */}
        <PublicationsSection />

        {/* ──────────────── CONTACT / CTA ──────────────── */}
        <section id="contact" className="section bg-bg">
          <div className="mx-auto w-full max-w-[1400px] flex flex-col items-center justify-center text-center">
            <Reveal>
              <p className="mb-4 sm:mb-6 flex items-center justify-center gap-2 sm:gap-3 text-caption font-bold uppercase tracking-[.22em] text-accent flex-wrap">
                <span className="h-px w-8 sm:w-10 bg-accent shrink-0" />
                Get in touch
                <span className="h-px w-8 sm:w-10 bg-accent shrink-0" />
              </p>
              <h2 className="text-h2 sm:text-[clamp(2rem,5vw,3.5rem)] md:text-[56px] lg:text-[64px] font-serif font-extrabold leading-[1.1] tracking-tight text-ink max-w-[90%] sm:max-w-[700px] mx-auto mb-6 sm:mb-10">
                Let&apos;s connect for academic collaboration.
              </h2>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 sm:gap-3 rounded-[14px] sm:rounded-[16px] bg-accent px-6 sm:px-8 py-3.5 sm:py-4 text-[15px] sm:text-lg font-bold text-white transition-all duration-300 hover:bg-accent-hover hover:scale-[1.02] hover:shadow-premium active:scale-100 min-h-[48px] sm:min-h-0"
              >
                Connect on LinkedIn
                <ArrowUpRight size={20} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </Reveal>
          </div>
        </section>
      </main>

      {/* ──────────────── FOOTER ──────────────── */}
      <footer className="bg-white py-12 sm:py-16 text-ink border-t border-border">
        <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:gap-12 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 pb-10 sm:pb-12 border-b border-border">

            {/* Column 1: Identity */}
            <div className="sm:col-span-2 md:col-span-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-accent animate-pulse shrink-0" />
                <p className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-ink">
                  {profile.name}
                </p>
              </div>
              <p className="text-caption text-muted leading-relaxed max-w-[300px]">
                Assistant Professor · Department of Applied Sciences
              </p>
            </div>

            {/* Column 2: Navigation */}
            <div>
              <h4 className="text-caption font-bold uppercase tracking-[.15em] text-ink mb-4">Navigation</h4>
              <ul className="space-y-2 sm:space-y-2.5 text-caption font-medium text-muted">
                <li><a href="#about" className="hover:text-accent transition-colors">About</a></li>
                <li><a href="#experience" className="hover:text-accent transition-colors">Experience</a></li>
                <li><a href="#education" className="hover:text-accent transition-colors">Education</a></li>
                <li><a href="#publications" className="hover:text-accent transition-colors">Publications</a></li>
                <li><a href="/certificates" className="hover:text-accent transition-colors">Certifications</a></li>
              </ul>
            </div>

            {/* Column 3: Connect */}
            <div>
              <h4 className="text-caption font-bold uppercase tracking-[.15em] text-ink mb-4">Connect</h4>
              <ul className="space-y-2 sm:space-y-2.5 text-caption font-medium text-muted">
                <li>
                  <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-accent transition-colors inline-flex items-center gap-1 min-h-[44px] sm:min-h-0">
                    LinkedIn <ArrowUpRight size={12} />
                  </a>
                </li>
              </ul>
              <a
                href="#home"
                className="mt-4 sm:mt-6 inline-flex h-10 items-center justify-center rounded-[8px] bg-bg border border-border px-4 text-xs font-semibold text-ink transition-colors hover:bg-neutral-100 min-h-[44px] sm:min-h-0"
              >
                Back to top
              </a>
            </div>

          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-6 pt-8 sm:pt-12 text-[11px] sm:text-caption font-semibold uppercase tracking-[.12em] sm:tracking-[.15em] text-muted/60">
            <div>
              &copy; {new Date().getFullYear()} &mdash; All rights reserved.
            </div>
            <div>
              Made by <a href="https://www.linkedin.com/in/harjot-singh-a47b4a378" target="_blank" rel="noreferrer" className="text-accent hover:underline transition-all">Harjot Singh</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}