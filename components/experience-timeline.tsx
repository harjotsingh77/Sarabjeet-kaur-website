'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, Variants } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface ExperienceCard {
  title: string
  company: string
  role: string
  duration: string
  description: string
  skills: string[]
  technologies: string[]
  achievement: string
  gradient: string
  gradientText: string
}

const experienceData: ExperienceCard[] = [
  {
    title: 'Academic Teaching',
    company: 'Multiple Academic Institutions',
    role: 'Assistant Professor',
    duration: '2009 – Present',
    description: 'Delivering undergraduate and postgraduate courses across Commerce, Applied Sciences, and Mathematics with 18+ years of excellence.',
    skills: ['Curriculum Design', 'Student Mentoring', 'Assessment', 'Research'],
    technologies: ['Google Classroom', 'LMS', 'SPSS', 'Excel'],
    achievement: '18+ years across 8 academic institutions',
    gradient: 'from-[#7A8B57] to-[#6C7D4A]',
    gradientText: 'text-white',
  },
  {
    title: 'Research & Publishing',
    company: 'Frontiers, Routledge, ACS & More',
    role: 'Independent Researcher & Author',
    duration: '2018 – Present',
    description: 'Publishing peer-reviewed research in Material Science, Radiation Shielding, and Green Nanotechnology in high-impact journals.',
    skills: ['Research Methodology', 'Scientific Writing', 'Data Analysis', 'Peer Review'],
    technologies: ['LaTeX', 'Mendeley', 'MATLAB', 'SPSS'],
    achievement: '50+ research publications in indexed journals',
    gradient: 'from-[#7A8B57] to-[#6C7D4A]',
    gradientText: 'text-white',
  },
  {
    title: 'Education Venture',
    company: 'S.K. Tuitions & Coaching Centre',
    role: 'Founder & Head',
    duration: '2008 – Present',
    description: 'Built a highly successful coaching venture providing specialized instruction in Mathematics, Commerce, and Economics.',
    skills: ['Entrepreneurship', 'Business Management', 'Coaching', 'Counseling'],
    technologies: ['Zoom', 'Google Classroom', 'Canva', 'WhatsApp Business'],
    achievement: '500+ students coached with national merits',
    gradient: 'from-[#7A8B57] to-[#6C7D4A]',
    gradientText: 'text-white',
  },
  {
    title: 'Research Support Hub',
    company: 'S.K. Complete Research & Writing Support',
    role: 'Founder',
    duration: '2018 – Present',
    description: 'Assisting postgraduates and doctoral candidates in research methodology, qualitative inquiry, and academic publication.',
    skills: ['Qualitative Coding', 'Literature Review', 'Thesis Guidance', 'Publishing'],
    technologies: ['ChatGPT', 'Claude', 'Google Scholar', 'LaTeX'],
    achievement: '50+ scholars supported toward publication',
    gradient: 'from-[#7A8B57] to-[#6C7D4A]',
    gradientText: 'text-white',
  },
  {
    title: 'Faculty Leadership',
    company: 'Maghi Memorial College & Universities',
    role: 'Associate Professor',
    duration: '2015 – 2024',
    description: 'Led academic committees, spearheaded quality assurance programs, and organized national-level faculty development initiatives.',
    skills: ['Academic Leadership', 'Quality Assurance', 'Team Management', 'FDP Organization'],
    technologies: ['MS Teams', 'Google Workspace', 'SPSS', 'Excel'],
    achievement: 'Led national faculty development programs',
    gradient: 'from-[#7A8B57] to-[#6C7D4A]',
    gradientText: 'text-white',
  },
]

const cardStagger: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
}

const cardItem: Variants = {
  hidden: { opacity: 0, y: 40, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: 'spring', stiffness: 80, damping: 16 },
  },
}

