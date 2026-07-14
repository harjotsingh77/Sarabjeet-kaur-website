'use client'

import { Reveal } from './reveal'

interface TimelineItem {
  title: string
  subtitle: string
  period: string
  description: string
  highlights?: string[]
  badge?: string
}

export function Timeline({
  items,
  variant = 'default',
}: {
  items: TimelineItem[]
  variant?: 'default' | 'education'
}) {
  return (
    <div className="relative">
      {/* Vertical line */}
      <div className="timeline-line" />

      <div className="space-y-12">
        {items.map((item, i) => (
          <Reveal key={item.title + i} delay={i * 0.08}>
            <div className="relative pl-12 md:grid md:grid-cols-2 md:gap-10 md:pl-0">
              {/* Dot */}
              <div className="timeline-dot" />

              {/* Left side (period + badge) — visible on md+ */}
              <div
                className={`hidden md:flex md:flex-col ${
                  i % 2 === 0
                    ? 'md:items-end md:pr-12 md:text-right'
                    : 'md:order-2 md:items-start md:pl-12'
                }`}
              >
                <span className="font-serif text-2xl text-wine">
                  {item.period}
                </span>
                {item.badge && (
                  <span className="badge mt-3">{item.badge}</span>
                )}
              </div>

              {/* Right side (content) */}
              <div
                className={`${
                  i % 2 === 0 ? 'md:pl-12' : 'md:order-1 md:pr-12 md:text-right'
                }`}
              >
                {/* Mobile period */}
                <span className="mb-2 block font-serif text-lg text-wine md:hidden">
                  {item.period}
                </span>

                <h3 className="font-serif text-2xl md:text-3xl">{item.title}</h3>
                <p className="mt-1 text-sm font-medium text-ink/60">
                  {item.subtitle}
                </p>
                <p className="mt-4 leading-7 text-ink/65">{item.description}</p>

                {item.highlights && item.highlights.length > 0 && (
                  <ul
                    className={`mt-4 space-y-2 ${
                      i % 2 !== 0 ? 'md:ml-auto md:text-right' : ''
                    }`}
                  >
                    {item.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2 text-sm text-ink/55"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-wine/50" />
                        {h}
                      </li>
                    ))}
                  </ul>
                )}

                {item.badge && (
                  <span className="badge mt-3 md:hidden">{item.badge}</span>
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  )
}
