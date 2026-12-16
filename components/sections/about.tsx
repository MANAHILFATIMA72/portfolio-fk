'use client'

import { Container } from '@/components/common/container'
import { SectionHeader, sectionClass } from '@/components/common/section-header'
import { FadeIn } from '@/components/motion'
import { aboutData } from '@/lib/data/about'

export function AboutSection() {
  return (
    <section id="about" className={sectionClass}>
      <Container>
        <SectionHeader eyebrow="About" title="Who I am" />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-12">
          <FadeIn className="space-y-4">
            <p className="text-lg leading-relaxed text-slate-800 md:text-xl">{aboutData.intro}</p>
            <p className="leading-relaxed text-slate-600">{aboutData.summary}</p>
            <p className="rounded-xl border-l-4 border-indigo-500 bg-indigo-50/70 px-4 py-3 text-sm leading-relaxed text-indigo-900">
              {aboutData.openTo}
            </p>
          </FadeIn>

          <FadeIn delay={0.1}>
            <dl className="grid grid-cols-2 gap-3">
              {aboutData.quickFacts.map((fact) => (
                <div key={fact.label} className="card card-hover p-4">
                  <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">{fact.label}</dt>
                  <dd className="mt-1 font-semibold text-slate-900">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </FadeIn>
        </div>
      </Container>
    </section>
  )
}
