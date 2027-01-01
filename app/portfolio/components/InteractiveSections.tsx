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
  const ref = useRef<HTMLDivElement | null>(null)
  const [inView, setInView] = useState(true)

  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(
      (entries) => setInView(entries.some((e) => e.isIntersecting)),
      { rootMargin: '120px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const repeated = Array.from({ length: 8 }, (_, idx) => (
    <span key={idx} className="nk-ticker-text">
      {text}
    </span>
  ))

  return (
    <div ref={ref} data-inview={inView} className={`nk-ticker-band ${className}`}>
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

export function ServicesSection() {
  return (
    <section
      id="services"
      className="relative z-10 mx-auto w-full max-w-[1140px] px-5 py-20 sm:px-8 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[860px]">
        <ScrollReveal variant="up">
          <h2 className="mb-14 text-center text-[28px] leading-[1.15] text-[#374459] sm:mb-16 sm:text-[42px]">
            <strong className="nk-font-display font-bold">Things I can help you </strong>
            <span className="nk-font-script mx-1 inline-block text-[34px] font-normal sm:text-[50px]">
              bring to
            </span>
            <span className="nk-font-retro ml-1 inline-block text-[26px] uppercase tracking-[0.06em] sm:text-[38px]">
              life
            </span>
          </h2>
        </ScrollReveal>

        {/* All 4 tilted neo-brutalist cards laid out cleanly one by one */}
        <div className="flex flex-col gap-12 sm:gap-14">
          {SERVICES.map((svc, idx) => {
            const isEven = idx % 2 === 0
            const photoTilt = isEven ? 3 : -3
            const cardTilt = isEven ? -2.2 : 2.2

            return (
              <ScrollReveal key={svc.id} variant="up" delay={idx * 60}>
                <div
                  className="nk-stack-card-static relative mx-auto w-full"
                  style={
                    {
                      backgroundColor: svc.bg,
                      '--card-tilt': `${cardTilt}deg`,
                    } as React.CSSProperties
                  }
                >
                  {/* Floating tilted sticker stamp anchored on alternating outer corner */}
                  <div
                    aria-hidden="true"
                    className={`nk-font-display pointer-events-none absolute -top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#222222] text-[15px] font-bold text-white shadow-[3px_3px_0_#222222] sm:-top-5 sm:h-14 sm:w-14 sm:text-[18px] ${
                      isEven ? '-left-2 -rotate-12 sm:-left-5' : '-right-2 rotate-12 sm:-right-5'
                    }`}
                    style={{ backgroundColor: svc.iconBg }}
                  >
                    0{idx + 1}
                  </div>

                  <div className="grid w-full grid-cols-1 items-center gap-6 overflow-hidden rounded-[26px] p-6 sm:p-8 md:grid-cols-[1.08fr_0.92fr] md:gap-8 md:p-10">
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

                      <h3 className="nk-font-display text-[24px] font-bold leading-[1.08] tracking-[-0.025em] text-[#1a1a1a] sm:text-[32px] md:text-[34px]">
                        {svc.title}
                      </h3>

                      <p className="nk-font-dm mt-2.5 max-w-[440px] text-[14px] font-medium leading-[1.55] text-[#2c3340] sm:mt-3 sm:text-[15.5px]">
                        {svc.description}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5 sm:mt-5 sm:gap-2">
                        {svc.tags.map((tag, tagIdx) => (
                          <span
                            key={tag}
                            className="nk-font-dm rounded-full border-[1.5px] border-[#222222] bg-white/90 px-2.5 py-1 text-[11.5px] font-semibold leading-none text-[#1a1a1a] shadow-[2px_2px_0_rgba(34,34,34,0.85)] sm:px-3 sm:py-1.5 sm:text-[12px]"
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
                    <div className="relative mx-auto w-full max-w-[340px] md:max-w-none">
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
                        <div className="relative h-[180px] w-full overflow-hidden rounded-[12px] border border-[#222222]/15 bg-[#fcf5ea] sm:h-[215px] md:h-[250px]">
                          <img
                            src={svc.previewImage}
                            alt={svc.title}
                            loading="lazy"
                            className="h-full w-full object-cover"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            )
          })}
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

  // Scroll-linked subtle depth scale (rAF-throttled, transform-only — no filter repaints)
  useEffect(() => {
    if (index === total - 1) return
    let rafId = 0
    const update = () => {
      rafId = 0
      if (window.innerWidth < 768) return
      const el = articleRef.current
      const inner = scaleRef.current
      if (!el || !inner) return
      const rect = el.getBoundingClientRect()
      if (rect.bottom < -120 || rect.top > window.innerHeight + 120) return
      const stickyDelta = project.stickyTop - rect.top
      const progress = Math.max(0, Math.min(1, stickyDelta / 600))
      const scale = 1 - progress * 0.04
      inner.style.transform = `rotate(${project.rotateDeg}deg) scale(${scale.toFixed(4)})`
    }
    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
    }
  }, [index, total, project.rotateDeg, project.stickyTop])

  const prev = () => setSlide((s) => (s - 1 + project.images.length) % project.images.length)
  const next = () => setSlide((s) => (s + 1) % project.images.length)

  return (
    <article
      ref={articleRef}
      className="relative mx-auto w-full max-w-[1125px] md:sticky"
      style={{
        top: project.stickyTop,
        zIndex: 10 + index,
      }}
    >
      <div
        ref={scaleRef}
        className="nk-project-card-inner relative w-full transition-shadow duration-300"
        style={{
          transform: `rotate(${project.rotateDeg}deg)`,
          transformOrigin: 'center top',
          willChange: 'transform',
        }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* Dynamic complementary card surface + crisp vector paperclip */}
        <div
          className="nk-project-card-grid"
          style={{ backgroundColor: project.bgHex }}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 64 96"
            className="nk-project-clip"
            fill="none"
            stroke={project.clipColor ?? project.titleColor}
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M48 28v38a16 16 0 0 1-32 0V20a11 11 0 0 1 22 0v42a6 6 0 0 1-12 0V30" />
          </svg>

          <div className="flex flex-col items-start justify-center">
            <h3
              className="nk-font-playfair text-[32px] font-semibold leading-[1.12] tracking-[-0.015em] sm:text-[42px]"
              style={{ color: project.titleColor }}
            >
              {project.title}
              {project.subtitle && (
                <>
                  {' '}
                  <span className="font-medium italic opacity-90">{project.subtitle}</span>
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
                    className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white opacity-90 backdrop-blur-sm transition-opacity hover:bg-black/65 lg:opacity-0 lg:group-hover:opacity-100"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white opacity-90 backdrop-blur-sm transition-opacity hover:bg-black/65 lg:opacity-0 lg:group-hover:opacity-100"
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
      className="inline-flex max-w-full items-center gap-2.5 rounded-[30px] bg-[#fa6969] py-1.5 pl-4 pr-1.5 text-white shadow-[0_2px_2px_rgba(0,0,0,0.25)] transition-transform duration-300 hover:scale-105 sm:gap-3.5 sm:pl-6"
    >
      <span className="nk-font-manrope text-[13.5px] font-bold tracking-[-0.02em] sm:text-[16px]">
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
      <div className="nk-corkboard relative px-4 py-12 sm:px-10 sm:py-16 lg:px-16">
        <ScrollReveal variant="pop">
          <div
            className="nk-sticky-note nk-wall-note relative z-10 mb-10 inline-block max-w-[330px] bg-[#fbfaf5] px-5 pb-5 pt-7 sm:px-6"
            style={{ transform: 'rotate(-4deg)', '--note-rotate': '-4deg' } as React.CSSProperties}
          >
            <span className="nk-pin" style={{ background: PIN_BG.red }} aria-hidden="true" />
            <h2 className="nk-font-display text-[22px] font-bold leading-[1.05] tracking-[-0.02em] text-[#1f2a1e]">
              The wall of nice words
            </h2>
            <p className="nk-font-dm mt-2 text-[13px] leading-[1.4] text-[#4e5c4d]">
              Short notes from people who&apos;ve built and worked with Vishal.
            </p>
          </div>
        </ScrollReveal>

        <div className="mx-auto grid max-w-[920px] grid-cols-1 items-start gap-9 md:grid-cols-2 lg:gap-12">
          {TESTIMONIALS.map((note, idx) => (
            <ScrollReveal key={note.id} variant="pop" delay={idx * 75}>
              <div
                className="nk-sticky-note nk-wall-note relative flex min-h-[200px] flex-col justify-between px-5 pb-5 pt-8 text-[#1d1b16] sm:min-h-[215px] sm:px-6"
                style={
                  {
                    backgroundColor: note.color,
                    transform: `rotate(${note.rotateDeg}deg) translateY(${note.offsetY}px)`,
                    '--note-rotate': `${note.rotateDeg}deg`,
                  } as React.CSSProperties
                }
              >
                <span
                  className="nk-pin"
                  style={{ background: PIN_BG[note.pinColor] }}
                  aria-hidden="true"
                />
                <blockquote className="nk-font-hand text-[25px] font-semibold leading-[1.24] text-[#1b1a17] sm:text-[28px]">
                  {note.quote}
                </blockquote>
                <div className="mt-5 flex items-center justify-between gap-2 border-t border-black/12 pt-3">
                  <div>
                    <div className="nk-font-display text-[14px] font-bold leading-[1.2] text-[#1d1b16]">
                      {note.name}
                    </div>
                    <div className="nk-font-dm mt-0.5 text-[11.5px] font-medium text-[#3b433b]">
                      {note.role}
                    </div>
                  </div>
                  <span
                    aria-hidden="true"
                    className="rounded-full border border-black/12 bg-white/55 px-2.5 py-0.5 text-[11px] font-semibold text-[#1d1b16]"
                  >
                    ★ 5.0
                  </span>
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
      className="mx-auto grid max-w-[1160px] grid-cols-1 items-start gap-10 px-5 py-16 sm:gap-12 sm:px-10 sm:py-24 lg:grid-cols-[0.88fr_1.12fr] lg:gap-16"
    >
      <ScrollReveal variant="left" className="lg:sticky lg:top-32">
        <span className="nk-font-dm inline-block rounded-full bg-[#f9ab3b] px-4 py-1.5 text-[13px] font-semibold text-white shadow-xs">
          A Little Q&amp;A
        </span>

        <h1 className="mt-5 text-[30px] leading-[1.08] tracking-[-0.02em] text-[#222222] sm:text-[42px] lg:text-[48px]">
          <span className="nk-font-display font-semibold">A Few </span>
          <span className="nk-font-script text-[36px] font-normal sm:text-[50px] lg:text-[56px]">Things</span>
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
