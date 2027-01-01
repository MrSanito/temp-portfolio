'use client'

import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Menu, X } from 'lucide-react'
import {
  EXTERNAL_LINKS,
  GREETINGS,
  HERO_SPARKLES,
  HERO_STICKERS,
  PORTFOLIO_ASSETS,
  SERVICES,
} from '../data'

function LiveClock({ active = true }: { active?: boolean }) {
  const [now, setNow] = useState<Date | null>(null)

  useEffect(() => {
    if (!active) return
    const init = window.setTimeout(() => setNow(new Date()), 0)
    const id = window.setInterval(() => setNow(new Date()), 1000)
    return () => {
      window.clearTimeout(init)
      window.clearInterval(id)
    }
  }, [active])

  const hours = now ? (now.getHours() % 12) + now.getMinutes() / 60 : 9.33
  const minutes = now ? now.getMinutes() : 20
  const seconds = now ? now.getSeconds() : 0
  const timeText = now
    ? now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
    : '9:20 PM'

  return (
    <div
      className="select-none text-center"
      style={{ width: 'clamp(82px, 24vw, 134px)', color: '#2f3a5f' }}
    >
      <svg viewBox="0 0 100 100" className="mb-1.5 block w-full drop-shadow-sm">
        <circle cx="50" cy="50" r="46" fill="#ffffff" stroke="rgb(239, 175, 82)" strokeWidth="6" />
        {Array.from({ length: 12 }, (_, idx) => (
          <path
            key={idx}
            d="M50 10v7"
            stroke="rgb(47, 58, 95)"
            strokeWidth="2"
            transform={`rotate(${idx * 30} 50 50)`}
          />
        ))}
        <path
          d="M50 50v-22"
          stroke="rgb(47, 58, 95)"
          strokeWidth="5"
          strokeLinecap="round"
          transform={`rotate(${hours * 30} 50 50)`}
        />
        <path
          d="M50 50v-32"
          stroke="rgb(47, 58, 95)"
          strokeWidth="3.5"
          strokeLinecap="round"
          transform={`rotate(${minutes * 6} 50 50)`}
        />
        <path
          d="M50 50v-36"
          stroke="rgb(179, 68, 108)"
          strokeWidth="1.2"
          strokeLinecap="round"
          transform={`rotate(${seconds * 6} 50 50)`}
        />
        <circle cx="50" cy="50" r="3.5" fill="rgb(47, 58, 95)" />
      </svg>
      <div className="nk-font-dm text-[14px] font-medium tracking-tight text-[#2f3a5f]">
        {timeText}
      </div>
    </div>
  )
}

function TurntablePlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [volume, setVolume] = useState(0.7)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume
    }
  }, [volume])

  const togglePlay = async () => {
    const audio = audioRef.current
    if (!audio) return
    if (isPlaying) {
      audio.pause()
      setIsPlaying(false)
    } else {
      try {
        await audio.play()
        setIsPlaying(true)
      } catch {
        setIsPlaying(false)
      }
    }
  }

  const restartTrack = () => {
    const audio = audioRef.current
    if (!audio) return
    audio.currentTime = 0
    setProgress(0)
  }

  const handleTimeUpdate = () => {
    const audio = audioRef.current
    if (!audio || !audio.duration) return
    setProgress(Math.min(1, audio.currentTime / audio.duration))
  }

  const progressX = 184 + progress * (296 - 184)

  return (
    <div
      className={`nk-player relative select-none ${isPlaying ? 'is-playing' : ''}`}
      style={{ width: 'clamp(142px, 42vw, 215px)', aspectRatio: '400 / 480' }}
    >
      <audio
        ref={audioRef}
        src={PORTFOLIO_ASSETS.songUrl}
        loop
        preload="none"
        onTimeUpdate={handleTimeUpdate}
        onPause={() => setIsPlaying(false)}
        onPlay={() => setIsPlaying(true)}
      />
      <svg className="deckart" viewBox="0 0 400 480">
        <text className="note" x="60" y="250" fill="rgb(179, 68, 108)" style={{ animationDelay: '0s' }}>
          ♪
        </text>
        <text className="note" x="94" y="232" fill="rgb(179, 68, 108)" style={{ animationDelay: '-0.8s' }}>
          ♫
        </text>
        <text className="note" x="128" y="214" fill="rgb(179, 68, 108)" style={{ animationDelay: '-1.6s' }}>
          ♪
        </text>

        <defs>
          <clipPath id="nkart">
            <rect x="178" y="64" width="124" height="124" rx="4" />
          </clipPath>
        </defs>

        <g transform="rotate(7 240 190)">
          <rect x="158" y="8" width="164" height="350" rx="26" fill="#f29a86" />
          <rect x="164" y="12" width="152" height="342" rx="22" fill="#151515" />
          <rect x="216" y="28" width="48" height="6" rx="3" fill="#333" />
          <rect x="178" y="64" width="124" height="124" rx="4" fill="rgb(179, 68, 108)" />
          <image
            href={PORTFOLIO_ASSETS.albumCover}
            x="178"
            y="64"
            width="124"
            height="124"
            preserveAspectRatio="xMidYMid slice"
            clipPath="url(#nkart)"
          />
          <g fill="#fff" textAnchor="middle">
            <text x="240" y="211" fontSize="13" fontWeight="500" fontFamily="DM Sans, sans-serif">
              Shining
            </text>
            <text x="240" y="227" fontSize="10" opacity="0.6" fontFamily="DM Sans, sans-serif">
              {isPlaying ? 'Now Playing' : 'Tap to play'}
            </text>
          </g>
          <path d="M184 242H296" stroke="#555" strokeWidth="3" strokeLinecap="round" />
          <path d={`M184 242H${progressX}`} stroke="#1ed760" strokeWidth="3" strokeLinecap="round" />
          <circle cx={progressX} cy="242" r="5" fill="#fff" />

          <g fill="#fff">
            <g
              className="key"
              role="button"
              tabIndex={0}
              aria-label="Restart song"
              onClick={restartTrack}
              onKeyDown={(e) => e.key === 'Enter' && restartTrack()}
            >
              <rect x="186" y="256" width="34" height="34" fill="transparent" />
              <path d="M197 264h3v18h-3zM214 264v18l-13-9z" />
            </g>

            <g
              className="key"
              role="button"
              tabIndex={0}
              aria-label={isPlaying ? 'Pause' : 'Play'}
              onClick={togglePlay}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && togglePlay()}
            >
              <circle cx="240" cy="273" r="19" fill="transparent" stroke="#fff" strokeWidth="2" />
              {isPlaying ? (
                <>
                  <rect x="233" y="264" width="5" height="18" rx="1" />
                  <rect x="242" y="264" width="5" height="18" rx="1" />
                </>
              ) : (
                <path d="M234 263l16 10-16 10z" />
              )}
            </g>

            <g
              className="key"
              role="button"
              tabIndex={0}
              aria-label="Next song"
              onClick={restartTrack}
              onKeyDown={(e) => e.key === 'Enter' && restartTrack()}
            >
              <rect x="260" y="256" width="34" height="34" fill="transparent" />
              <path d="M280 264h3v18h-3zM266 264l13 9-13 9z" />
            </g>
          </g>
        </g>

        <path d="M40 330L130 290L385 320L325 385Z" fill="#f7f0d9" />
        <path d="M325 385L385 320V400L325 468Z" fill="#547fae" />
        <path d="M40 330L325 385V468L40 410Z" fill="#749fca" />
        <path d="M62 415v14l22 5v-15M296 466v13l22 3v-16" fill="#3d628f" />
        <path d="M252 368l64-22M266 376l64-22M280 383l60-21" stroke="#d8cfb2" strokeWidth="4" />

        <g transform="translate(150 335) scale(1 .42)">
          <g className="spin">
            <circle r="100" fill="#1b1b1d" />
            <circle r="86" fill="none" stroke="#3a3a3f" strokeWidth="3" />
            <circle r="72" fill="none" stroke="#3a3a3f" strokeWidth="3" />
            <circle r="58" fill="none" stroke="#3a3a3f" strokeWidth="3" />
            <circle r="44" fill="none" stroke="#3a3a3f" strokeWidth="3" />
            <path
              d="M-92 0A92 92 0 0 1-30-87M92 0A92 92 0 0 1 30 87"
              fill="none"
              stroke="#fff"
              strokeOpacity="0.3"
              strokeWidth="9"
            />
            <circle r="30" fill="#e58a92" />
            <rect x="8" y="-5" width="17" height="10" fill="#fff" />
          </g>
          <circle r="8" fill="#222" />
        </g>

        <g className="arm">
          <path
            d="M292 340L268 350L196 358"
            fill="none"
            stroke="#7c8448"
            strokeWidth="9"
            strokeLinejoin="round"
          />
          <circle cx="292" cy="340" r="13" fill="#7c8448" />
        </g>

        <g
          className="key"
          role="button"
          tabIndex={0}
          aria-label="Restart song"
          onClick={restartTrack}
          onKeyDown={(e) => e.key === 'Enter' && restartTrack()}
        >
          <path d="M56 372l20 4v20l-20-4z" fill="#f7f0d9" />
        </g>
        <g
          className="key"
          role="button"
          tabIndex={0}
          aria-label="Play or pause"
          onClick={togglePlay}
          onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && togglePlay()}
        >
          <path d="M82 377l20 4v20l-20-4z" fill="#f0a23c" />
        </g>

        <path d="M214 405l88 18" stroke="#22324a" strokeWidth="6" strokeLinecap="round" />
      </svg>

      <input
        type="range"
        min={0}
        max={1}
        step={0.01}
        value={volume}
        aria-label="Volume"
        onChange={(e) => setVolume(Number(e.target.value))}
        className="nk-player-vol"
      />
    </div>
  )
}

