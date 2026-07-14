'use client'

import { motion, Variants } from 'framer-motion'
import { FileText, BookOpen, Calendar, Hash, Award } from 'lucide-react'

interface Publication {
  title: string
  journal: string
  year: string
  issn?: string
  type: 'Journal' | 'Conference' | 'Book Chapter'
}

const publicationsData: Publication[] = [
  { title: 'A Comparative Study of Awareness, Utilization and Perception of Government Schemes among Undergraduate and Postgraduate Commerce Students in Punjab', journal: 'International Journal of Research Publication and Reviews', year: '2026', issn: '2582-7421', type: 'Journal' },
  { title: 'Artificial Intelligence Based Careers and Institutional Preparedness of Colleges and Universities', journal: 'Journal of Advance and Future Research', year: '2026', issn: '2984-889X', type: 'Journal' },
  { title: 'Artificial Intelligence Ethics Through the Lens of Asian Indian Philosophy', journal: 'National Seminar, Graphic Era University, Dehradun', year: '2026', type: 'Conference' },
  { title: 'Training Needs of Teacher in Dealing with Discipline Problems', journal: 'International Journal of Scientific Research', year: '2025', type: 'Journal' },
  { title: 'Successful School Level Sustainable Development Initiatives, A Study of Public and Private Schools in Punjab', journal: 'National Seminar, RIMT University', year: '2025', type: 'Book Chapter' },
  { title: 'PHD Research Study Instrument Questionnaire Based on Comparative Study', journal: 'Journal of Emerging Technologies and Innovative Research', year: '2025', type: 'Journal' },
  { title: 'Relationship Between Classroom Management Practices with Modern and Traditional Styles of Teaching', journal: 'International Journal of Creative Research Thoughts (IJCRT)', year: '2023', issn: '2320-2882', type: 'Journal' },
  { title: 'Role of Classroom Management Theories in 21st Century Schooling System', journal: 'International Journal of Scientific Research in Engineering and Management', year: '2020', issn: '2582-3930', type: 'Journal' },
  { title: 'Role of General and Scientific Principles in Business Management', journal: 'International Journal of Research, Trends and Innovation', year: '2020', issn: '2456-3315', type: 'Journal' },
  { title: 'Teacher-Student Relationship and its Impact on Behavior', journal: 'International Journal of Scientific Research in Engineering and Management', year: '2019', type: 'Journal' },
  { title: 'Utilisation of Teaching Skills in Managing the Behavior of Students', journal: 'JETIR', year: '2019', issn: '2349-5162', type: 'Journal' },
  { title: 'Best Classroom Management Practices', journal: 'International Journal of Research, Trends and Innovation', year: '2019', type: 'Journal' },
  { title: 'Role of a Teacher in Student Learning Process', journal: 'International Journal of Scientific Engineering Research', year: '2019', type: 'Journal' },
  { title: 'A Study of Teacher Student Relationships and its Impact on Behaviour of Students', journal: 'International Journal of Scientific Research in Engineering and Management', year: '2019', type: 'Journal' },
  { title: 'A Comparative Study of Traditional and Modern Techniques on Student Learning Process', journal: 'International Journal of Scientific Research', year: '2019', type: 'Journal' },
]

const typeConfig = {
  Journal: { icon: FileText, color: 'text-blue-600 bg-blue-50 border-blue-100', label: 'Journal' },
  Conference: { icon: Award, color: 'text-purple-600 bg-purple-50 border-purple-100', label: 'Conference' },
  'Book Chapter': { icon: BookOpen, color: 'text-amber-600 bg-amber-50 border-amber-100', label: 'Book Chapter' },
} as const

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05 } },
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 60, damping: 15 } },
}

const yearVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

function getGroupedPublications() {
  const groups: Record<string, Publication[]> = {}
  publicationsData.forEach((pub) => {
    if (!groups[pub.year]) groups[pub.year] = []
    groups[pub.year].push(pub)
  })
  return Object.entries(groups)
    .sort(([a], [b]) => Number(b) - Number(a))
    .map(([year, pubs]) => ({ year, pubs }))
}

