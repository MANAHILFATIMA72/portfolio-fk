import { MainLayout } from '@/components/layout/main-layout'
import { HeroSection } from '@/components/sections/hero'
import { AboutSection } from '@/components/sections/about'
import { FeaturedProjectsSection } from '@/components/sections/featured-projects'
import { ExperienceSection } from '@/components/sections/experience'
import { SkillsSection } from '@/components/sections/skills'
import { AchievementsSection } from '@/components/sections/achievements'
import { GitHubStatsSection } from '@/components/sections/github-stats'
import { ContactSection } from '@/components/sections/contact'

export default function Page() {
  return (
    <MainLayout>
      <HeroSection />
      <AboutSection />
      <FeaturedProjectsSection />
      <ExperienceSection />
      <SkillsSection />
      <AchievementsSection />
      <GitHubStatsSection />
      <ContactSection />
    </MainLayout>
  )
}