function FlipCard({ card }: { card: ExperienceCard }) {
  const [isFlipped, setIsFlipped] = useState(false)

  return (
    <motion.div
      variants={cardItem}
      className="group cursor-pointer"
      style={{ perspective: '1000px' }}
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <motion.div
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative w-full min-h-[340px] sm:min-h-[420px] md:min-h-[460px]"
      >
        {/* ── FRONT ── */}
        <div
          style={{ backfaceVisibility: 'hidden' }}
          className={`absolute inset-0 rounded-[20px] sm:rounded-[24px] bg-gradient-to-br ${card.gradient} flex items-center justify-center p-6 sm:p-10 shadow-lg border border-white/10 transition-shadow duration-300 group-hover:shadow-2xl group-hover:-translate-y-1 sm:group-hover:-translate-y-2`}
        >
          <h3 className={`text-2xl sm:text-3xl md:text-4xl font-serif font-bold ${card.gradientText} text-center leading-tight tracking-tight`}>
            {card.title}
          </h3>
        </div>

        {/* ── BACK ── */}
        <div
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
          className="absolute inset-0 rounded-[20px] sm:rounded-[24px] bg-white/90 backdrop-blur-xl border border-border/60 shadow-xl p-5 sm:p-6 md:p-8 flex flex-col justify-between overflow-y-auto"
        >
          <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${card.gradient} rounded-t-[20px] sm:rounded-t-[24px]`} />

          <div className="space-y-3 sm:space-y-4 mt-2">
            <h4 className="text-[17px] sm:text-xl font-serif font-bold text-ink leading-tight">{card.title}</h4>
            <div>
              <p className="text-[13px] sm:text-sm font-semibold text-accent">{card.role}</p>
              <p className="text-[11px] sm:text-xs text-muted mt-0.5">{card.company}</p>
              <p className="text-[11px] sm:text-xs text-muted/70 mt-0.5">{card.duration}</p>
            </div>
            <p className="text-[12px] sm:text-sm text-muted leading-relaxed">
              {card.description}
            </p>
          </div>

          <div className="space-y-3 sm:space-y-4 mt-4 sm:mt-6">
            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {card.skills.slice(0, 4).map((skill) => (
                <span
                  key={skill}
                  className="rounded-full bg-neutral-100 px-2.5 sm:px-3 py-1 text-[10px] sm:text-[11px] font-medium text-muted"
                >
                  {skill}
                </span>
              ))}
            </div>

            <div className="flex items-start gap-1.5 sm:gap-2">
              <span className="text-xs sm:text-sm shrink-0 mt-0.5 sm:mt-0">🏆</span>
              <p className="text-[12px] sm:text-sm font-medium text-ink leading-snug">{card.achievement}</p>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export function ExperienceCards() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return

    function checkScroll() {
      if (!el) return
      setCanScrollLeft(el.scrollLeft > 10)
      setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10)
    }

    el.addEventListener('scroll', checkScroll, { passive: true })
    checkScroll()

    return () => el.removeEventListener('scroll', checkScroll)
  }, [])

  const scroll = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return
    const container = scrollRef.current
    const card = container.children[0] as HTMLElement
    const cardWidth = card?.offsetWidth || 340
    const gap = 24
    const distance = cardWidth + gap
    container.scrollBy({
      left: direction === 'left' ? -distance : distance,
      behavior: 'smooth',
    })
  }

  return (
    <div className="relative">
      {/* Arrow Buttons */}
      {canScrollLeft && (
        <button
          onClick={() => scroll('left')}
          className="absolute -left-3 sm:-left-5 md:-left-14 top-1/2 -translate-y-1/2 z-10 h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-white border border-border shadow-lg flex items-center justify-center text-ink hover:bg-neutral-50 hover:scale-105 transition-all duration-200 cursor-pointer"
          aria-label="Scroll left"
        >
          <ChevronLeft size={18} className="sm:hidden" />
          <ChevronLeft size={22} className="hidden sm:block" />
        </button>
      )}
      {canScrollRight && (
        <button
          onClick={() => scroll('right')}
          className="absolute -right-3 sm:-right-5 md:-right-14 top-1/2 -translate-y-1/2 z-10 h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-white border border-border shadow-lg flex items-center justify-center text-ink hover:bg-neutral-50 hover:scale-105 transition-all duration-200 cursor-pointer"
          aria-label="Scroll right"
        >
          <ChevronRight size={18} className="sm:hidden" />
          <ChevronRight size={22} className="hidden sm:block" />
        </button>
      )}

      <motion.div
        ref={scrollRef}
        variants={cardStagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
        className="flex gap-4 sm:gap-6 overflow-x-auto snap-x snap-mandatory pb-4 scrollbar-hide px-1 sm:px-2"
        style={{ WebkitOverflowScrolling: 'touch', scrollBehavior: 'smooth' }}
      >
        {experienceData.map((card) => (
          <div key={card.title} className="snap-center shrink-0 w-[82vw] max-w-[320px] sm:max-w-[380px] md:w-[400px]">
            <FlipCard card={card} />
          </div>
        ))}
      </motion.div>

      {/* Dot indicators for mobile */}
      <div className="flex justify-center gap-2 mt-4 sm:hidden">
        {experienceData.map((_, i) => (
          <button
            key={i}
            className="h-2 w-2 rounded-full bg-border/60 transition-colors"
            aria-label={`Go to card ${i + 1}`}
          />
        ))}
      </div>
    </div>
  )
}