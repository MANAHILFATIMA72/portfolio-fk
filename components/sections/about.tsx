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

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <FadeIn className="space-y-5">
            <p className="text-lg leading-relaxed text-gray-200 md:text-xl">{aboutData.intro}</p>
            <p className="leading-relaxed text-gray-400">{aboutData.summary}</p>
            <p className="leading-relaxed text-gray-400">{aboutData.openTo}</p>
          </FadeIn>

          <FadeIn delay={0.1}>
            <dl className="grid grid-cols-2 gap-3">
              {aboutData.quickFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="rounded-xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-blue-500/40"
                >
                  <dt className="text-xs font-medium uppercase tracking-wider text-gray-500">{fact.label}</dt>
                  <dd className="mt-1.5 font-semibold text-white">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </FadeIn>
        </div>
      </Container>
    </section>
  )
}
