'use client'

import { Reveal } from './reveal'
import {
  FlaskConical,
  BookOpen,
  GraduationCap,
  Laptop,
  Users,
  Microscope,
  Calculator,
  Leaf,
} from 'lucide-react'

const iconMap: Record<string, React.ElementType> = {
  Research: Microscope,
  Academic: Calculator,
  Teaching: BookOpen,
  Leadership: Users,
  Technology: Laptop,
  Flask: FlaskConical,
  Leaf: Leaf,
  GraduationCap: GraduationCap,
}

export function SkillCard({
  category,
  items,
  index = 0,
}: {
  category: string
  items: string[]
  index?: number
}) {
  const Icon = iconMap[category] || BookOpen

  return (
    <Reveal delay={index * 0.06}>
      <div className="group rounded-2xl border border-ink/10 bg-white/30 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-soft">
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-wine/10 text-wine transition-colors group-hover:bg-wine group-hover:text-paper">
            <Icon size={20} />
          </div>
          <h3 className="font-serif text-xl">{category}</h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {items.map((skill) => (
            <span key={skill} className="skill-tag">
              {skill}
            </span>
          ))}
        </div>
      </div>
    </Reveal>
  )
}