export function PublicationsSection() {
  const grouped = getGroupedPublications()

  return (
    <section id="publications" className="section bg-bg">
      <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 md:px-0">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={containerVariants}
        >
          <div className="max-w-[90%] sm:max-w-[700px] mb-12 sm:mb-16 md:mb-20">
            <p className="mb-4 sm:mb-6 flex items-center gap-2 sm:gap-3 text-caption font-bold uppercase tracking-[.22em] text-accent">
              <span className="h-px w-8 sm:w-10 bg-accent" />
              Research Publications
            </p>
            <h2 className="text-h3 sm:text-[clamp(1.75rem,4vw,3rem)] md:text-[48px] lg:text-[56px] text-ink font-serif font-extrabold leading-none tracking-tight">
              Selected writing &amp; research.
            </h2>
          </div>

          <div className="space-y-12 sm:space-y-14 md:space-y-20">
            {grouped.map(({ year, pubs }, yearIndex) => (
              <motion.div key={year} variants={containerVariants} custom={yearIndex}>
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-50px' }}
                  variants={yearVariants}
                  className="mb-6 sm:mb-8 md:mb-10"
                >
                  <div className="flex items-center gap-3 sm:gap-4">
                    <span className="text-3xl sm:text-4xl md:text-6xl font-serif font-extrabold text-ink/10 tracking-tight">{year}</span>
                    <div className="flex-1 h-[2px] bg-gradient-to-r from-accent/40 via-accent/20 to-transparent" />
                    <span className="text-[11px] sm:text-caption font-bold uppercase tracking-[.15em] sm:tracking-[.2em] text-accent shrink-0">{pubs.length} publication{pubs.length > 1 ? 's' : ''}</span>
                  </div>
                </motion.div>

                <div className="grid gap-4 sm:gap-5 md:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                  {pubs.map((pub, pubIndex) => {
                    const config = typeConfig[pub.type]
                    const IconComponent = config.icon
                    return (
                    <motion.article
                      key={`${year}-${pubIndex}`}
                      custom={yearIndex * 10 + pubIndex}
                      variants={cardVariants}
                      whileHover={{ y: -4, boxShadow: '0 30px 60px -15px rgba(15, 23, 42, 0.15)' }}
                      className="group relative overflow-hidden rounded-[16px] sm:rounded-[20px] md:rounded-[24px] bg-white border border-border/60 shadow-soft transition-all duration-500 hover:border-accent/30 hover:shadow-premium"
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent pointer-events-none group-hover:from-white/70 transition-opacity duration-500" />

                      <div className="relative p-5 sm:p-6 md:p-7 lg:p-8 h-full flex flex-col">
                        <div className="mb-3 sm:mb-4 flex flex-wrap items-center gap-1.5 sm:gap-2">
                          <span className={`inline-flex items-center gap-1 rounded-full px-2.5 sm:px-3 py-0.5 sm:py-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider border ${config.color}`}>
                            <IconComponent size={10} aria-hidden="true" />
                            {config.label}
                          </span>
                          <span className="text-[10px] sm:text-[12px] font-medium text-muted/70 uppercase tracking-wider">{pub.year}</span>
                        </div>

                        <h3 className="font-serif font-bold text-ink leading-tight tracking-tight text-[15px] sm:text-[17px] md:text-[19px] lg:text-[22px] mb-3 sm:mb-4 group-hover:text-accent transition-colors duration-300">
                          {pub.title}
                        </h3>

                        <p className="text-[13px] sm:text-[14px] md:text-[15px] font-medium text-muted/90 flex items-start gap-2 mb-3 sm:mb-4">
                          <BookOpen size={14} className="text-accent/60 shrink-0 mt-0.5" aria-hidden="true" />
                          <span className="leading-snug">{pub.journal}</span>
                        </p>

                        {pub.issn && (
                          <div className="mt-auto pt-3 sm:pt-4 border-t border-border/50">
                            <div className="flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-[12px] md:text-[13px] font-medium text-muted/80">
                              <Hash size={13} className="text-accent/60 shrink-0" aria-hidden="true" />
                              <span>ISSN: {pub.issn}</span>
                            </div>
                          </div>
                        )}
                      </div>
                    </motion.article>
                  )})}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}