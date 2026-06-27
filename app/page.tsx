import { MainLayout } from '@/components/layout/main-layout'
import { HeroSection } from '@/components/sections/hero'
import { AboutSection } from '@/components/sections/about'
import { JourneySection } from '@/components/sections/journey'
import { FeaturedProjectsSection } from '@/components/sections/featured-projects'
import { SkillsSection } from '@/components/sections/skills'
import { AchievementsSection } from '@/components/sections/achievements'
import { ContactSection } from '@/components/sections/contact'

export default function Page() {
  return (
    <MainLayout>
      <HeroSection />
      <AboutSection />
      <JourneySection />
      <FeaturedProjectsSection />
      <SkillsSection />
      <AchievementsSection />
      <ContactSection />
    </MainLayout>
  )
}
