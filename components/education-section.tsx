'use client'

import { motion, Variants } from 'framer-motion'
import { GraduationCap, Star } from 'lucide-react'

interface EducationItem {
  degree: string
  university: string
  year?: string
  isHighest?: boolean
}

const educationData: EducationItem[] = [
  {
    degree: 'Ph.D. in Management',
    university: 'RIMT University',
    year: '2025',
    isHighest: true,
  },
  {
    degree: 'M.A. Economics',
    university: 'Panjab University',
    year: '2014',
  },
  {
    degree: 'M.Com (Master of Commerce)',
    university: 'Himachal Pradesh University',
    year: '2011',
  },
  {
    degree: 'Bachelor of Education (B.Ed.)',
    university: 'Panjab University',
    year: '2009',
  },
  {
    degree: 'Bachelor of Commerce (B.Com)',
    university: 'Panjab University',
    year: '2008',
  },
]

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 60, damping: 15 },
  },
}

export function EducationSection() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-[1000px]">

        {/* Education Timeline */}
        <div className="relative space-y-6 sm:space-y-8 md:space-y-12">
          {/* Vertical line */}
          <div className="absolute left-[20px] sm:left-[24px] md:left-[140px] top-4 bottom-4 w-[2px] bg-gradient-to-b from-accent/50 via-accent/20 to-transparent" />

          {educationData.map((item, idx) => (
            <motion.div
              key={idx}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={fadeUp}
              className="relative flex flex-col md:flex-row gap-4 sm:gap-6 md:gap-12 group"
            >
              {/* Year - Desktop only (Left side) */}
              <div className="hidden md:flex shrink-0 w-[100px] justify-end pt-4">
                <span className="text-[18px] font-bold text-accent font-serif tracking-widest">
                  {item.year}
                </span>
              </div>

              {/* Timeline Node */}
              <div className="absolute left-[11px] sm:left-[15px] md:left-[129px] top-3 sm:top-4 h-[18px] w-[18px] sm:h-5 sm:w-5 md:h-6 md:w-6 rounded-full border-[3px] sm:border-4 border-white bg-accent shadow-sm z-10 transition-transform duration-500 group-hover:scale-125" />

              {/* Card */}
              <div
                className={`
                  ml-[48px] sm:ml-[56px] md:ml-0 flex-1 relative overflow-hidden rounded-[16px] sm:rounded-[20px] md:rounded-[24px]
                  bg-white/60 backdrop-blur-md border
                  ${item.isHighest ? 'border-accent/40 shadow-premium' : 'border-border/60 shadow-soft'}
                  p-4 sm:p-5 md:p-8 transition-all duration-300
                  hover:-translate-y-1 hover:shadow-premium
                `}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent pointer-events-none" />

                <div className="relative">
                  {/* Year - Mobile only */}
                  <div className="md:hidden mb-2 sm:mb-3">
                    <span className="text-[12px] sm:text-[14px] font-bold text-accent tracking-widest">
                      {item.year}
                    </span>
                  </div>

                  <div className="flex items-start sm:items-center gap-2 sm:gap-3 mb-2 sm:mb-3 flex-col sm:flex-row">
                    <h3 className={`font-serif font-bold text-ink leading-tight tracking-tight ${item.isHighest ? 'text-[18px] sm:text-[20px] md:text-[26px]' : 'text-[16px] sm:text-[18px] md:text-[22px]'}`}>
                      {item.degree}
                    </h3>
                    {item.isHighest && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-accent/10 text-accent text-[10px] font-bold uppercase tracking-wider shrink-0">
                        <Star size={10} /> Highest
                      </span>
                    )}
                  </div>
                  <p className="text-[14px] sm:text-[15px] md:text-[16px] font-medium text-muted/90 flex items-center gap-2">
                    <GraduationCap size={16} className="text-accent/60 shrink-0" />
                    <span>{item.university}</span>
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  )
}