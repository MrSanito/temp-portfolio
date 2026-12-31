'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react'
import {
  EXTERNAL_LINKS,
  FAQS,
  PORTFOLIO_ASSETS,
  PROJECTS,
  SERVICES,
  TESTIMONIALS,
  type ProjectItem,
  type ServiceItem,
} from '../data'
import { ScrollReveal } from './ScrollReveal'

export function TickerBand({
  text,
  bgColor,
  className = '',
}: {
  text: string
  bgColor: string
  className?: string
}) {
  const repeated = Array.from({ length: 8 }, (_, idx) => (
    <span key={idx} className="nk-ticker-text">
      {text}
    </span>
  ))

  return (
    <div className={`nk-ticker-band ${className}`}>
      <div className="nk-ticker-ribbon" style={{ backgroundColor: bgColor }}>
        <div className="nk-ticker-track">
          {repeated}
          {repeated}
        </div>
      </div>
    </div>
  )
}

function ServiceIcon({ iconKey }: { iconKey: ServiceItem['iconKey'] }) {
  if (iconKey === 'voice') {
    return (
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="none"
        stroke="#fff"
        strokeWidth="1.85"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3z" />
        <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
        <path d="M12 19v3M8 22h8" />
      </svg>
    )
  }
  if (iconKey === 'web') {
    return (
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="none"
        stroke="#fff"
        strokeWidth="1.85"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M3 9h18" />
        <path d="m9 13-2 2 2 2M15 13l2 2-2 2" />
      </svg>
    )
  }
  if (iconKey === 'backend') {
    return (
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="none"
        stroke="#fff"
        strokeWidth="1.85"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <ellipse cx="12" cy="5.5" rx="8" ry="2.8" />
        <path d="M4 5.5v6.5c0 1.55 3.58 2.8 8 2.8s8-1.25 8-2.8V5.5" />
        <path d="M4 12v6.5c0 1.55 3.58 2.8 8 2.8s8-1.25 8-2.8V12" />
      </svg>
    )
  }
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="#fff"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M13 2 4 14h7l-1 8 10-12h-7l0-8z" />
    </svg>
  )
}

const clamp01 = (v: number) => Math.max(0, Math.min(1, v))
// Tactile slam-in overshoot easing (feels like slapping a real card onto a desk)
const easeOutBack = (t: number) => {
  const c1 = 1.35
  const c3 = c1 + 1
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2)
}

