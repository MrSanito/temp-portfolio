'use client'

import { useEffect, useRef } from 'react'
import { HERO_SPARKLES } from './data'
import { ChikuBird } from './components/ChikuBird'
import { HeroFloatingFrame, HeroNavbar, HeroSection } from './components/HeroSection'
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
import { PortfolioLoader } from './components/PortfolioLoader'

export function PortfolioClient() {
  const mistRef = useRef<HTMLDivElement | null>(null)
  const heroFadeRef = useRef<HTMLDivElement | null>(null)
  const frameRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    let rafId = 0
    const updateHeroScroll = () => {
      rafId = 0
      const vh = window.innerHeight || 900
      const sy = window.scrollY
      const isDesktop = window.innerWidth >= 1024

      // On phone & tablet (< 1024px), the hero flows naturally — keep it crisp and un-faded
      if (!isDesktop) {
        if (heroFadeRef.current) {
          heroFadeRef.current.style.opacity = '1'
          heroFadeRef.current.style.transform = 'none'
        }
        if (mistRef.current) {
          mistRef.current.style.opacity = '0'
        }
        return
      }

      // 1. Center text, clock & turntable fade away smoothly during the first 48% of scroll
      if (heroFadeRef.current) {
        const ft = Math.max(0, Math.min(1, sy / (vh * 0.48)))
        const fe = ft * ft * (3 - 2 * ft)
        heroFadeRef.current.style.opacity = (1 - fe).toFixed(3)
        heroFadeRef.current.style.transform = `translate3d(0, ${(-fe * 28).toFixed(1)}px, 0)`
      }

      // 2. Soft blue mist veil rises smoothly behind the pinned gold frame & blue ribbon
      if (mistRef.current) {
        const mt = Math.max(0, Math.min(1, sy / (vh * 0.85)))
        const me = mt * mt * (3 - 2 * mt)
        // Gently fade mist back down near the end so the cream services handoff stays clean
        const exitFade = sy > vh * 1.15 ? Math.max(0, 1 - (sy - vh * 1.15) / (vh * 0.45)) : 1
        mistRef.current.style.opacity = (me * 0.62 * exitFade).toFixed(3)
      }
    }
    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateHeroScroll)
    }
    updateHeroScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <div className="nk-root">
      <PortfolioLoader />
      <HeroNavbar />

      <main>
        {/* Reference-matched Hero Stage:
            - Hero background, clock, turntable & text stay pinned & softly fade into blue mist
            - Tilted blue ribbon sweeps UP across the grid paper *behind* the pinned Gold Frame
            - Gold Frame stays on top & glides off gracefully as Services rises in */}
        <div className="nk-hero-stage">
          <div className="nk-hero-sticky-layer">
            <HeroSection fadeRef={heroFadeRef} externalFrameRef={frameRef} hideDesktopFrame />
            <div ref={mistRef} aria-hidden="true" className="nk-hero-mist" />
            {/* Shining 4-point twinkling golden stars gleam cleanly above the blue mist */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[18]">
              {HERO_SPARKLES.map((s, idx) => (
                <span
                  key={idx}
                  className="nk-dust"
                  style={{
                    left: s.left,
                    top: s.top,
                    width: s.size,
                    height: s.size,
                    animationDelay: s.delay,
                    animationDuration: s.dur,
                  }}
                >
                  <svg viewBox="0 0 24 24" className="h-full w-full" fill="currentColor">
                    <path d="M12 1.5C12.9 7.7 16.3 11.1 22.5 12C16.3 12.9 12.9 16.3 12 22.5C11.1 16.3 7.7 12.9 1.5 12C7.7 11.1 11.1 7.7 12 1.5Z" />
                  </svg>
                </span>
              ))}
            </div>
          </div>

          <div className="nk-hero-frame-sticky" aria-hidden="false">
            <HeroFloatingFrame frameRef={frameRef} />
          </div>

          <div className="nk-ribbon-sweeper">
            <TickerBand
              text="❋ Builder  ✦  Backend  ❋  AI Voice  ★  Learner  ◆  Curious"
              bgColor="rgb(11, 126, 253)"
            />
          </div>
        </div>

        {/* Solid warm-cream body starting cleanly after the ribbon sweep */}
        <div className="nk-curtain-body">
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
        </div>
      </main>

      <div className="relative z-20 bg-[#fcf5ea]">
        <FooterSection />
      </div>
      <ChikuBird />
    </div>
  )
}
