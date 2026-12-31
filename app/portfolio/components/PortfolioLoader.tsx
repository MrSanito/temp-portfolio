'use client'

import { useEffect, useState } from 'react'
import { PORTFOLIO_ASSETS, SERVICES } from '../data'

const STATUS_MESSAGES = [
  'Brewing coffee & warming up APIs...',
  'Stacking the tilted cards...',
  'Waking up Chiku...',
  'Polishing the pixels...',
]

// Assets to preload eagerly so the hero & stacked deck are crisp the instant the curtain lifts
const PRELOAD_IMAGES = [
  PORTFOLIO_ASSETS.logo,
  PORTFOLIO_ASSETS.heroPortrait,
  PORTFOLIO_ASSETS.chikuBirdSprite,
  PORTFOLIO_ASSETS.aboutPortrait,
  ...SERVICES.map((s) => s.previewImage),
]

function preloadImage(src: string): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image()
    let done = false
    const finish = () => {
      if (done) return
      done = true
      resolve()
    }
    img.onload = () => {
      if (typeof img.decode === 'function') {
        img.decode().catch(() => {}).finally(finish)
      } else {
        finish()
      }
    }
    img.onerror = finish
    img.src = src
    if (img.complete) finish()
  })
}

export function PortfolioLoader() {
  const [progress, setProgress] = useState(0)
  const [msgIdx, setMsgIdx] = useState(0)
  const [leaving, setLeaving] = useState(false)
  const [gone, setGone] = useState(false)

  useEffect(() => {
    let cancelled = false
    const startTime = performance.now()
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const msgTimer = window.setInterval(() => {
      setMsgIdx((prev) => (prev + 1) % STATUS_MESSAGES.length)
    }, 950)

    // Collect real tasks: fonts + window load + eager hero/service/sprite images
    const uniqueImgs = Array.from(new Set(PRELOAD_IMAGES.filter(Boolean)))
    const totalTasks = uniqueImgs.length + 2 // +1 fonts, +1 window load
    let completed = 0

    const markDone = () => {
      if (cancelled) return
      completed += 1
      const pct = Math.min(100, Math.round((completed / totalTasks) * 100))
      setProgress((prev) => Math.max(prev, pct))
    }

    const fontsTask =
      document.fonts?.ready
        ? document.fonts.ready.catch(() => {}).finally(markDone)
        : Promise.resolve().finally(markDone)

    const loadTask =
      document.readyState === 'complete'
        ? Promise.resolve().finally(markDone)
        : new Promise<void>((resolve) => {
            window.addEventListener('load', () => resolve(), { once: true })
          }).finally(markDone)

    const imgTasks = uniqueImgs.map((src) => preloadImage(src).finally(markDone))

    const allDone = Promise.all([fontsTask, loadTask, ...imgTasks])
    // Safety cap so slow connections never stay stuck forever
    const safetyTimeout = new Promise<void>((resolve) => {
      window.setTimeout(resolve, 5200)
    })

    let exitTimer = 0
    let unmountTimer = 0

    Promise.race([allDone, safetyTimeout]).then(() => {
      if (cancelled) return
      setProgress(100)
      const elapsed = performance.now() - startTime
      // Keep brief minimum display so cached reloads feel intentional instead of flashing
      const holdMs = Math.max(0, 480 - elapsed)
      exitTimer = window.setTimeout(() => {
        if (cancelled) return
        setLeaving(true)
        document.body.style.overflow = prevOverflow
        unmountTimer = window.setTimeout(() => {
          if (!cancelled) setGone(true)
        }, 680)
      }, holdMs)
    })

    return () => {
      cancelled = true
      document.body.style.overflow = prevOverflow
      window.clearInterval(msgTimer)
      window.clearTimeout(exitTimer)
      window.clearTimeout(unmountTimer)
    }
  }, [])

  if (gone) return null

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
      className={`nk-loader ${leaving ? 'is-leaving' : ''}`}
    >
      {/* Subtle decorative corner sparkles */}
      <span aria-hidden="true" className="nk-loader-sparkle" style={{ left: '12%', top: '18%' }}>
        ✦
      </span>
      <span
        aria-hidden="true"
        className="nk-loader-sparkle"
        style={{ right: '14%', top: '24%', animationDelay: '-0.8s', color: '#b3446c' }}
      >
        ✧
      </span>
      <span
        aria-hidden="true"
        className="nk-loader-sparkle"
        style={{ left: '18%', bottom: '20%', animationDelay: '-1.5s', color: '#0b7efd' }}
      >
        ❋
      </span>
      <span
        aria-hidden="true"
        className="nk-loader-sparkle"
        style={{ right: '16%', bottom: '22%', animationDelay: '-0.4s' }}
      >
        ★
      </span>

      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        {/* Orbiting dashed badge around the Zynito avatar */}
        <div className="relative mb-6 flex h-[126px] w-[126px] items-center justify-center">
          <div className="nk-loader-orbit" aria-hidden="true" />
          <div className="nk-loader-avatar-wrap flex h-[96px] w-[96px] items-center justify-center rounded-full border-2 border-[#222222] bg-[#fcf5ea] shadow-[5px_5px_0_#222222]">
            <img
              src={PORTFOLIO_ASSETS.logo}
              alt="Zynito"
              className="h-[80px] w-[80px] object-contain"
            />
          </div>
        </div>

        {/* Chunky ZynitO! brand title */}
        <div className="nk-font-display mb-1 flex items-baseline gap-1 text-[28px] font-bold tracking-[-0.02em] text-[#2f3a5f] sm:text-[34px]">
          <span>Zynito</span>
          <span className="nk-font-script text-[36px] font-normal text-[#b3446c] sm:text-[42px]">
            .in
          </span>
        </div>

        {/* Status microcopy */}
        <p
          key={msgIdx}
          className="nk-font-dm nk-loader-msg min-h-[22px] text-[13.5px] font-medium text-[#374459]/85 sm:text-[14.5px]"
        >
          {progress === 100 ? 'Ready — welcome in!' : STATUS_MESSAGES[msgIdx]}
        </p>

        {/* Neo-brutalist progress bar */}
        <div className="mt-6 w-[250px] sm:w-[300px]">
          <div className="h-[18px] w-full overflow-hidden rounded-full border-2 border-[#222222] bg-white p-[2px] shadow-[4px_4px_0_#222222]">
            <div
              className="nk-loader-bar-fill h-full rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="nk-font-dm mt-2.5 flex items-center justify-between text-[12px] font-bold tabular-nums text-[#2f3a5f]">
            <span className="uppercase tracking-[0.08em] opacity-75">Loading</span>
            <span>{progress}%</span>
          </div>
        </div>
      </div>
    </div>
  )
}
