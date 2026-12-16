import { MainLayout } from '@/components/layout/main-layout'
import { HeroSection } from '@/components/sections/hero'
import { AboutSection } from '@/components/sections/about'
import { ExperienceSection } from '@/components/sections/experience'
import { FeaturedProjectsSection } from '@/components/sections/featured-projects'
import { JourneySection } from '@/components/sections/journey'
import { SkillsSection } from '@/components/sections/skills'
import { AchievementsSection } from '@/components/sections/achievements'
import { ContactSection } from '@/components/sections/contact'

export default function Page() {
  return (
    <MainLayout>
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <FeaturedProjectsSection />
      <JourneySection />
      <SkillsSection />
      <AchievementsSection />
      <ContactSection />
    </MainLayout>
  )
}
