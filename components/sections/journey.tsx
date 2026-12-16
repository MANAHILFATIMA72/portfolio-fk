'use client'

import { Container } from '@/components/common/container'
import { SectionHeader, sectionClass } from '@/components/common/section-header'
import { FadeIn } from '@/components/motion'
import { journeyMilestones } from '@/lib/data/journey'

export function JourneySection() {
  return (
    <section id="journey" className={sectionClass}>
      <Container>
        <SectionHeader
          eyebrow="Journey"
          title="Engineering timeline"
          description="My path from learning the basics to shipping real products."
        />

        <ol className="relative mx-auto max-w-3xl border-l border-white/10 pl-8 md:pl-10">
          {journeyMilestones.map((m, i) => (
            <li key={m.id} className={i === journeyMilestones.length - 1 ? '' : 'pb-8'}>
              <FadeIn>
                {/* Dot on the line */}
                <span className="absolute -left-[9px] mt-5 flex h-[18px] w-[18px] items-center justify-center rounded-full border-2 border-blue-500 bg-[#0b0b14]">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                </span>

                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-blue-500/40">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="text-lg" aria-hidden="true">
                      {m.icon}
                    </span>
                    <span className="text-sm font-semibold text-blue-400">{m.year}</span>
                  </div>
                  <h3 className="mt-2 text-lg font-semibold text-white">{m.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-gray-400 md:text-base">{m.description}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {m.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-xs text-gray-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </FadeIn>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