export function HeroNavbar() {
  const [servicesOpen, setServicesOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setServicesOpen(false)
      }
    }
    document.addEventListener('mousedown', onClickOutside)
    return () => document.removeEventListener('mousedown', onClickOutside)
  }, [])

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false)
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setServicesOpen(false)
        setMobileOpen(false)
      }
    }
    window.addEventListener('resize', onResize, { passive: true })
    document.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('resize', onResize)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  const scrollToSection = (id: string) => {
    setServicesOpen(false)
    setMobileOpen(false)
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <header className="nk-nav-wrap">
      <nav className="nk-nav-pill relative" aria-label="Primary">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
          aria-label="Zynito!"
          className="nk-logo-wrap group flex shrink-0 items-center"
        >
          <span className="nk-logo-text" aria-hidden="true">
            Zynit
          </span>
          <img
            src={PORTFOLIO_ASSETS.logo}
            alt=""
            aria-hidden="true"
            className="nk-logo-avatar"
          />
          <span className="nk-logo-text nk-logo-bang" aria-hidden="true">
            !
          </span>
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          <div className="relative" ref={menuRef}>
            <button
              type="button"
              className="nk-nav-link"
              onClick={() => setServicesOpen((prev) => !prev)}
              aria-expanded={servicesOpen}
            >
              SERVICES
              <ChevronDown
                size={15}
                strokeWidth={2.2}
                className={`transition-transform duration-200 ${servicesOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {servicesOpen && (
              <div
                className="absolute left-0 top-[calc(100%+16px)] w-[290px] rounded-2xl border border-[#222222]/15 bg-[#fcf5ea] p-2.5 shadow-xl"
                style={{ backdropFilter: 'blur(12px)' }}
              >
                {SERVICES.map((svc) => (
                  <button
                    key={svc.id}
                    type="button"
                    onClick={() => scrollToSection('services')}
                    className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-[#f2e8d7]"
                  >
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: svc.iconBg }}
                    />
                    <span className="nk-font-display text-[14px] font-medium text-[#252525]">
                      {svc.title}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <a
            href="#work"
            onClick={(e) => {
              e.preventDefault()
              scrollToSection('work')
            }}
            className="nk-nav-link"
          >
            SELECTED WORK
          </a>

          <a
            href="#curious"
            onClick={(e) => {
              e.preventDefault()
              scrollToSection('curious')
            }}
            className="nk-nav-link"
          >
            MY PLAYGROUND
          </a>

          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault()
              scrollToSection('about')
            }}
            className="nk-nav-link"
          >
            ABOUT ME
          </a>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={EXTERNAL_LINKS.enquiryForm}
            target="_blank"
            rel="noopener noreferrer"
            className="nk-nav-cta hidden sm:inline-flex"
          >
            START A PROJECT
          </a>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#222222]/20 bg-white/70 text-[#222222] lg:hidden"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {mobileOpen && (
          <div className="absolute left-0 right-0 top-[calc(100%+10px)] flex flex-col gap-1 rounded-3xl border border-[#222222] bg-[#fcf5ea] p-4 shadow-xl lg:hidden">
            <button
              type="button"
              onClick={() => scrollToSection('services')}
              className="nk-nav-link justify-between rounded-xl px-3 py-2.5 text-left hover:bg-[#f2e8d7]"
            >
              SERVICES
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('work')}
              className="nk-nav-link justify-between rounded-xl px-3 py-2.5 text-left hover:bg-[#f2e8d7]"
            >
              SELECTED WORK
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('curious')}
              className="nk-nav-link justify-between rounded-xl px-3 py-2.5 text-left hover:bg-[#f2e8d7]"
            >
              MY PLAYGROUND
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('about')}
              className="nk-nav-link justify-between rounded-xl px-3 py-2.5 text-left hover:bg-[#f2e8d7]"
            >
              ABOUT ME
            </button>
            <a
              href={EXTERNAL_LINKS.enquiryForm}
              target="_blank"
              rel="noopener noreferrer"
              className="nk-nav-cta mt-2 inline-flex w-full"
            >
              START A PROJECT
            </a>
          </div>
        )}
      </nav>
    </header>
  )
}

export function HeroFloatingFrame({ frameRef }: { frameRef?: React.RefObject<HTMLDivElement | null> }) {
  return (
    <div
      className="absolute right-[3.8vw] top-[168px] hidden lg:block"
      style={{ width: 'clamp(230px, 20vw, 310px)' }}
    >
      <div ref={frameRef} className="nk-parallax-frame">
        <div className="nk-frame-hang relative">
          <img
            src={PORTFOLIO_ASSETS.heroPortrait}
            alt="Vishal (Zynito) in a gold frame"
            className="block h-auto w-full"
          />
          {HERO_STICKERS.map((sticker, idx) => (
            <img
              key={sticker.id}
              src={sticker.image}
              alt=""
              aria-hidden="true"
              className="nk-sticker"
              style={{
                left: `${sticker.x}%`,
                top: `${sticker.y}%`,
                width: `${sticker.size}%`,
                animationDelay: `${idx * 0.4}s`,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export function HeroSection({
  fadeRef,
  externalFrameRef,
  hideDesktopFrame = false,
}: {
  fadeRef?: React.RefObject<HTMLDivElement | null>
  externalFrameRef?: React.RefObject<HTMLDivElement | null>
  hideDesktopFrame?: boolean
} = {}) {
  const heroRef = useRef<HTMLElement | null>(null)
  const fxRef = useRef<HTMLDivElement | null>(null)
  const clockRef = useRef<HTMLDivElement | null>(null)
  const playerRef = useRef<HTMLDivElement | null>(null)
  const localFrameRef = useRef<HTMLDivElement | null>(null)
  const frameRef = externalFrameRef ?? localFrameRef
  const centerRef = useRef<HTMLDivElement | null>(null)
  const pointerRafRef = useRef(0)
  const lastTrailRef = useRef(0)
  const [greetingIndex, setGreetingIndex] = useState(1)
  const [inView, setInView] = useState(true)

  useEffect(() => {
    const el = heroRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(
      (entries) => setInView(entries.some((e) => e.isIntersecting)),
      { rootMargin: '120px 0px' },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      if (pointerRafRef.current) window.cancelAnimationFrame(pointerRafRef.current)
    }
  }, [])

  useEffect(() => {
    if (!inView) return
    const id = window.setInterval(() => {
      setGreetingIndex((prev) => (prev + 1) % GREETINGS.length)
    }, 2800)
    return () => window.clearInterval(id)
  }, [inView])

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = heroRef.current
    if (!el) return
    const clientX = e.clientX
    const clientY = e.clientY

    if (!pointerRafRef.current && window.innerWidth >= 1024) {
      pointerRafRef.current = window.requestAnimationFrame(() => {
        pointerRafRef.current = 0
        const r = el.getBoundingClientRect()
        const cx = ((clientX - r.left) / r.width - 0.5) * 2
        const cy = ((clientY - r.top) / r.height - 0.5) * 2
        if (centerRef.current) {
          centerRef.current.style.transform = `translate3d(${(cx * -14).toFixed(1)}px, ${(cy * -10).toFixed(1)}px, 0)`
        }
        if (clockRef.current) {
          clockRef.current.style.transform = `translate3d(${(cx * 38).toFixed(1)}px, ${(cy * 26).toFixed(1)}px, 0)`
        }
        if (playerRef.current) {
          playerRef.current.style.transform = `translate3d(${(cx * 18).toFixed(1)}px, ${(cy * 12).toFixed(1)}px, 0)`
        }
        if (frameRef.current) {
          frameRef.current.style.transform = `perspective(900px) translate3d(${(cx * 28).toFixed(1)}px, ${(cy * 18).toFixed(1)}px, 0) rotateY(${(cx * 15).toFixed(2)}deg) rotateX(${(cy * -11).toFixed(2)}deg)`
        }
      })
    }

    const now = performance.now()
    const fx = fxRef.current
    if (fx && now - lastTrailRef.current > 110 && fx.childElementCount < 10) {
      lastTrailRef.current = now
      const r = el.getBoundingClientRect()
      const glyphs = ['✦', '✧', '❋', '★']
      const colors = ['#efaf52', '#b3446c', '#f5c04e', '#0b7efd']
      const span = document.createElement('span')
      span.className = 'nk-trail'
      span.textContent = glyphs[Math.floor(Math.random() * glyphs.length)]
      span.style.left = `${clientX - r.left}px`
      span.style.top = `${clientY - r.top}px`
      span.style.color = colors[Math.floor(Math.random() * colors.length)]
      span.style.setProperty('--dx', `${(Math.random() - 0.5) * 54}px`)
      fx.appendChild(span)
      window.setTimeout(() => span.remove(), 920)
    }
  }

  const handlePointerLeave = () => {
    if (pointerRafRef.current) {
      window.cancelAnimationFrame(pointerRafRef.current)
      pointerRafRef.current = 0
    }
    if (centerRef.current) centerRef.current.style.transform = 'translate3d(0px, 0px, 0)'
    if (clockRef.current) clockRef.current.style.transform = 'translate3d(0px, 0px, 0)'
    if (playerRef.current) playerRef.current.style.transform = 'translate3d(0px, 0px, 0)'
    if (frameRef.current) frameRef.current.style.transform = 'none'
  }

  const greeting = GREETINGS[greetingIndex]
  const nameLetters = Array.from('I’m Zynito.')

  return (
    <section
      id="top"
      ref={heroRef}
      data-inview={inView}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="nk-hero flex flex-col justify-center"
    >
      {/* Sparkle cursor trail overlay */}
      <div ref={fxRef} aria-hidden="true" className="nk-hero-fx" />

      {/* Subtle golden twinkling dust sparkles */}
      {hideDesktopFrame ? null : (
        HERO_SPARKLES.map((s, idx) => (
          <span
            key={idx}
            aria-hidden="true"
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
        ))
      )}

      {/* Desktop fading wrapper (clock, turntable & center text fade into mist while frame stays pinned) */}
      <div ref={fadeRef} className="nk-hero-fade-group">
        {/* Desktop floating Clock */}
        <div ref={clockRef} className="nk-parallax-clock absolute left-[4.2vw] top-[120px] z-10 hidden lg:block">
          <LiveClock active={inView} />
        </div>

        {/* Desktop floating Turntable */}
        <div ref={playerRef} className="nk-parallax-player absolute bottom-[68px] left-[7.5vw] z-20 hidden lg:block">
          <TurntablePlayer />
        </div>

        {!hideDesktopFrame && <HeroFloatingFrame frameRef={frameRef} />}

        {/* Center Hero Content */}
        <div ref={centerRef} className="nk-parallax-center relative z-10 mx-auto flex w-full max-w-[920px] flex-col items-center px-4 pb-16 pt-6 text-center sm:px-6 sm:pt-8 lg:pb-24 lg:pt-12">
          {/* Mobile & Tablet portrait shown above greeting */}
          <div className="relative mb-5 w-[180px] sm:mb-6 sm:w-[230px] lg:hidden">
            <div className="nk-frame-hang relative">
              <img
                src={PORTFOLIO_ASSETS.heroPortrait}
                alt="Vishal (Zynito) in a gold frame"
                className="block h-auto w-full"
              />
              {HERO_STICKERS.map((sticker, idx) => (
                <img
                  key={sticker.id}
                  src={sticker.image}
                  alt=""
                  aria-hidden="true"
                  className="nk-sticker"
                  style={{
                    left: `${sticker.x}%`,
                    top: `${sticker.y}%`,
                    width: `${sticker.size}%`,
                    animationDelay: `${idx * 0.4}s`,
                  }}
                />
              ))}
            </div>
          </div>

          <div className="flex min-h-[1.25em] items-center justify-center">
            <div key={greeting.lang} className="nk-greeting" dir={greeting.lang === 'ur' ? 'rtl' : 'ltr'}>
              {greeting.text}
            </div>
          </div>

          <h1 className="nk-name mt-1" aria-label="I’m Zynito.">
            {nameLetters.map((char, idx) => (
              <span
                key={idx}
                aria-hidden="true"
                style={{ animationDelay: `${(0.2 + idx * 0.05).toFixed(2)}s` }}
              >
                {char}
              </span>
            ))}
          </h1>

          <p className="nk-role">a Backend &amp; AI Engineer.</p>

          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault()
              document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="nk-hero-cta"
          >
            Get to know me →
          </a>

          {/* Mobile & Tablet Clock + Turntable */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 sm:mt-10 sm:gap-8 lg:hidden">
            <LiveClock active={inView} />
            <TurntablePlayer />
          </div>
        </div>
      </div>

      {/* Bottom cream melt gradient */}
      <div className="nk-hero-melt" aria-hidden="true" />
    </section>
  )
}
