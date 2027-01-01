'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowUp, ArrowUpRight, X } from 'lucide-react'
import {
  CURIOUS_FOLDERS,
  EXTERNAL_LINKS,
  POLAROID_ROW_1,
  POLAROID_ROW_2,
  PORTFOLIO_ASSETS,
  SHELVES,
  SOCIAL_LINKS,
  type PolaroidPhoto,
  type ShelfItem,
} from '../data'
import { ScrollReveal } from './ScrollReveal'
import { VenomButton } from './VenomButton'

export function ProjectCtaBanner() {
  return (
    <section className="relative mx-auto my-6 max-w-[1440px] overflow-hidden">
      <div className="relative w-full">
        <img
          src={PORTFOLIO_ASSETS.ctaWaveBg}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />

        <div className="relative z-10 mx-auto grid max-w-[1220px] grid-cols-1 items-center gap-10 px-6 py-20 sm:px-10 lg:grid-cols-[1fr_1fr] lg:gap-14 lg:py-24">
          <ScrollReveal variant="left" className="relative mx-auto w-full max-w-[500px]">
            <img
              src={PORTFOLIO_ASSETS.ctaGif}
              alt="Excited SpongeBob ready to hear your project idea"
              loading="lazy"
              className="block h-auto w-full rounded-2xl object-cover shadow-md"
            />
            <span
              aria-hidden="true"
              className="nk-float-slow absolute -left-4 -top-5 text-[38px] drop-shadow-sm [transform:rotate(-12deg)]"
            >
              😁
            </span>
            <span
              aria-hidden="true"
              className="nk-float-slow absolute -bottom-4 -left-4 text-[34px] drop-shadow-sm [transform:rotate(14deg)]"
              style={{ animationDelay: '-1.2s' }}
            >
              ⭐️
            </span>
            <span
              aria-hidden="true"
              className="nk-float-slow absolute -bottom-6 right-1 text-[42px] drop-shadow-sm [transform:rotate(-10deg)]"
              style={{ animationDelay: '-2.3s' }}
            >
              ☎️
            </span>
          </ScrollReveal>

          <ScrollReveal variant="right" delay={100} className="flex flex-col items-center text-center">
            <h2 className="text-[32px] leading-[1.2] text-[#2b2b30] sm:text-[42px]">
              <strong className="nk-font-display font-bold">Have a Project </strong>
              <span className="nk-font-script mx-1 inline-block text-[40px] font-normal sm:text-[54px]">
                in
              </span>
              <strong className="nk-font-display font-bold"> Mind ?</strong>
            </h2>

            <p className="nk-font-dm mt-4 max-w-[490px] text-[15.5px] leading-[1.6] text-[#2f2f2f] sm:text-[17px]">
              I&apos;d love to hear about it! Whether you have a clear plan or just an idea
              you&apos;re figuring out, tell me a little about it. Fill out my project enquiry form
              and let&apos;s get the conversation started
            </p>

            <VenomButton href={EXTERNAL_LINKS.enquiryForm} label="Start a Project !" className="mt-1" />
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}

export function BookshelfSection() {
  const [selected, setSelected] = useState<ShelfItem | null>(null)

  return (
    <section id="books" className="mx-auto max-w-[1380px] px-5 py-20 sm:px-8 sm:py-24">
      <ScrollReveal variant="up" className="mb-12 text-center">
        <h2 className="text-[30px] leading-[1.2] text-[#2b2b30] sm:text-[40px]">
          <strong className="nk-font-display font-bold">Things That Make </strong>
          <span className="nk-font-script mx-1 inline-block text-[38px] font-normal sm:text-[52px]">
            Me
          </span>
          <strong className="nk-font-display font-bold"> , Me.</strong>
        </h2>
        <p className="nk-font-dm mt-2 text-[15px] text-[#4b4b4f] sm:text-[16px]">
          A collection of things I love, things I&apos;m learning and everything in between.
        </p>
      </ScrollReveal>

      <div className="flex flex-col gap-16">
        {SHELVES.map((items, shelfIdx) => (
          <ScrollReveal key={shelfIdx} variant="up" delay={shelfIdx * 140} className="w-full">
            <div className="nk-shelf-box px-3 pb-0 pt-8 sm:px-10">
              <div className="flex flex-wrap items-end justify-center gap-4 sm:gap-7 lg:flex-nowrap lg:justify-evenly lg:gap-8">
                {items.map((item) => {
                  const isBook = item.type === 'book'
                  return isBook ? (
                    <button
                      key={item.id}
                      type="button"
                      aria-label="Book"
                      onClick={() => setSelected(item)}
                      className="nk-book-btn relative shrink-0 focus:outline-none"
                      style={{
                        width: item.width || 118,
                        transform: item.offsetY ? `translateY(${item.offsetY}px)` : undefined,
                      }}
                    >
                      <img
                        src={item.image}
                        alt={item.alt}
                        loading="lazy"
                        className="block h-auto w-full rounded-[2px] shadow-[4px_4px_12px_rgba(47,36,24,0.22)]"
                      />
                    </button>
                  ) : (
                    <div
                      key={item.id}
                      className="nk-decor-item relative shrink-0 select-none"
                      style={{
                        width: item.width || 95,
                        transform: `translateY(${item.offsetY || 0}px) rotate(${item.tilt || 0}deg)`,
                      }}
                    >
                      <img
                        src={item.image}
                        alt={item.alt}
                        loading="lazy"
                        className="block h-auto w-full object-contain drop-shadow-[0_6px_8px_rgba(47,36,24,0.18)]"
                      />
                    </div>
                  )
                })}
              </div>
            </div>
            <div className="nk-shelf-ledge" aria-hidden="true" />
          </ScrollReveal>
        ))}
      </div>

      {selected && (
        <div
          className="nk-sd-overlay fixed inset-0 z-[90] flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
          onClick={() => setSelected(null)}
        >
          <div
            className="nk-sd-card relative flex w-full max-w-[460px] flex-col items-center rounded-3xl bg-[#fbf8f1] p-7 text-center shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close book preview"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#efe7d8] text-[#2b2b30] transition-transform hover:scale-105 hover:bg-[#e5d9c3]"
            >
              <X size={18} />
            </button>
            <img
              src={selected.image}
              alt={selected.alt}
              className="max-h-[380px] w-auto rounded-lg shadow-xl"
            />
            <p className="nk-font-display mt-5 text-[20px] font-semibold text-[#2b2b30]">
              {selected.alt}
            </p>
            <span className="mt-1 rounded-full bg-[#f3eebe] px-3 py-1 text-[12px] font-medium text-[#5c5032]">
              From Vishal&apos;s Bookshelf
            </span>
          </div>
        </div>
      )}
    </section>
  )
}

function FolderNode({
  folder,
  index,
}: {
  folder: (typeof CURIOUS_FOLDERS)[number]
  index: number
}) {
  const [hovered, setHovered] = useState(false)

  return (
    <a
      href={folder.link}
      target="_blank"
      rel="noopener noreferrer"
      className="nk-folder-btn group relative flex flex-col items-center text-center no-underline"
      style={{ animationDelay: `${index * -0.65}s` }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative h-[92px] w-[116px]">
        <div
          className="absolute left-0 top-0 h-[26px] w-[52px] rounded-t-[10px]"
          style={{ backgroundColor: folder.color, filter: 'brightness(0.92)' }}
        />
        <div
          className="absolute inset-x-0 bottom-0 top-[14px] rounded-[12px] rounded-tl-[4px]"
          style={{ backgroundColor: folder.color, filter: 'brightness(0.92)' }}
        />

        <div className="absolute inset-x-0 top-[4px] z-[2] flex items-center justify-center gap-1.5 text-[30px] leading-none">
          <span className="nk-folder-sticker [transform:rotate(-8deg)]">{folder.emoji1}</span>
          <span className="nk-folder-sticker [transform:rotate(10deg)]">{folder.emoji2}</span>
        </div>

        <div
          className="absolute inset-x-0 bottom-0 z-[3] h-[64px] rounded-[12px] shadow-[0_6px_14px_rgba(34,34,34,0.12)]"
          style={{
            background: `linear-gradient(180deg, ${folder.color} 0%, ${folder.color} 100%)`,
            borderTop: '2px solid rgba(255,255,255,0.55)',
          }}
        >
          <div className="absolute bottom-2.5 left-1/2 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-white px-2.5 py-1 shadow-xs">
            <span
              className="h-2 w-2 shrink-0 rounded-full"
              style={{ backgroundColor: folder.tagColor }}
            />
            <span className="text-[10.5px] font-medium leading-none text-[#222222]">
              {folder.tagText}
            </span>
          </div>
        </div>
      </div>

      <span className="nk-font-dm mt-2 max-w-[140px] text-[14.5px] font-medium leading-[1.2] text-[#222222]">
        {folder.title}
      </span>

      {hovered && (
        <div className="nk-chiku-bubble pointer-events-none absolute -top-2 left-1/2 z-40 hidden w-[230px] max-w-[calc(100vw-2rem)] -translate-x-1/2 -translate-y-full rounded-xl border border-black/10 bg-white p-3 text-left text-[12px] leading-[1.45] text-[#222222] shadow-xl sm:block">
          {folder.description}
        </div>
      )}
    </a>
  )
}

const CURIOUS_PATHS = [
  'M198.678 90.3 C477.089 90.3, 616.2945 199.15, 755.5 308',
  'M434.394 247.8 C594.947 247.8, 675.2235 277.9, 755.5 308',
  'M198.678 405.3 C477.089 405.3, 616.2945 356.65, 755.5 308',
  'M434.394 562.8 C594.947 562.8, 675.2235 435.4, 755.5 308',
  'M1312.322 90.3 C1033.911 90.3, 894.7055 199.15, 755.5 308',
  'M1076.606 247.8 C916.053 247.8, 835.7765 277.9, 755.5 308',
  'M1312.322 405.3 C1033.911 405.3, 894.7055 356.65, 755.5 308',
  'M1076.606 562.8 C916.053 562.8, 835.7765 435.4, 755.5 308',
]

export function CuriousSection() {
  const mapRef = useRef<HTMLDivElement | null>(null)
  const [threadsDrawn, setThreadsDrawn] = useState(false)

  useEffect(() => {
    const el = mapRef.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      const id = window.setTimeout(() => setThreadsDrawn(true), 0)
      return () => window.clearTimeout(id)
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setThreadsDrawn(true)
          io.disconnect()
        }
      },
      { threshold: 0.05, rootMargin: '80px 0px 80px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <section id="curious" className="relative mx-auto max-w-[1511px] px-4 py-20 sm:py-24">
      <ScrollReveal variant="up" className="mb-8 text-center">
        <h2 className="text-[32px] leading-[1.2] text-[#252525] sm:text-[50px]">
          <strong className="nk-font-display font-bold">Things </strong>
          <span className="nk-font-script mx-1 inline-block text-[40px] font-normal sm:text-[58px]">
            I&apos;m
          </span>
          <strong className="nk-font-display font-bold"> curious about</strong>
        </h2>
        <p className="nk-font-dm mx-auto mt-2 max-w-[560px] text-[14.5px] text-[#4e4e4e] sm:text-[16px]">
          Not expertise, just curiosity. These are the things I read, learn, and think about when I
          have free time.
        </p>
      </ScrollReveal>

      <div
        ref={mapRef}
        className="relative mx-auto hidden h-[700px] w-full max-w-[1440px] xl:block"
      >
        <svg
          viewBox="0 0 1511 700"
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
          fill="none"
          stroke="rgb(229, 55, 47)"
          strokeWidth="2"
        >
          {CURIOUS_PATHS.map((d, idx) => (
            <path
              key={idx}
              d={d}
              className={`nk-thread-path ${threadsDrawn ? 'is-drawn' : ''}`}
              style={{ transitionDelay: `${idx * 70}ms` }}
            />
          ))}
        </svg>

        <div
          className="pointer-events-none absolute left-1/2 top-[44%] z-[5] -translate-x-1/2 -translate-y-1/2"
          style={{ width: 470 }}
        >
          <img
            src={PORTFOLIO_ASSETS.curiousCenterPortrait}
            alt="Things I'm curious about"
            loading="lazy"
            className="block h-auto w-full object-contain"
          />
        </div>

        {CURIOUS_FOLDERS.map((folder, idx) => (
          <div
            key={folder.id}
            className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
            style={{
              left: `${folder.x}%`,
              top: `${folder.y}%`,
            }}
          >
            <ScrollReveal variant="pop" delay={idx * 65}>
              <FolderNode folder={folder} index={idx} />
            </ScrollReveal>
          </div>
        ))}
      </div>

      <div className="mx-auto flex max-w-[820px] flex-col items-center gap-8 sm:gap-10 xl:hidden">
        <img
          src={PORTFOLIO_ASSETS.curiousCenterPortrait}
          alt="Things I'm curious about"
          loading="lazy"
          className="w-[220px] object-contain sm:w-[300px]"
        />
        <div className="grid w-full grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-4 sm:gap-6">
          {CURIOUS_FOLDERS.map((folder, idx) => (
            <FolderNode key={folder.id} folder={folder} index={idx} />
          ))}
        </div>
      </div>
    </section>
  )
}

function PolaroidCard({
  photo,
  index,
  onOpen,
}: {
  photo: PolaroidPhoto
  index: number
  onOpen: (p: PolaroidPhoto) => void
}) {
  return (
    <div
      className="nk-polaroid-sway shrink-0"
      style={{
        animationDelay: `${index * -0.85}s`,
        transformOrigin: 'top center',
      }}
    >
      <button
        type="button"
        onClick={() => onOpen(photo)}
        className="nk-polaroid-card text-center focus:outline-none"
        style={{ transform: `rotate(${photo.tilt}deg)` }}
      >
        <span className="nk-peg" aria-hidden="true" />
        <img
          src={photo.image}
          alt={photo.caption}
          loading="lazy"
          draggable={false}
          className="block h-auto w-full select-none object-cover"
        />
        <div className="nk-font-dm flex h-[42px] items-center justify-center text-[13.5px] font-medium text-[#4a3b33]">
          {photo.caption}
        </div>
      </button>
    </div>
  )
}

function ClotheslineRow({
  photos,
  speed = 24,
  direction = 'left',
  active = true,
  onOpen,
}: {
  photos: PolaroidPhoto[]
  speed?: number
  direction?: 'left' | 'right'
  active?: boolean
  onOpen: (p: PolaroidPhoto) => void
}) {
  const trackRef = useRef<HTMLDivElement | null>(null)
  const halfWidthRef = useRef(0)
  const stateRef = useRef({
    offset: 0,
    inertia: 0,
    dragging: false,
    moved: false,
    lastX: 0,
    lastT: 0,
    vel: 0,
    paused: false,
  })

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    const measure = () => {
      halfWidthRef.current = track.scrollWidth / 2
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(track)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    if (!active) return
    let raf = 0
    let prev = performance.now()

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - prev) / 1000)
      prev = now
      const track = trackRef.current
      const st = stateRef.current
      const half = halfWidthRef.current
      if (track && half > 0) {
        if (!st.dragging) {
          if (Math.abs(st.inertia) > 1) {
            st.offset += st.inertia * dt
            st.inertia *= Math.pow(0.04, dt)
          } else if (!st.paused) {
            const dir = direction === 'right' ? 1 : -1
            st.offset += dir * speed * dt
          }
          while (st.offset > 0) st.offset -= half
          while (st.offset < -half) st.offset += half
        }
        track.style.transform = `translate3d(${st.offset.toFixed(1)}px, 0, 0)`
      }
      raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [active, direction, speed])

  const handleOpen = (photo: PolaroidPhoto) => {
    if (stateRef.current.moved) return
    onOpen(photo)
  }

  return (
    <div
      className="nk-polaroid-row relative cursor-grab overflow-hidden pt-5 active:cursor-grabbing"
      onMouseEnter={() => {
        stateRef.current.paused = true
      }}
      onMouseLeave={() => {
        stateRef.current.paused = false
        stateRef.current.dragging = false
      }}
      onPointerDown={(e) => {
        const st = stateRef.current
        st.dragging = true
        st.moved = false
        st.lastX = e.clientX
        st.lastT = performance.now()
        st.vel = 0
        st.inertia = 0
      }}
      onPointerMove={(e) => {
        const st = stateRef.current
        if (!st.dragging) return
        const now = performance.now()
        const dx = e.clientX - st.lastX
        if (Math.abs(dx) > 3) st.moved = true
        st.offset += dx
        const dt = Math.max(8, now - st.lastT) / 1000
        st.vel = dx / dt
        st.lastX = e.clientX
        st.lastT = now
      }}
      onPointerUp={() => {
        const st = stateRef.current
        if (!st.dragging) return
        st.dragging = false
        st.inertia = Math.max(-900, Math.min(900, st.vel))
        if (st.moved) {
          window.setTimeout(() => {
            st.moved = false
          }, 50)
        }
      }}
      onPointerCancel={() => {
        stateRef.current.dragging = false
      }}
    >
      <div className="nk-rope-line" aria-hidden="true" />
      <div
        ref={trackRef}
        className="-mt-1 flex w-max items-start gap-9 px-5 pb-8 pt-5 sm:gap-14 sm:px-7"
        style={{ willChange: 'transform' }}
      >
        {[...photos, ...photos].map((photo, idx) => (
          <PolaroidCard
            key={`${photo.id}-${idx}`}
            photo={photo}
            index={idx}
            onOpen={handleOpen}
          />
        ))}
      </div>
    </div>
  )
}

