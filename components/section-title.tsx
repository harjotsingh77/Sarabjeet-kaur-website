'use client'

import { Reveal } from './reveal'

export function SectionTitle({
  eyebrow,
  title,
  description,
  light = false,
}: {
  eyebrow: string
  title: string
  description?: string
  light?: boolean
}) {
  return (
    <Reveal>
      <div className="mb-14 max-w-[700px]">
        <p
          className={`mb-6 flex items-center gap-3 text-caption font-bold uppercase tracking-[.22em] ${
            light ? 'text-white/60' : 'text-muted'
          }`}
        >
          <span className={`h-px w-10 ${light ? 'bg-white/30' : 'bg-border'}`} />
          {eyebrow}
        </p>
        <h2
          className={`text-h2 tracking-tight ${
            light ? 'text-white' : 'text-ink'
          }`}
        >
          {title}
        </h2>
        {description && (
          <p
            className={`mt-6 text-body leading-relaxed ${
              light ? 'text-white/60' : 'text-muted'
            }`}
          >
            {description}
          </p>
        )}
      </div>
    </Reveal>
  )
}
