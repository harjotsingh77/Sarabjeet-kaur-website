'use client'

import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

function Counter({
  target,
  suffix = '',
  duration = 2000,
}: {
  target: number
  suffix?: string
  duration?: number
}) {
  const [count, setCount] = useState(0)
  const [started, setStarted] = useState(false)
  const ref = useRef<HTMLSpanElement>(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true)
          observer.disconnect()
        }
      },
      { threshold: 0.3 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!started) return
    if (reduce) {
      setCount(target)
      return
    }

    let frame: number
    const start = performance.now()

    function step(now: number) {
      const elapsed = now - start
      const progress = Math.min(elapsed / duration, 1)
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(eased * target))
      if (progress < 1) {
        frame = requestAnimationFrame(step)
      }
    }

    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [started, target, duration, reduce])

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  )
}

export function StatsCounter({
  stats,
  light = false,
  variant = 'card',
}: {
  stats: { label: string; value: number; suffix: string }[]
  light?: boolean
  variant?: 'card' | 'inline'
}) {
  if (variant === 'inline') {
    // Inline variant: just render the counter value(s) without wrapping
    return (
      <>
        {stats.map((stat) => (
          <Counter key={stat.label} target={stat.value} suffix={stat.suffix} />
        ))}
      </>
    )
  }

  return (
    <div className="grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-8">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className={`rounded-2xl border p-6 text-center transition-shadow hover:shadow-card ${
            light
              ? 'border-paper/15 bg-paper/5'
              : 'border-ink/10 bg-white/30'
          }`}
        >
          <p
            className={`font-serif text-4xl md:text-5xl ${
              light ? 'text-paper' : 'text-wine'
            }`}
          >
            <Counter target={stat.value} suffix={stat.suffix} />
          </p>
          <p
            className={`mt-2 text-xs font-medium uppercase tracking-widest ${
              light ? 'text-paper/50' : 'text-ink/50'
            }`}
          >
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  )
}