export function ServicesSection() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])
  const [activeIdx, setActiveIdx] = useState(0)

  const total = SERVICES.length
  const transitions = Math.max(1, total - 1)
  // Scroll travel: 76svh per card transition + 26svh settle hold before un-sticking
  const sectionHeightSvH = 100 + transitions * 76 + 26

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

    let rafId = 0

    const updateStack = () => {
      rafId = 0
      const section = sectionRef.current
      if (!section) return

      const rect = section.getBoundingClientRect()
      const maxScroll = section.offsetHeight - window.innerHeight
      const rawProgress = maxScroll > 0 ? clamp01(-rect.top / maxScroll) : 0
      // Hold final stacked card cleanly in place for the last 12% of scroll travel
      const deckProgress = clamp01(rawProgress / 0.88) * transitions
      const isCompact = window.innerWidth < 768
      // Keep the bold alternating tilt as part of the static visual design even under reduced motion;
      // only soften the diagonal whip-in & overshoot animation when prefers-reduced-motion is on.
      const tiltScale = isCompact ? 0.5 : 1
      const fanXScale = isCompact ? 0.4 : 1
      const motionScale = prefersReduced ? 0 : 1

      let nearest = 0
      SERVICES.forEach((svc, i) => {
        const card = cardRefs.current[i]
        if (!card) return

        const linearEnter = i === 0 ? 1 : clamp01(deckProgress - (i - 1))
        const enter =
          i === 0 ? 1 : prefersReduced ? linearEnter : easeOutBack(linearEnter)
        const buried = Math.max(0, Math.min(transitions, deckProgress - i))

        if (linearEnter >= 0.45) nearest = i

        // Alternating opposite-end direction: even cards lean/fan LEFT, odd cards lean/fan RIGHT
        const dir = i % 2 === 0 ? -1 : 1
        // As newer cards slam on top, buried cards kick farther out & tilt sharper like a messy desk stack
        const fanX = dir * buried * 28 * fanXScale
        const buriedLiftY = buried * (isCompact ? 9 : 12)
        const baseTilt = svc.tiltDeg * tiltScale
        const buriedTilt = dir * buried * 1.4 * tiltScale
        const scale = 1 - buried * 0.028

        // Corner pivot alternates opposite ends so each card visibly swings from its own end!
        card.style.transformOrigin = i % 2 === 0 ? '14% 50%' : '86% 50%'

        if (i === 0) {
          const rot = baseTilt + buriedTilt
          card.style.transform = `translate3d(${fanX.toFixed(1)}px, ${(-buriedLiftY).toFixed(1)}px, 0) scale(${scale.toFixed(4)}) rotate(${rot.toFixed(2)}deg)`
          card.style.opacity = '1'
          card.style.filter = buried > 0.02 ? `saturate(${(1 - buried * 0.06).toFixed(3)}) brightness(${(1 - buried * 0.025).toFixed(3)})` : 'none'
          return
        }

        const offscreenY = Math.max(window.innerHeight * 0.92, 620)
        const offscreenX = dir * (isCompact ? 130 : 320) * motionScale
        const enterY = (1 - enter) * offscreenY
        const enterX = (1 - enter) * offscreenX
        // Starts wildly rotated off-angle, whips around to its bold alternating tilt with overshoot
        const entryTilt = (1 - enter) * dir * 24 * tiltScale * motionScale
        const slapScale = 1 + (1 - Math.min(1, linearEnter)) * 0.09 * motionScale
        const x = enterX + fanX
        const y = enterY - buriedLiftY
        const rot = baseTilt + buriedTilt + entryTilt
        const cardOpacity = linearEnter > 0.01 ? Math.min(1, 0.35 + linearEnter * 1.4) : 0

        card.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${(scale * slapScale).toFixed(4)}) rotate(${rot.toFixed(2)}deg)`
        card.style.opacity = cardOpacity.toFixed(3)
        card.style.filter = buried > 0.02 ? `saturate(${(1 - buried * 0.06).toFixed(3)}) brightness(${(1 - buried * 0.025).toFixed(3)})` : 'none'
      })

      setActiveIdx((prev) => (prev === nearest ? prev : nearest))
    }

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateStack)
    }

    updateStack()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [transitions])

  const jumpToCard = (idx: number) => {
    const section = sectionRef.current
    if (!section) return
    const sectionTop = window.scrollY + section.getBoundingClientRect().top
    const maxScroll = Math.max(0, section.offsetHeight - window.innerHeight)
    const targetProgress = (idx / transitions) * 0.88
    window.scrollTo({
      top: sectionTop + targetProgress * maxScroll,
      behavior: 'smooth',
    })
  }

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative z-10 w-full"
      style={{ height: `${sectionHeightSvH}svh` }}
    >
      <div className="sticky top-0 flex h-[100svh] w-full flex-col justify-center overflow-hidden px-5 pb-6 pt-20 sm:px-8 sm:pb-6 sm:pt-24">
        <div className="mx-auto w-full max-w-[960px]">
          <h2 className="mb-3 text-center text-[28px] leading-[1.15] text-[#374459] sm:mb-4 sm:text-[42px]">
            <strong className="nk-font-display font-bold">Things I can help you </strong>
            <span className="nk-font-script mx-1 inline-block text-[34px] font-normal sm:text-[50px]">
              bring to
            </span>
            <span className="nk-font-retro ml-1 inline-block text-[26px] uppercase tracking-[0.06em] sm:text-[38px]">
              life
            </span>
          </h2>

          {/* Interactive deck step pills */}
          <div className="relative z-30 flex items-center justify-center gap-2" role="tablist" aria-label="Service cards">
            {SERVICES.map((svc, idx) => {
              const isActive = idx === activeIdx
              const isDone = idx <= activeIdx
              return (
                <button
                  key={svc.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Jump to ${svc.title}`}
                  onClick={() => jumpToCard(idx)}
                  className="group flex items-center gap-2 rounded-full border-2 px-3 py-1.5 transition-all duration-300 cursor-pointer"
                  style={{
                    backgroundColor: isActive ? svc.bg : 'rgba(255,255,255,0.72)',
                    borderColor: isActive ? '#222222' : 'rgba(37,37,37,0.16)',
                    boxShadow: isActive ? '3px 3px 0 #222222' : 'none',
                    transform: isActive ? `rotate(${idx % 2 === 0 ? -3 : 3}deg) scale(1.06)` : 'none',
                  }}
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full border border-black/20 transition-transform duration-300 group-hover:scale-125"
                    style={{
                      backgroundColor: isDone ? svc.iconBg : 'rgba(37,37,37,0.15)',
                    }}
                  />
                  <span className="nk-font-dm hidden text-[12px] font-bold text-[#222222] sm:inline">
                    0{idx + 1}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Pinned wild-tilted card deck — generous vertical buffer for angled corners */}
          <div className="nk-stack-deck">
            {SERVICES.map((svc, idx) => {
              const isEven = idx % 2 === 0
              const photoTilt = isEven ? 3.2 : -3.2
              return (
                <div
                  key={svc.id}
                  ref={(el) => {
                    cardRefs.current[idx] = el
                  }}
                  className="nk-stack-card"
                  style={{
                    backgroundColor: svc.bg,
                    zIndex: 10 + idx,
                    transformOrigin: isEven ? '20% 50%' : '80% 50%',
                    opacity: idx === 0 ? 1 : 0,
                    transform:
                      idx === 0
                        ? `translate3d(0, 0px, 0) scale(1) rotate(${svc.tiltDeg}deg)`
                        : `translate3d(${isEven ? -300 : 300}px, 110%, 0) rotate(${svc.tiltDeg}deg)`,
                  }}
                >
                  {/* Floating tilted sticker stamp anchored on alternating outer corner */}
                  <div
                    aria-hidden="true"
                    className={`nk-font-display pointer-events-none absolute -top-5 z-20 flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#222222] text-[16px] font-bold text-white shadow-[3px_3px_0_#222222] sm:h-14 sm:w-14 sm:text-[18px] ${
                      isEven ? '-left-4 sm:-left-5 -rotate-12' : '-right-4 sm:-right-5 rotate-12'
                    }`}
                    style={{ backgroundColor: svc.iconBg }}
                  >
                    0{idx + 1}
                  </div>

                  {/* Subtle dashed diagonal corner accent line inside card */}
                  <div className="grid h-full w-full grid-cols-1 items-center gap-4 overflow-hidden rounded-[26px] p-5 sm:p-7 md:grid-cols-[1.08fr_0.92fr] md:gap-7 md:p-9">
                    <div className="flex flex-col justify-center">
                      <div className="mb-3 flex items-center gap-2.5 sm:mb-4">
                        <div
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-[#222222] shadow-[3px_3px_0_#222222]"
                          style={{
                            backgroundColor: svc.iconBg,
                            transform: `rotate(${isEven ? -6 : 6}deg)`,
                          }}
                        >
                          <ServiceIcon iconKey={svc.iconKey} />
                        </div>

                        <span
                          className="nk-font-dm inline-flex items-center gap-1.5 rounded-full border-2 border-[#222222] bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-[0.08em] shadow-[2px_2px_0_#222222] sm:text-[11.5px]"
                          style={{ color: svc.accentInk }}
                        >
                          {svc.eyebrow}
                        </span>
                      </div>

                      <h3 className="nk-font-display text-[22px] font-bold leading-[1.08] tracking-[-0.025em] text-[#1a1a1a] sm:text-[30px] md:text-[34px]">
                        {svc.title}
                      </h3>

                      <p className="nk-font-dm mt-2.5 max-w-[430px] text-[13px] font-medium leading-[1.5] text-[#2c3340] sm:mt-3 sm:text-[15px]">
                        {svc.description}
                      </p>

                      <div className="mt-3.5 flex flex-wrap gap-1.5 sm:mt-5 sm:gap-2">
                        {svc.tags.map((tag, tagIdx) => (
                          <span
                            key={tag}
                            className="nk-font-dm rounded-full border-[1.5px] border-[#222222] bg-white/90 px-2.5 py-1 text-[11px] font-semibold leading-none text-[#1a1a1a] shadow-[2px_2px_0_rgba(34,34,34,0.85)] sm:px-3 sm:py-1.5 sm:text-[12px]"
                            style={{
                              transform: `rotate(${tagIdx % 2 === 0 ? -1.5 : 1.5}deg)`,
                            }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Polaroid-style counter-tilted framed artwork with washi tape */}
                    <div className="relative mx-auto w-full max-w-[330px] md:max-w-none">
                      <div
                        className="nk-stack-photo relative rounded-[18px] border-2 border-[#222222] bg-white p-2 pb-2.5 shadow-[6px_6px_0_rgba(34,34,34,0.92)] sm:p-2.5"
                        style={{ transform: `rotate(${photoTilt}deg)` }}
                      >
                        <span
                          aria-hidden="true"
                          className="nk-stack-tape"
                          style={{
                            transform: `translateX(-50%) rotate(${isEven ? -5 : 5}deg)`,
                          }}
                        />
                        <div className="relative h-[155px] w-full overflow-hidden rounded-[12px] border border-[#222222]/15 bg-[#fcf5ea] sm:h-[195px] md:h-[260px]">
                          <img
                            src={svc.previewImage}
                            alt={svc.title}
                            loading={idx === 0 ? 'eager' : 'lazy'}
                            className="h-full w-full object-cover"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Subtle scroll hint while more cards remain */}
          <p className="nk-font-dm relative z-30 mt-[64px] text-center text-[12px] font-semibold tracking-[0.02em] text-[#374459]/80 transition-opacity duration-300 sm:mt-[82px]">
            {activeIdx < total - 1
              ? `Scroll to slap the next card on (${activeIdx + 1}/${total})`
              : 'Full deck stacked — keep scrolling ↓'}
          </p>
        </div>
      </div>
    </section>
  )
}

function CircularStamp({ text = 'BOOK YOUR PROJECT' }: { text?: string }) {
  const chars = Array.from(`✯ ${text} `)
  return (
    <div
      className="nk-stamp-spin relative flex h-[178px] w-[178px] items-center justify-center rounded-full border border-white/10 bg-white/[0.03]"
      aria-hidden="true"
    >
      {chars.map((char, i) => {
        const angle = (360 / chars.length) * i
        return (
          <span
            key={i}
            className="nk-font-display absolute left-1/2 top-1/2 text-[18px] font-extrabold text-[#cc8f55]"
            style={{
              height: '86px',
              transform: `translate(-50%, -100%) rotate(${angle}deg)`,
              transformOrigin: 'center bottom',
            }}
          >
            {char}
          </span>
        )
      })}
    </div>
  )
}

export function AboutSection() {
  return (
    <section id="about" className="relative mx-auto my-6 max-w-[1460px] overflow-hidden px-0">
      <div className="relative w-full">
        <img
          src={PORTFOLIO_ASSETS.aboutWaveBg}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-top"
        />

        <div className="relative z-10 mx-auto grid max-w-[1160px] grid-cols-1 items-center gap-10 px-6 pb-20 pt-24 sm:px-10 lg:grid-cols-[440px_1fr] lg:gap-16 lg:pb-24 lg:pt-28">
          <ScrollReveal variant="left" className="mx-auto w-full max-w-[440px]">
            <img
              src={PORTFOLIO_ASSETS.aboutPortrait}
              alt="Zynito (Vishal) portrait"
              loading="lazy"
              className="block h-auto w-full object-contain drop-shadow-md transition-transform duration-500 hover:scale-[1.02] hover:-rotate-1"
            />
          </ScrollReveal>

          <ScrollReveal variant="right" delay={120} className="relative text-[#4d433a]">
            <div className="pointer-events-none absolute -right-14 top-16 hidden xl:block">
              <CircularStamp />
            </div>

            <h2 className="mb-6 flex flex-wrap items-baseline gap-2.5 text-[32px] leading-[1.1] sm:text-[42px]">
              <span className="nk-font-display font-bold">A</span>
              <span className="nk-font-script text-[40px] font-normal sm:text-[50px]">Little</span>
              <span className="nk-font-display font-bold">about me</span>
            </h2>

            <div className="nk-font-dm max-w-[590px] space-y-5 text-[17px] leading-[1.6] tracking-[-0.02em] text-[#111111] sm:text-[20px]">
              <p className="font-medium">
                Hey there! I&apos;m Vishal (aka Zynito), a Backend &amp; AI Engineer based in India
                and Founding Developer at SoloBuild AI.
              </p>

              <p className="text-[15.5px] leading-[1.68] text-[#222222] sm:text-[17px]">
                I build real-time AI voice agents, low-latency telephony pipelines, and scalable
                full-stack web apps. I love taking complex engineering problems, breaking them down,
                and turning them into fast, reliable systems.{' '}
                <span
                  style={{
                    textDecoration: 'underline wavy rgb(207, 176, 56)',
                    textUnderlineOffset: '5px',
                  }}
                >
                  Honestly, I just really enjoy building things that actually ship!
                </span>
              </p>

              <p className="text-[15.5px] leading-[1.68] text-[#222222] sm:text-[17px]">
                From LiveKit, Pipecat, and Gemini Live API to TypeScript, PostgreSQL, and
                distributed systems, I&apos;m constantly learning and experimenting with new tools
                to solve real-world problems.
              </p>

              <p className="text-[15.5px] leading-[1.68] text-[#222222] sm:text-[17px]">
                This little corner of the internet is a mix of all those things—my builds, my
                curiosities, and little bits of who I am.
              </p>
            </div>

            <div className="mt-8">
              <a
                href="#curious"
                onClick={(e) => {
                  e.preventDefault()
                  document.getElementById('curious')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="nk-flip-btn"
              >
                <span className="nk-flip-inner">
                  <span>Get to know me ⭐️</span>
                  <span>Get to know me ⭐️</span>
                </span>
              </a>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}

function ProjectCard({
  project,
  index,
  total,
}: {
  project: ProjectItem
  index: number
  total: number
}) {
  const articleRef = useRef<HTMLElement | null>(null)
  const scaleRef = useRef<HTMLDivElement | null>(null)
  const dragStartRef = useRef<number | null>(null)
  const [slide, setSlide] = useState(0)
  const [paused, setPaused] = useState(false)

  const hasMultipleImages = project.images.length > 1

  useEffect(() => {
    if (paused || !hasMultipleImages) return
    const id = window.setInterval(() => {
      setSlide((prev) => (prev + 1) % project.images.length)
    }, 3400)
    return () => window.clearInterval(id)
  }, [paused, hasMultipleImages, project.images.length])

  // Scroll-linked subtle depth scale as subsequent cards stack over this card
  useEffect(() => {
    if (index === total - 1) return
    const onScroll = () => {
      const el = articleRef.current
      const inner = scaleRef.current
      if (!el || !inner) return
      const rect = el.getBoundingClientRect()
      const stickyDelta = project.stickyTop - rect.top
      const progress = Math.max(0, Math.min(1, stickyDelta / 600))
      const scale = 1 - progress * 0.04
      inner.style.transform = `rotate(${project.rotateDeg}deg) scale(${scale.toFixed(4)})`
      inner.style.filter = progress > 0.02 ? `brightness(${(1 - progress * 0.05).toFixed(3)})` : 'none'
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [index, total, project.rotateDeg, project.stickyTop])

  const prev = () => setSlide((s) => (s - 1 + project.images.length) % project.images.length)
  const next = () => setSlide((s) => (s + 1) % project.images.length)

  return (
    <article
      ref={articleRef}
      className="sticky mx-auto w-full max-w-[1125px]"
      style={{
        top: project.stickyTop,
        zIndex: 10 + index,
      }}
    >
      <div
        ref={scaleRef}
        className="relative w-full transition-shadow duration-300"
        style={{
          transform: `rotate(${project.rotateDeg}deg)`,
          transformOrigin: 'center top',
          willChange: 'transform',
        }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <img
          src={project.frameImage}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="pointer-events-none hidden h-full w-full object-fill md:block"
          style={{ position: 'absolute', inset: 0, borderRadius: 44 }}
        />

        <div className="relative grid min-h-[450px] grid-cols-1 items-center gap-7 rounded-[36px] p-7 sm:p-10 md:min-h-[490px] md:grid-cols-[1.05fr_0.95fr] md:rounded-[44px] md:bg-transparent md:px-14 md:pb-12 md:pt-20">
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 rounded-[36px] md:hidden"
            style={{ backgroundColor: project.bgHex }}
          />

          <div className="flex flex-col items-start justify-center">
            <h3
              className="nk-font-dm text-[28px] font-bold leading-[1.15] sm:text-[38px]"
              style={{ color: project.titleColor }}
            >
              {project.title}
              {project.subtitle && (
                <>
                  {' '}
                  <span className="font-semibold">{project.subtitle}</span>
                </>
              )}
            </h3>

            <div className="mt-4 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border px-3.5 py-1.5 text-[13px] font-normal leading-none transition-transform duration-200 hover:scale-105 sm:text-[15px]"
                  style={{
                    borderColor: project.tagBorder,
                    color: project.textColor,
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>

            <p
              className="nk-font-dm mt-5 max-w-[440px] text-[15px] leading-[1.55] sm:text-[17px]"
              style={{ color: project.textColor }}
            >
              {project.description}
            </p>

            {project.href ? (
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="nk-font-dm mt-8 inline-flex items-center gap-1.5 rounded-full px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.04em] shadow-sm transition-transform duration-200 hover:scale-105"
                style={{
                  backgroundColor: project.btnBg,
                  color: project.btnText,
                }}
              >
                {project.ctaLabel ?? 'VIEW PROJECT'}
                <ArrowUpRight size={15} strokeWidth={2.2} />
              </a>
            ) : (
              <span
                className="nk-font-dm mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.06em] opacity-90 shadow-sm"
                style={{
                  backgroundColor: project.btnBg,
                  color: project.btnText,
                }}
              >
                {project.ctaLabel ?? 'COMING SOON'}
              </span>
            )}
          </div>

          {project.displayUrl ? (
            <div className="group w-full overflow-hidden rounded-[22px] border border-black/15 bg-white shadow-[0_18px_36px_-12px_rgba(0,0,0,0.34)] transition-transform duration-500 hover:scale-[1.02]">
              <div className="flex items-center gap-2 border-b border-black/10 bg-[#f6f4ef] px-4 py-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                <span className="nk-font-dm ml-2 flex-1 truncate rounded-full bg-white px-3 py-0.5 text-center text-[11px] font-medium text-[#555555] shadow-[inset_0_0_0_1px_rgba(0,0,0,0.06)]">
                  {project.displayUrl}
                </span>
              </div>
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-white">
                <img
                  src={project.images[0]}
                  alt={`${project.title} preview`}
                  loading="lazy"
                  draggable={false}
                  className={`h-full w-full object-cover ${project.imagePosition ?? 'object-top'} transition-transform duration-700 group-hover:scale-[1.025]`}
                />
              </div>
            </div>
          ) : (
            <div
              className={`group relative h-[280px] w-full overflow-hidden rounded-[26px] shadow-md sm:h-[340px] md:h-[355px] ${
                hasMultipleImages ? 'cursor-grab active:cursor-grabbing' : ''
              }`}
              onPointerDown={(e) => {
                if (!hasMultipleImages) return
                dragStartRef.current = e.clientX
                setPaused(true)
              }}
              onPointerUp={(e) => {
                if (!hasMultipleImages) return
                if (dragStartRef.current !== null) {
                  const dx = e.clientX - dragStartRef.current
                  if (dx < -40) next()
                  else if (dx > 40) prev()
                }
                dragStartRef.current = null
              }}
              onPointerCancel={() => {
                dragStartRef.current = null
              }}
            >
              <div
                className="nk-proj-carousel-track"
                style={{ transform: `translateX(-${slide * 100}%)` }}
              >
                {project.images.map((img, i) => (
                  <div key={i} className="h-full w-full shrink-0 select-none">
                    <img
                      src={img}
                      alt={`${project.title} preview ${i + 1}`}
                      loading="lazy"
                      draggable={false}
                      className={`h-full w-full object-cover ${project.imagePosition ?? 'object-center'} transition-transform duration-700 group-hover:scale-[1.03]`}
                    />
                  </div>
                ))}
              </div>

              {hasMultipleImages && (
                <>
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white opacity-0 backdrop-blur-sm transition-opacity hover:bg-black/65 group-hover:opacity-100"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white opacity-0 backdrop-blur-sm transition-opacity hover:bg-black/65 group-hover:opacity-100"
                  >
                    <ChevronRight size={18} />
                  </button>

                  <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5 rounded-full bg-black/30 px-2.5 py-1 backdrop-blur-xs">
                    {project.images.map((_, i) => (
                      <button
                        key={i}
                        type="button"
                        aria-label={`Slide ${i + 1}`}
                        onClick={() => setSlide(i)}
                        className={`h-1.5 rounded-full transition-all ${
                          slide === i ? 'w-4 bg-white' : 'w-1.5 bg-white/50'
                        }`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  )
}

function GooglyEyesButton() {
  const wrapRef = useRef<HTMLAnchorElement | null>(null)
  const [pupilOffset, setPupilOffset] = useState({ x: 0, y: -6 })

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const el = wrapRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const cx = rect.left + rect.width - 50
      const cy = rect.top + rect.height / 2
      const dx = e.clientX - cx
      const dy = e.clientY - cy
      const angle = Math.atan2(dy, dx)
      const dist = Math.min(8.5, Math.hypot(dx, dy) / 28)
      setPupilOffset({
        x: Math.cos(angle) * dist,
        y: Math.sin(angle) * dist,
      })
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <a
      ref={wrapRef}
      href={EXTERNAL_LINKS.githubProfile}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-3.5 rounded-[30px] bg-[#fa6969] py-1.5 pl-6 pr-1.5 text-white shadow-[0_2px_2px_rgba(0,0,0,0.25)] transition-transform duration-300 hover:scale-105"
    >
      <span className="nk-font-manrope text-[15px] font-bold tracking-[-0.02em] sm:text-[16px]">
        Are you ready to see more?
      </span>
      <span className="flex items-center gap-1" aria-hidden="true">
        {[0, 1].map((idx) => (
          <span
            key={idx}
            className="relative flex h-[38px] w-[38px] items-center justify-center overflow-hidden rounded-full bg-white shadow-inner"
          >
            <span
              className="h-[15px] w-[15px] rounded-full bg-[#151515] transition-transform duration-75"
              style={{ transform: `translate(${pupilOffset.x}px, ${pupilOffset.y}px)` }}
            />
          </span>
        ))}
      </span>
    </a>
  )
}

export function ProjectsSection() {
  return (
    <section id="work" className="relative z-10 mx-auto max-w-[1260px] px-5 py-16 sm:px-8 sm:py-24">
      <ScrollReveal variant="up">
        <h2 className="mb-14 text-center text-[30px] leading-[1.2] text-[#374459] sm:text-[43px]">
          <strong className="nk-font-display font-bold">My ideas, out</strong>
          <span className="nk-font-script mx-1.5 inline-block text-[38px] font-normal sm:text-[52px]">
            in the
          </span>
          <strong className="nk-font-display font-bold">world.</strong>
        </h2>
      </ScrollReveal>

      <div className="flex flex-col gap-12 sm:gap-16">
        {PROJECTS.map((project, idx) => (
          <ProjectCard key={project.id} project={project} index={idx} total={PROJECTS.length} />
        ))}
      </div>

      <ScrollReveal variant="pop" delay={80} className="mt-16 flex justify-center sm:mt-20">
        <GooglyEyesButton />
      </ScrollReveal>
    </section>
  )
}

const PIN_BG = {
  red: 'radial-gradient(circle at 35% 30%, #ff7b72 0%, #e2483d 55%, #a12018 100%)',
  blue: 'radial-gradient(circle at 35% 30%, #7db2ff 0%, #3f7be0 55%, #1d4694 100%)',
  yellow: 'radial-gradient(circle at 35% 30%, #ffe97d 0%, #f2c230 55%, #b3830c 100%)',
}

export function WallOfNiceWords() {
  return (
    <section className="mx-auto my-8 max-w-[1440px] px-3 sm:px-6">
      <div className="nk-corkboard relative px-6 py-14 sm:px-12 sm:py-16 lg:px-16">
        <ScrollReveal variant="pop">
          <div
            className="nk-sticky-note relative z-10 mb-10 inline-block max-w-[320px] bg-[#fbfaf5] px-6 pb-5 pt-7"
            style={{ transform: 'rotate(-5deg)' }}
          >
            <span className="nk-pin" style={{ background: PIN_BG.red }} aria-hidden="true" />
            <h2 className="nk-font-display text-[22px] font-bold leading-[1.05] tracking-[-0.02em] text-[#1f2a1e]">
              The wall of nice words
            </h2>
            <p className="nk-font-dm mt-2 text-[13px] leading-[1.4] text-[#4e5c4d]">
              Little notes of appreciation from my lovely clients.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 items-start gap-9 md:grid-cols-2 lg:grid-cols-3 lg:gap-11">
          {TESTIMONIALS.map((note, idx) => (
            <ScrollReveal key={note.id} variant="pop" delay={idx * 75}>
              <div
                className="nk-sticky-note relative flex flex-col justify-between px-5 pb-5 pt-9 text-[#1d1b16]"
                style={{
                  backgroundColor: note.color,
                  transform: `rotate(${note.rotateDeg}deg) translateY(${note.offsetY}px)`,
                  minHeight: note.shape === 'tall' ? 310 : 280,
                }}
              >
                <span
                  className="nk-pin"
                  style={{ background: PIN_BG[note.pinColor] }}
                  aria-hidden="true"
                />
                <blockquote className="nk-font-dm whitespace-pre-line text-[14px] leading-[1.48] text-[#1d1b16]">
                  {note.quote}
                </blockquote>
                <div className="mt-6">
                  <div className="text-[13px] font-bold leading-[1.2] text-[#1d1b16]">
                    {note.name}
                  </div>
                  <div className="mt-0.5 text-[12px] text-[#4e5c4d]">{note.role}</div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function FaqSection() {
  const [openId, setOpenId] = useState<string>(FAQS[0].id)

  return (
    <section
      id="faq"
      className="mx-auto grid max-w-[1160px] grid-cols-1 items-start gap-12 px-6 py-24 sm:px-10 lg:grid-cols-[0.88fr_1.12fr] lg:gap-16"
    >
      <ScrollReveal variant="left" className="lg:sticky lg:top-32">
        <span className="nk-font-dm inline-block rounded-full bg-[#f9ab3b] px-4 py-1.5 text-[13px] font-semibold text-white shadow-xs">
          A Little Q&amp;A
        </span>

        <h1 className="mt-5 text-[38px] leading-[1.08] tracking-[-0.02em] text-[#222222] sm:text-[48px]">
          <span className="nk-font-display font-semibold">A Few </span>
          <span className="nk-font-script text-[44px] font-normal sm:text-[56px]">Things</span>
          <br />
          <span className="nk-font-display font-semibold">You Might Be</span>
          <br />
          <span className="nk-font-display font-semibold">Wondering </span>
          <span className="nk-float-slow inline-block align-middle text-[34px] [transform:rotate(11deg)]">
            👀
          </span>
        </h1>
      </ScrollReveal>

      <ScrollReveal variant="right" delay={100}>
        <div className="overflow-hidden rounded-[24px] shadow-sm">
          {FAQS.map((item) => {
            const isOpen = openId === item.id
            return (
              <div key={item.id} style={{ backgroundColor: item.color }}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? '' : item.id)}
                  className="group flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-opacity hover:opacity-92 sm:px-7 sm:py-6"
                >
                  <span className="nk-font-dm text-[18px] font-semibold leading-[1.28] text-[#0e0e0e] sm:text-[21px]">
                    {item.question}
                  </span>
                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0e0e0e] text-white transition-transform duration-300 group-hover:scale-105"
                    style={{ transform: isOpen ? 'rotate(90deg)' : 'rotate(0deg)' }}
                  >
                    <ArrowRight
                      size={19}
                      strokeWidth={2.5}
                      className="transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </span>
                </button>

                <div
                  className="grid transition-[grid-template-rows] duration-300 ease-out"
                  style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
                >
                  <div className="overflow-hidden">
                    <p className="nk-font-dm px-6 pb-6 text-[15.5px] leading-[1.6] text-[#2b2b2b] sm:px-7 sm:text-[16px]">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </ScrollReveal>
    </section>
  )
}
