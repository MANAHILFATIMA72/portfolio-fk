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

        <ol className="relative mx-auto max-w-3xl">
          {/* Line */}
          <span className="absolute left-[19px] top-2 bottom-2 w-0.5 bg-gradient-to-b from-indigo-400 via-violet-300 to-pink-200" />

          {journeyMilestones.map((m) => (
            <li key={m.id} className="relative pb-5 pl-14 last:pb-0">
              <FadeIn>
                {/* Icon bubble on the line */}
                <span className="absolute left-0 top-3 flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-indigo-50 text-lg shadow-md ring-1 ring-indigo-100">
                  {m.icon}
                </span>

                <div className="card card-hover p-4 md:p-5">
                  <span className="chip">{m.year}</span>
                  <h3 className="mt-2 font-semibold text-slate-900 md:text-lg">{m.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600 md:text-[15px]">{m.description}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {m.tags.map((tag) => (
                      <span key={tag} className="chip-muted">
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