export function PhotographySection() {
  const [activePhoto, setActivePhoto] = useState<PolaroidPhoto | null>(null)
  const sectionRef = useRef<HTMLElement | null>(null)
  const [inView, setInView] = useState(true)

  useEffect(() => {
    const el = sectionRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(
      (entries) => setInView(entries.some((e) => e.isIntersecting)),
      { rootMargin: '220px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <section
      id="photos"
      ref={sectionRef}
      data-inview={inView}
      className="relative overflow-hidden py-20 sm:py-24"
    >
      <ScrollReveal variant="up" className="mb-12 px-5 text-center">
        <h2 className="text-[32px] leading-[1.2] text-[#252525] sm:text-[50px]">
          <strong className="nk-font-display font-bold">The </strong>
          <span className="nk-font-script mx-1 inline-block text-[40px] font-normal sm:text-[58px]">
            Way
          </span>
          <strong className="nk-font-display font-bold"> I See It</strong>
        </h2>
        <p className="nk-font-dm mt-2 text-[15px] text-[#4e4e4e] sm:text-[16px]">
          I love noticing the little things and keeping them alive through photographs
        </p>
      </ScrollReveal>

      <div className="flex flex-col gap-14">
        <ClotheslineRow photos={POLAROID_ROW_1} speed={26} direction="left" active={inView} onOpen={setActivePhoto} />
        <ClotheslineRow photos={POLAROID_ROW_2} speed={22} direction="right" active={inView} onOpen={setActivePhoto} />
      </div>

      {activePhoto && (
        <div
          className="nk-pcl-overlay fixed inset-0 z-[95] flex items-center justify-center bg-[#1c1610]/78 p-4 backdrop-blur-xs"
          onClick={() => setActivePhoto(null)}
        >
          <div
            className="nk-pcl-figure relative max-w-[660px] bg-[#fffdf8] p-4 pb-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActivePhoto(null)}
              aria-label="Close photograph"
              className="absolute right-2 top-2 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#222] shadow-lg transition-transform hover:scale-105 sm:-right-3 sm:-top-3"
            >
              <X size={18} />
            </button>
            <img
              src={activePhoto.image}
              alt={activePhoto.caption}
              className="max-h-[75vh] w-full object-contain"
            />
            <p className="nk-font-dm mt-4 text-center text-[16px] font-medium text-[#4a3b33]">
              {activePhoto.caption}
            </p>
          </div>
        </div>
      )}
    </section>
  )
}

const PETALS = [
  { x: '12%', y: '10%', s: '1.1', dx: '-10', dy: '38', r: '320deg', d: '9.5s', dl: '0s', c: '#fbe27a' },
  { x: '28%', y: '4%', s: '0.95', dx: '-14', dy: '42', r: '260deg', d: '11s', dl: '2.2s', c: '#f5b93a' },
  { x: '46%', y: '12%', s: '1.0', dx: '-8', dy: '36', r: '340deg', d: '10.2s', dl: '4.1s', c: '#ffe88e' },
  { x: '63%', y: '2%', s: '1.2', dx: '-16', dy: '44', r: '290deg', d: '12s', dl: '1.2s', c: '#f8cd54' },
  { x: '78%', y: '8%', s: '0.9', dx: '-12', dy: '40', r: '310deg', d: '9.2s', dl: '3.5s', c: '#fbe27a' },
  { x: '88%', y: '16%', s: '1.1', dx: '-18', dy: '34', r: '380deg', d: '10.8s', dl: '0.8s', c: '#f5b93a' },
  { x: '36%', y: '0%', s: '0.85', dx: '-9', dy: '45', r: '240deg', d: '11.4s', dl: '5.1s', c: '#ffe57f' },
  { x: '71%', y: '14%', s: '0.95', dx: '-11', dy: '36', r: '300deg', d: '9.8s', dl: '2.9s', c: '#ffd45e' },
]

export function FooterSection() {
  const footerRef = useRef<HTMLElement | null>(null)
  const bgRef = useRef<HTMLImageElement | null>(null)
  const rafRef = useRef(0)
  const [inView, setInView] = useState(true)

  useEffect(() => {
    const el = footerRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(
      (entries) => setInView(entries.some((e) => e.isIntersecting)),
      { rootMargin: '160px 0px' },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = footerRef.current
    const bg = bgRef.current
    if (!el || !bg) return
    const clientX = e.clientX
    const clientY = e.clientY
    if (rafRef.current) return
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = 0
      const r = el.getBoundingClientRect()
      const px = ((clientX - r.left) / r.width - 0.5) * -10
      const py = ((clientY - r.top) / r.height - 0.5) * -6
      bg.style.transform = `scale(1.03) translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0)`
    })
  }

  const onLeave = () => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current)
      rafRef.current = 0
    }
    if (bgRef.current) {
      bgRef.current.style.transform = 'scale(1.03) translate3d(0px, 0px, 0)'
    }
  }

  return (
    <footer
      ref={footerRef}
      data-inview={inView}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="relative mx-auto w-full max-w-[1440px] overflow-hidden bg-[#fcf5ea]"
    >
      <div className="relative min-h-[560px] w-full sm:min-h-[700px] lg:min-h-[760px]">
        <img
          ref={bgRef}
          src={PORTFOLIO_ASSETS.footerIllustration}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-full w-full origin-bottom object-cover object-bottom transition-transform duration-500 ease-out"
          style={{ transform: 'scale(1.03) translate3d(0px, 0px, 0)' }}
        />

        {PETALS.map((p, idx) => (
          <span
            key={idx}
            aria-hidden="true"
            className="nk-mf-petal"
            style={
              {
                '--x': p.x,
                '--y': p.y,
                '--s': p.s,
                '--dx': p.dx,
                '--dy': p.dy,
                '--r': p.r,
                '--d': p.d,
                '--dl': p.dl,
                '--c': p.c,
              } as React.CSSProperties
            }
          />
        ))}

        <div className="relative z-10 flex min-h-[560px] flex-col justify-between px-5 pb-8 pt-14 sm:min-h-[700px] sm:px-12 sm:pt-20 lg:min-h-[760px] lg:px-14 lg:pt-24">
          <ScrollReveal variant="up" className="max-w-[680px]">
            <h2 className="nk-footer-headline group inline-block text-[28px] font-medium leading-[1.04] tracking-[-0.02em] text-[#4a3b33] sm:text-[42px] lg:text-[48px]">
              <span className="nk-font-grotesk relative inline-block">
                LET&apos;S KEEP IN TOUCH !
                <svg
                  viewBox="0 0 200 12"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="nk-footer-wave pointer-events-none absolute -bottom-2 left-0 h-[10px] w-full overflow-visible"
                >
                  <path
                    d="M2 7 Q14 0 26 7 T50 7 T74 7 T98 7 T122 7 T146 7 T170 7 T198 7"
                    stroke="#ed896d"
                    strokeWidth="3.5"
                    fill="none"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h2>

            <p className="nk-font-dm mt-5 max-w-[460px] text-[15px] leading-[1.55] text-[#4a3b33] sm:text-[16px]">
              Want to talk about a project, swap ideas or simply say hello? My inbox would love to
              hear from you!
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-5">
              <a
                href={`mailto:${EXTERNAL_LINKS.email}`}
                className="nk-font-display inline-flex items-center gap-2 rounded-full bg-[#4a3b33] px-7 py-3 text-[15px] font-semibold text-white shadow-sm transition-transform duration-200 hover:scale-105"
              >
                Say hello →
              </a>
              <a
                href={`mailto:${EXTERNAL_LINKS.email}`}
                className="nk-font-display break-all text-[14px] font-semibold text-[#4a3b33] hover:underline sm:break-normal sm:text-[16px]"
              >
                {EXTERNAL_LINKS.email}
              </a>
            </div>

            <div className="mt-8">
              <h3 className="nk-font-dm text-[12px] font-semibold uppercase tracking-[0.12em] text-[#4a3b33]/80">
                FIND ME AROUND THE INTERNET
              </h3>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {SOCIAL_LINKS.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="nk-font-dm inline-flex items-center gap-1 rounded-full border border-[#4a3b33] bg-white/60 px-5 py-2 text-[14px] font-semibold text-[#4a3b33] backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#4a3b33] hover:text-white"
                  >
                    {s.label}
                    <ArrowUpRight size={14} strokeWidth={2.2} />
                  </a>
                ))}
              </div>
            </div>
          </ScrollReveal>

          <div className="nk-footer-bar mt-20 flex flex-col items-start justify-between gap-4 px-6 py-4 text-[#4a3b33] sm:flex-row sm:items-center sm:px-8">
            <div>
              <div className="nk-font-display text-[22px] font-semibold leading-tight">
                Vishal (Zynito)
              </div>
              <div className="nk-font-dm text-[13.5px] opacity-90">
                A little corner of the internet, built with code, coffee &amp; curiosity.
              </div>
            </div>

            <div className="flex flex-col items-start gap-2 sm:items-end">
              <div className="nk-font-dm text-[13px] opacity-90">
                © 2026 Vishal (Zynito). All rights reserved.
              </div>
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="nk-font-dm inline-flex items-center gap-1 rounded-full border border-[#4a3b33]/65 bg-transparent px-4 py-1 text-[13px] font-medium text-[#4a3b33] transition-colors hover:bg-[#4a3b33] hover:text-white"
              >
                Back to top
                <ArrowUp size={13} strokeWidth={2.2} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
