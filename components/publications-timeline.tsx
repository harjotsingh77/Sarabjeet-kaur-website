'use client'

import { useState } from 'react'
import { FileText, ExternalLink, Download, ArrowRight } from 'lucide-react'
import { Reveal } from './reveal'

type Publication = {
  year: string
  type: string
  title: string
  detail: string
  publisher: string
  date: string
  href: string
}

export function PublicationsTimeline({ items }: { items: Publication[] }) {
  const [filter, setFilter] = useState('All')
  
  const types = ['All', ...Array.from(new Set(items.map((i) => i.type)))]
  
  const filteredItems = filter === 'All' ? items : items.filter((i) => i.type === filter)

  return (
    <div>
      {/* Filters */}
      <div className="mb-12 flex flex-wrap gap-3 border-b border-border pb-6">
        {types.map((type) => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            className={`rounded-full px-5 py-2 text-sm font-semibold transition-all ${
              filter === type
                ? 'bg-ink text-white'
                : 'bg-white text-muted hover:bg-surface hover:text-ink'
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      {/* Timeline */}
      <div className="relative border-l border-border pl-6 md:pl-10 ml-2 md:ml-4 space-y-8">
        {filteredItems.map((pub, idx) => {
          const isDoi = pub.href.includes('doi.org')
          return (
            <Reveal key={pub.title} delay={idx * 0.05} className="relative">
              {/* Timeline Dot */}
              <div className="absolute -left-[1.85rem] md:-left-[2.85rem] mt-2.5 h-3 w-3 rounded-full bg-accent ring-4 ring-bg" />
              
              <div className="group rounded-card border border-border bg-card p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-premium">
                <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
                  <div className="flex-1">
                    <div className="mb-4 flex flex-wrap items-center gap-3">
                      <span className="inline-flex items-center gap-1.5 rounded-[999px] bg-bg px-3.5 py-1 text-caption font-bold uppercase tracking-[.18em] text-muted border border-border">
                        {pub.year}
                      </span>
                      <span className="text-caption font-bold uppercase tracking-[.18em] text-accent">
                        {pub.type}
                      </span>
                    </div>
                    
                    <h3 className="text-h4 font-bold text-ink transition-colors duration-300 group-hover:text-accent">
                      {pub.title}
                    </h3>
                    
                    <p className="mt-3 text-small font-medium text-muted">
                      {pub.detail} <span className="mx-2 text-border">•</span> <span className="italic">{pub.publisher}</span>
                    </p>

                    {/* DOI and Read More buttons inline */}
                    <div className="mt-6 flex flex-wrap items-center gap-4">
                      {isDoi && (
                        <a
                          href={pub.href}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex h-9 items-center justify-center gap-2 rounded-[8px] bg-accent/10 hover:bg-accent/25 px-4 text-xs font-semibold text-accent transition-colors"
                        >
                          DOI Resource
                        </a>
                      )}
                      <a
                        href={pub.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-small font-bold text-accent transition-colors hover:text-accent-hover group/btn"
                      >
                        Read More
                        <ArrowRight size={16} className="transition-transform duration-300 group-hover/btn:translate-x-1" />
                      </a>
                    </div>
                  </div>
                  
                  {/* Quick actions on the right */}
                  <div className="mt-4 flex shrink-0 items-center gap-2 md:mt-0">
                    <a
                      href={pub.href}
                      target="_blank"
                      rel="noreferrer"
                      className="flex h-11 w-11 items-center justify-center rounded-[16px] border border-border text-muted transition-colors hover:bg-bg hover:text-ink"
                      title="View Source / PDF"
                    >
                      <FileText size={18} />
                    </a>
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(`${pub.detail}. "${pub.title}". ${pub.publisher}, ${pub.year}.`);
                        alert('Citation copied to clipboard!');
                      }}
                      className="flex h-11 w-11 items-center justify-center rounded-[16px] border border-border text-muted transition-colors hover:bg-bg hover:text-ink"
                      title="Copy Citation"
                    >
                      <Download size={18} />
                    </button>
                  </div>
                </div>
              </div>
            </Reveal>
          )
        })}
      </div>
    </div>
  )
}
