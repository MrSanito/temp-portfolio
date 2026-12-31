'use client'

import { ChikuBird } from './components/ChikuBird'
import { HeroNavbar, HeroSection } from './components/HeroSection'
import {
  AboutSection,
  FaqSection,
  ProjectsSection,
  ServicesSection,
  TickerBand,
  WallOfNiceWords,
} from './components/InteractiveSections'
import {
  BookshelfSection,
  CuriousSection,
  FooterSection,
  PhotographySection,
  ProjectCtaBanner,
} from './components/PersonalSections'

export function PortfolioClient() {
  return (
    <div className="nk-root">
      <HeroNavbar />

      <main>
        <HeroSection />

        <TickerBand
          text="❋ Builder  ✦  Backend  ❋  AI Voice  ★  Learner  ◆  Curious"
          bgColor="rgb(11, 126, 253)"
          className="-mt-8 sm:-mt-10"
        />

        <ServicesSection />

        <AboutSection />

        <ProjectsSection />

        <WallOfNiceWords />

        <FaqSection />

        <ProjectCtaBanner />

        <BookshelfSection />

        <CuriousSection />

        <PhotographySection />

        <TickerBand
          text="❋ Let's build something thoughtful ❋"
          bgColor="rgb(249, 171, 59)"
          className="-mb-6"
        />
      </main>

      <FooterSection />
      <ChikuBird />
    </div>
  )
}
