'use client'

import { useEffect, useRef, useState } from 'react'
import { PORTFOLIO_ASSETS } from '../data'

const SECTION_TIPS: { id: string; text: string }[] = [
  { id: 'top', text: "Hi! I'm Chiku 🌻" },
  { id: 'services', text: 'Hover any card to peek ✨' },
  { id: 'about', text: 'He loves building things!' },
  { id: 'work', text: 'Scroll to stack the folders!' },
  { id: 'faq', text: 'Tap a row to read more →' },
  { id: 'books', text: 'Click a book cover! 📚' },
  { id: 'curious', text: 'Hover folders to explore 🧠' },
  { id: 'photos', text: 'Drag or tap a polaroid 📸' },
]

const SPRITE_SIZE = 116
const CELL_PX = 256
const SHEET_SCALE = SPRITE_SIZE / CELL_PX

// 4x4 sprite sheet layout (1024x1024, 256x256 per cell, all facing LEFT):
// ox / oy are pixel offsets (in 256px cell space) measured from each frame's
// coral-orange cheek anchor (flight) or perch baseline (idle) so Chiku's head
// stays locked in place while wings flap and poses transition.
interface SpriteFrame {
  col: number
  row: number
  ox: number
  oy: number
}

const FRAMES = {
  flyOpen: { col: 0, row: 0, ox: -7, oy: 1 },
  flyMid: { col: 1, row: 0, ox: -10, oy: 1 },
  flyDown: { col: 2, row: 0, ox: -6, oy: 6 },
  flyUp: { col: 3, row: 0, ox: 22, oy: -18 },
  glide: { col: 0, row: 1, ox: -9, oy: -12 },
  climb: { col: 1, row: 1, ox: 29, oy: -8 },
  swoop: { col: 2, row: 1, ox: 24, oy: -18 },
  land: { col: 3, row: 1, ox: -7, oy: 13 },
  idle: { col: 0, row: 2, ox: 1, oy: 0 },
  bob: { col: 1, row: 2, ox: 3, oy: -1 },
  blink: { col: 2, row: 2, ox: 2, oy: -1 },
  tilt: { col: 3, row: 2, ox: -2, oy: -1 },
  chirp: { col: 0, row: 3, ox: -2, oy: 0 },
  hop: { col: 1, row: 3, ox: -9, oy: 10 },
  fluff: { col: 2, row: 3, ox: -15, oy: 3 },
  sleep: { col: 3, row: 3, ox: 4, oy: 4 },
} as const satisfies Record<string, SpriteFrame>

// Side-profile flap cycle keeps head angle consistent with gentle peak pauses
const FLAP_SEQUENCE: readonly { frame: SpriteFrame; ms: number }[] = [
  { frame: FRAMES.flyUp, ms: 105 },
  { frame: FRAMES.flyMid, ms: 75 },
  { frame: FRAMES.flyDown, ms: 110 },
  { frame: FRAMES.flyMid, ms: 80 },
]

// Distance bands: tiny nudge stays perched, short hops, medium flutters, far flies
const NOTICE_DIST_PX = 68 // below this, Chiku just glances/bobs in place
const HOP_MAX_DIST_PX = 145 // 68..145px -> cute 1-2 parabolic perch hops (no full flight)
const FLUTTER_MAX_DIST_PX = 240 // 145..240px -> quick low hop-glide flutter
const RETARGET_DIST_PX = 76 // cancel current mid-flight path if cursor moves far away
const RETARGET_COOLDOWN_MS = 220

// Notice delay before reacting (comes to cursor after 0.7s)
const FLY_NOTICE_MIN_MS = 700
const FLY_NOTICE_MAX_MS = 700
const HOP_NOTICE_MIN_MS = 700
const HOP_NOTICE_MAX_MS = 700
const MAX_WAIT_MS = 700

type BehaviorState = 'perch' | 'noticing' | 'hopping' | 'flutter' | 'flying' | 'landing'

type IdleActionKind =
  | 'none'
  | 'headbob'
  | 'blink'
  | 'doubleBlink'
  | 'tilt'
  | 'lookAround'
  | 'chirp'
  | 'fluff'
  | 'miniHop'

interface Point {
  x: number
  y: number
}

interface FlightPath {
  start: Point
  ctrl: Point
  end: Point
  startAt: number
  durationMs: number
  dist: number
  kind: 'fly' | 'flutter'
}

interface HopPath {
  start: Point
  end: Point
  startAt: number
  hops: number
  perHopMs: number
  pauseMs: number
  hopHeight: number
}

interface IdleAction {
  kind: IdleActionKind
  startAt: number
  endAt: number
  reps: number
  flipped: boolean
}

function applyLayerFrame(el: HTMLDivElement, frame: SpriteFrame): void {
  el.style.backgroundPosition = `${-frame.col * SPRITE_SIZE}px ${-frame.row * SPRITE_SIZE}px`
  el.style.transform = `translate3d(${(frame.ox * SHEET_SCALE).toFixed(2)}px, ${(
    frame.oy * SHEET_SCALE
  ).toFixed(2)}px, 0)`
}

function easeInOutSine(t: number): number {
  return -(Math.cos(Math.PI * t) - 1) / 2
}

function evalQuadBezier(p0: Point, p1: Point, p2: Point, u: number): Point {
  const inv = 1 - u
  return {
    x: inv * inv * p0.x + 2 * inv * u * p1.x + u * u * p2.x,
    y: inv * inv * p0.y + 2 * inv * u * p1.y + u * u * p2.y,
  }
}

function randRange(min: number, max: number): number {
  return min + Math.random() * (max - min)
}

function pickNextIdleAction(prev: IdleActionKind): IdleActionKind {
  // Weighted playful cockatiel habits (biased toward head bobs, blinks, tilts)
  const all: readonly { kind: IdleActionKind; weight: number }[] = [
    { kind: 'headbob', weight: 26 },
    { kind: 'blink', weight: 22 },
    { kind: 'tilt', weight: 18 },
    { kind: 'lookAround', weight: 12 },
    { kind: 'doubleBlink', weight: 8 },
    { kind: 'chirp', weight: 6 },
    { kind: 'fluff', weight: 5 },
    { kind: 'miniHop', weight: 3 },
  ]
  const pool = all.filter((item) => item.kind !== prev)

  const total = pool.reduce((sum, item) => sum + item.weight, 0)
  let r = Math.random() * total
  for (const item of pool) {
    r -= item.weight
    if (r <= 0) return item.kind
  }
  return 'blink'
}

const baseLayerStyle: React.CSSProperties = {
  position: 'absolute',
  inset: 0,
  width: SPRITE_SIZE,
  height: SPRITE_SIZE,
  backgroundImage: `url(${PORTFOLIO_ASSETS.chikuBirdSprite})`,
  backgroundSize: `${SPRITE_SIZE * 4}px ${SPRITE_SIZE * 4}px`,
  backgroundRepeat: 'no-repeat',
  willChange: 'opacity, transform',
  backfaceVisibility: 'hidden',
}

export function ChikuBird() {
  const wrapRef = useRef<HTMLDivElement | null>(null)
  const rigRef = useRef<HTMLDivElement | null>(null)
  const layerARef = useRef<HTMLDivElement | null>(null)
  const layerBRef = useRef<HTMLDivElement | null>(null)
  const chirpUntilRef = useRef<number>(0)
  const hopUntilRef = useRef<number>(0)
  const [bubble, setBubble] = useState<string>("Hi! I'm Chiku 🌻")
  const [showBubble, setShowBubble] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const coarse = window.matchMedia?.('(pointer: coarse)').matches
    if (coarse) return

    const startX = Math.max(24, window.innerWidth - 220)
    const startY = Math.min(480, Math.max(120, window.innerHeight * 0.52))

    const pos: Point = { x: startX, y: startY }
    const vel: Point = { x: 0, y: 0 }
    const latestCursorGoal: Point = { x: startX, y: startY }
    let hasCursorMoved = false
    let cursorSide: 1 | -1 = 1

    // Oneko-style delayed reaction & distance-aware locomotion
    let state: BehaviorState = 'perch'
    let pendingGoal: Point | null = null
    let firstNoticeAt = 0
    let noticeTiltAt = 0
    let launchAt = 0
    let landingUntil = 0
    let lastRetargetAt = 0
    let arrivedAt = performance.now()
    let flight: FlightPath | null = null
    let hopPath: HopPath | null = null

    // Randomized perched idle personality scheduler
    let idleAction: IdleAction = { kind: 'none', startAt: 0, endAt: 0, reps: 0, flipped: false }
    let nextIdleActionAt = performance.now() + randRange(900, 1700)
    let lastIdleKind: IdleActionKind = 'none'

    // Smooth visual orientation & tilt
    let targetFacing: 1 | -1 = 1 // native sprites face LEFT (1 = left, -1 = mirrored right)
    let displayFacing = 1
    let displayBank = 0
    let lastFlipAt = 0

    // Wing flap loop
    let flapIdx = 0
    let flapNextAt = 0
    let lastNow = performance.now()

    // Dual-buffer smoothstep cross-fade state (0 = A active, 1 = B active)
    let activeLayer: 0 | 1 = 0
    let currentFrame: SpriteFrame = FRAMES.idle
    let fadeStart = 0
    let fadeDuration = 90
    let fadeFromOpacity = 0
    let fading = false
    const layerOpacity: [number, number] = [1, 0]

    if (layerARef.current && layerBRef.current) {
      applyLayerFrame(layerARef.current, FRAMES.idle)
      layerARef.current.style.opacity = '1'
      layerBRef.current.style.opacity = '0'
    }

    const switchFrame = (next: SpriteFrame, now: number, crossFadeMs: number) => {
      if (next.col === currentFrame.col && next.row === currentFrame.row) return
      const incomingIdx: 0 | 1 = activeLayer === 0 ? 1 : 0
      const incoming = incomingIdx === 0 ? layerARef.current : layerBRef.current
      const outgoing = activeLayer === 0 ? layerARef.current : layerBRef.current
      if (!incoming || !outgoing) return

      currentFrame = next
      activeLayer = incomingIdx
      applyLayerFrame(incoming, next)

      if (crossFadeMs <= 0) {
        layerOpacity[incomingIdx] = 1
        layerOpacity[incomingIdx === 0 ? 1 : 0] = 0
        incoming.style.opacity = '1'
        outgoing.style.opacity = '0'
        fading = false
        return
      }

      fadeStart = now
      fadeDuration = crossFadeMs
      fadeFromOpacity = layerOpacity[incomingIdx]
      fading = true
    }

    const clearIdleAction = (now: number, cooldownMin = 1100, cooldownMax = 2400) => {
      idleAction = { kind: 'none', startAt: 0, endAt: 0, reps: 0, flipped: false }
      nextIdleActionAt = now + randRange(cooldownMin, cooldownMax)
    }

    const computeGoalFromCursor = (clientX: number, clientY: number): Point => {
      const w = window.innerWidth
      const h = window.innerHeight
      // Wide hysteresis band (62% <-> 80%) avoids violent flips near the right edge
      if (cursorSide === 1 && clientX > w * 0.8) cursorSide = -1
      else if (cursorSide === -1 && clientX < w * 0.62) cursorSide = 1

      const rawX = clientX + (cursorSide === -1 ? -128 : 34)
      const rawY = clientY - 56
      return {
        x: Math.max(16, Math.min(w - SPRITE_SIZE - 16, rawX)),
        y: Math.max(12, Math.min(h - SPRITE_SIZE - 12, rawY)),
      }
    }

    const startHop = (to: Point, now: number) => {
      const start: Point = { x: pos.x, y: pos.y }
      const dist = Math.hypot(to.x - start.x, to.y - start.y)
      const hops = dist > 105 ? 2 : 1
      hopPath = {
        start,
        end: { x: to.x, y: to.y },
        startAt: now,
        hops,
        perHopMs: 280,
        pauseMs: 85,
        hopHeight: Math.max(18, Math.min(34, dist * 0.24)),
      }
      flight = null
      pendingGoal = null
      state = 'hopping'
      lastRetargetAt = now
      clearIdleAction(now)

      const dx = to.x - start.x
      if (Math.abs(dx) > 6) {
        targetFacing = dx >= 0 ? -1 : 1
        lastFlipAt = now
      }
      switchFrame(FRAMES.hop, now, 65)
    }

    const startFlight = (to: Point, now: number, keepMomentum: boolean, forceFly = false) => {
      const start: Point = { x: pos.x, y: pos.y }
      const end: Point = { x: to.x, y: to.y }
      const dist = Math.hypot(end.x - start.x, end.y - start.y)
      if (dist < 16) {
        flight = null
        hopPath = null
        state = 'perch'
        arrivedAt = now
        clearIdleAction(now, 800, 1500)
        return
      }

      // Short moves stay cute & grounded (hops or low flutter) unless already mid-air
      if (!forceFly && !keepMomentum) {
        if (dist <= HOP_MAX_DIST_PX) {
          startHop(end, now)
          return
        }
      }

      const kind: 'fly' | 'flutter' =
        !forceFly && !keepMomentum && dist <= FLUTTER_MAX_DIST_PX ? 'flutter' : 'fly'

      const arcLift =
        kind === 'flutter'
          ? Math.max(16, Math.min(36, dist * 0.14))
          : Math.max(20, Math.min(68, dist * 0.16))

      // Gentle upward arc from perch; C1-continuous velocity tangent when redirecting mid-flight
      const rawCtrl: Point = keepMomentum
        ? {
            x: start.x + vel.x * 0.24,
            y: start.y + vel.y * 0.24 - arcLift * 0.35,
          }
        : {
            x: (start.x + end.x) / 2,
            y: Math.min(start.y, end.y) - arcLift,
          }
      const ctrl: Point = {
        x: Math.max(-40, Math.min(window.innerWidth - SPRITE_SIZE + 40, rawCtrl.x)),
        y: Math.max(-40, Math.min(window.innerHeight - SPRITE_SIZE + 40, rawCtrl.y)),
      }

      const durationMs =
        kind === 'flutter'
          ? Math.max(460, Math.min(720, dist / 0.32))
          : Math.max(600, Math.min(1950, dist / 0.28))

      flight = { start, ctrl, end, startAt: now, durationMs, dist, kind }
      hopPath = null
      state = kind === 'flutter' ? 'flutter' : 'flying'
      pendingGoal = null
      lastRetargetAt = now
      clearIdleAction(now)

      const dx = end.x - start.x
      if (Math.abs(dx) > 10) {
        targetFacing = dx >= 0 ? -1 : 1
        lastFlipAt = now
      }

      if (kind === 'flutter') {
        switchFrame(FRAMES.hop, now, 65)
      } else {
        flapIdx = 0
        flapNextAt = now + FLAP_SEQUENCE[0].ms
        // Joyful 3/4 open-wing takeoff on longer flights, smooth side flap otherwise
        if (dist > 320) {
          switchFrame(FRAMES.flyOpen, now, 75)
        } else {
          switchFrame(FLAP_SEQUENCE[0].frame, now, 70)
        }
      }
    }

    const scheduleNotice = (goal: Point, now: number) => {
      pendingGoal = goal
      const dist = Math.hypot(goal.x - pos.x, goal.y - pos.y)
      const delay =
        dist <= HOP_MAX_DIST_PX
          ? randRange(HOP_NOTICE_MIN_MS, HOP_NOTICE_MAX_MS)
          : randRange(FLY_NOTICE_MIN_MS, FLY_NOTICE_MAX_MS)

      if (state !== 'noticing') {
        firstNoticeAt = now
        state = 'noticing'
        clearIdleAction(now)
      }
      const cappedLaunch = Math.min(now + delay, firstNoticeAt + MAX_WAIT_MS)
      launchAt = cappedLaunch
      noticeTiltAt = Math.min(launchAt, firstNoticeAt + Math.round(MAX_WAIT_MS * 0.38))
    }

    const triggerIdleAction = (now: number) => {
      const kind = pickNextIdleAction(lastIdleKind)
      lastIdleKind = kind
      let duration = 1200
      let reps = 1
      switch (kind) {
        case 'headbob':
          reps = Math.random() < 0.45 ? 3 : 2
          duration = reps * 460
          break
        case 'blink':
          duration = 230
          break
        case 'doubleBlink':
          duration = 640
          break
        case 'tilt':
          duration = randRange(1150, 1750)
          break
        case 'lookAround':
          duration = randRange(1200, 1850)
          break
        case 'chirp':
          reps = Math.random() < 0.4 ? 2 : 1
          duration = reps * 480
          break
        case 'fluff':
          duration = 1400
          break
        case 'miniHop':
          duration = 380
          break
        default:
          duration = 800
      }
      idleAction = { kind, startAt: now, endAt: now + duration, reps, flipped: false }
    }

    let bubbleTimer = 0
    const triggerBubble = (text: string, durationMs: number) => {
      setBubble(text)
      setShowBubble(true)
      chirpUntilRef.current = Math.max(chirpUntilRef.current, performance.now() + 950)
      if (bubbleTimer) window.clearTimeout(bubbleTimer)
      bubbleTimer = window.setTimeout(() => setShowBubble(false), durationMs)
    }

    const introTimer = window.setTimeout(() => {
      setVisible(true)
      triggerBubble("Hi! I'm Chiku 🌻", 4200)
    }, 650)

    const onMove = (e: PointerEvent) => {
      setVisible(true)
      const now = performance.now()
      const goal = computeGoalFromCursor(e.clientX, e.clientY)
      latestCursorGoal.x = goal.x
      latestCursorGoal.y = goal.y
      hasCursorMoved = true

      if ((state === 'flying' || state === 'flutter') && flight) {
        const movedFromDest = Math.hypot(goal.x - flight.end.x, goal.y - flight.end.y)
        if (movedFromDest > RETARGET_DIST_PX && now - lastRetargetAt > RETARGET_COOLDOWN_MS) {
          startFlight(goal, now, true, true)
        }
        return
      }

      if (state === 'hopping' && hopPath) {
        const movedFromDest = Math.hypot(goal.x - hopPath.end.x, goal.y - hopPath.end.y)
        if (movedFromDest > FLUTTER_MAX_DIST_PX && now - lastRetargetAt > RETARGET_COOLDOWN_MS) {
          // Cursor jumped far away mid-hop — immediately launch into flight!
          startFlight(goal, now, true, true)
        }
        return
      }

      if (state === 'landing') {
        const distFromCurrent = Math.hypot(goal.x - pos.x, goal.y - pos.y)
        if (distFromCurrent > NOTICE_DIST_PX) {
          scheduleNotice(goal, now)
        }
        return
      }

      const distFromCurrent = Math.hypot(goal.x - pos.x, goal.y - pos.y)
      if (distFromCurrent > NOTICE_DIST_PX) {
        if (!pendingGoal || Math.hypot(goal.x - pendingGoal.x, goal.y - pendingGoal.y) > 24) {
          scheduleNotice(goal, now)
        }
      } else {
        if (state === 'noticing') {
          pendingGoal = null
          state = 'perch'
          clearIdleAction(now, 700, 1400)
        }
        // Subtle head glance when cursor nudges nearby without leaving her perch
        const dx = e.clientX - (pos.x + SPRITE_SIZE / 2)
        if (state === 'perch' && Math.abs(dx) > 18 && now - lastFlipAt > 420) {
          const lookFacing: 1 | -1 = dx >= 0 ? -1 : 1
          if (lookFacing !== targetFacing) {
            targetFacing = lookFacing
            lastFlipAt = now
          }
        }
      }
    }

    const onPointerDown = () => {
      const now = performance.now()
      hopUntilRef.current = now + 300
      chirpUntilRef.current = now + 720
    }

    let lastSection = 'top'
    let scrollRaf = 0
    const checkSection = () => {
      scrollRaf = 0
      const mid = window.innerHeight * 0.45
      for (let i = SECTION_TIPS.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTION_TIPS[i].id)
        if (!el) continue
        const r = el.getBoundingClientRect()
        if (r.top <= mid) {
          if (SECTION_TIPS[i].id !== lastSection) {
            lastSection = SECTION_TIPS[i].id
            triggerBubble(SECTION_TIPS[i].text, 3000)
          }
          break
        }
      }
    }
    const onScroll = () => {
      if (!scrollRaf) scrollRaf = window.requestAnimationFrame(checkSection)
    }

    let raf = 0
    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) / 1000))
      lastNow = now

      let bobY = 0
      let targetBank = 0

      if (state === 'noticing') {
        vel.x *= Math.exp(-8 * dt)
        vel.y *= Math.exp(-8 * dt)
        if (now >= launchAt && pendingGoal) {
          const dest = hasCursorMoved ? latestCursorGoal : pendingGoal
          startFlight(dest, now, false)
        } else if (pendingGoal && now >= noticeTiltAt) {
          const dx = pendingGoal.x - pos.x
          if (Math.abs(dx) > 12 && now - lastFlipAt > 240) {
            targetFacing = dx >= 0 ? -1 : 1
            lastFlipAt = now
          }
          // Cute eager mini head-bob before short hops; curious tilt before longer flights
          const pendingDist = Math.hypot(pendingGoal.x - pos.x, pendingGoal.y - pos.y)
          if (pendingDist <= HOP_MAX_DIST_PX) {
            const phase = Math.floor((now - noticeTiltAt) / 260) % 2
            switchFrame(phase === 0 ? FRAMES.bob : FRAMES.idle, now, 85)
            bobY = phase === 0 ? 1.8 : -1.2
            targetBank = phase === 0 ? -3 : 2
          } else {
            switchFrame(FRAMES.tilt, now, 130)
            bobY = Math.sin(now * 0.0042) * 1.4
          }
        } else {
          switchFrame(FRAMES.idle, now, 140)
          bobY = Math.sin(now * 0.0034) * 1.2
        }
      } else if (state === 'hopping' && hopPath) {
        const elapsed = now - hopPath.startAt
        const cycleMs = hopPath.perHopMs + hopPath.pauseMs
        const totalMs = hopPath.hops * hopPath.perHopMs + (hopPath.hops - 1) * hopPath.pauseMs

        if (elapsed >= totalMs) {
          pos.x = hopPath.end.x
          pos.y = hopPath.end.y
          vel.x = 0
          vel.y = 0
          hopPath = null
          state = 'perch'
          arrivedAt = now
          clearIdleAction(now, 800, 1600)
          // Check if cursor moved far away during the hop
          if (
            hasCursorMoved &&
            Math.hypot(latestCursorGoal.x - pos.x, latestCursorGoal.y - pos.y) > NOTICE_DIST_PX
          ) {
            scheduleNotice({ ...latestCursorGoal }, now)
          }
        } else {
          const hopIdx = Math.min(hopPath.hops - 1, Math.floor(elapsed / cycleMs))
          const inCycle = elapsed - hopIdx * cycleMs
          const segStartX =
            hopPath.start.x + ((hopPath.end.x - hopPath.start.x) * hopIdx) / hopPath.hops
          const segEndX =
            hopPath.start.x + ((hopPath.end.x - hopPath.start.x) * (hopIdx + 1)) / hopPath.hops
          const segStartY =
            hopPath.start.y + ((hopPath.end.y - hopPath.start.y) * hopIdx) / hopPath.hops
          const segEndY =
            hopPath.start.y + ((hopPath.end.y - hopPath.start.y) * (hopIdx + 1)) / hopPath.hops

          if (inCycle <= hopPath.perHopMs) {
            const t = inCycle / hopPath.perHopMs
            const eased = easeInOutSine(t)
            const nextX = segStartX + (segEndX - segStartX) * eased
            const nextY = segStartY + (segEndY - segStartY) * eased
            vel.x = (nextX - pos.x) / dt
            vel.y = (nextY - pos.y) / dt
            pos.x = nextX
            pos.y = nextY
            bobY = -Math.sin(t * Math.PI) * hopPath.hopHeight
            targetBank = -Math.sin(t * Math.PI) * 5
            switchFrame(FRAMES.hop, now, 60)
          } else {
            // Tiny springy settle between double hops
            pos.x = segEndX
            pos.y = segEndY
            vel.x = 0
            vel.y = 0
            bobY = 1.6
            switchFrame(FRAMES.bob, now, 65)
          }
        }
      } else if ((state === 'flying' || state === 'flutter') && flight) {
        if (
          hasCursorMoved &&
          now - lastRetargetAt > RETARGET_COOLDOWN_MS &&
          Math.hypot(latestCursorGoal.x - flight.end.x, latestCursorGoal.y - flight.end.y) >
            RETARGET_DIST_PX
        ) {
          startFlight(latestCursorGoal, now, true, true)
        }
        const rawT = Math.min(1, (now - flight.startAt) / flight.durationMs)
        const u = easeInOutSine(rawT)
        const nextPt = evalQuadBezier(flight.start, flight.ctrl, flight.end, u)

        vel.x = (nextPt.x - pos.x) / dt
        vel.y = (nextPt.y - pos.y) / dt
        pos.x = nextPt.x
        pos.y = nextPt.y

        if (Math.abs(vel.x) > 45 && now - lastFlipAt > 260) {
          const nextFacing: 1 | -1 = vel.x >= 0 ? -1 : 1
          if (nextFacing !== targetFacing) {
            targetFacing = nextFacing
            lastFlipAt = now
          }
        }

        if (flight.kind === 'flutter') {
          // Low playful short flutter: hop off -> smooth glide/swoop -> land
          if (rawT < 0.28) {
            switchFrame(FRAMES.hop, now, 65)
            targetBank = -4
          } else if (rawT < 0.82) {
            const glideFrame =
              vel.y < -30 ? FRAMES.climb : vel.y > 30 ? FRAMES.swoop : FRAMES.glide
            switchFrame(glideFrame, now, 90)
            targetBank = -Math.max(-10, Math.min(10, vel.y * 0.02))
          } else {
            switchFrame(FRAMES.land, now, 85)
            targetBank = 0
          }
          bobY = Math.sin(rawT * Math.PI) * -4
        } else if (rawT < 0.72) {
          if (now >= flapNextAt) {
            flapIdx = (flapIdx + 1) % FLAP_SEQUENCE.length
            const step = FLAP_SEQUENCE[flapIdx]
            flapNextAt = now + step.ms
            switchFrame(step.frame, now, 65)
          }
          bobY = Math.sin(now * 0.009) * 3.2
          targetBank = -Math.max(-14, Math.min(14, vel.y * 0.028))
        } else if (rawT < 0.9) {
          const glideFrame =
            vel.y < -30 ? FRAMES.climb : vel.y > 30 ? FRAMES.swoop : FRAMES.glide
          switchFrame(glideFrame, now, 100)
          bobY = Math.sin(now * 0.006) * 2
          targetBank = -Math.max(-10, Math.min(10, vel.y * 0.022))
        } else {
          switchFrame(FRAMES.land, now, 90)
          targetBank = 0
        }

        if (rawT >= 1) {
          pos.x = flight.end.x
          pos.y = flight.end.y
          vel.x = 0
          vel.y = 0
          flight = null
          state = 'landing'
          landingUntil = now + 260
          arrivedAt = now
        }
      } else if (state === 'landing') {
        switchFrame(FRAMES.land, now, 95)
        const progress = 1 - Math.max(0, landingUntil - now) / 260
        bobY = -Math.sin(progress * Math.PI) * 3.5
        if (now >= landingUntil) {
          state = 'perch'
          arrivedAt = now
          clearIdleAction(now, 900, 1800)
        }
      } else {
        // Rich perched idle personality (head bobs, double blinks, look-arounds, fluff shakes, sleep)
        vel.x = 0
        vel.y = 0
        const idleMs = now - arrivedAt

        if (now < hopUntilRef.current) {
          clearIdleAction(now, 1000, 2000)
          switchFrame(FRAMES.hop, now, 75)
          const hopProgress = 1 - (hopUntilRef.current - now) / 300
          bobY = -Math.sin(hopProgress * Math.PI) * 14
        } else if (now < chirpUntilRef.current) {
          clearIdleAction(now, 1100, 2100)
          switchFrame(FRAMES.chirp, now, 95)
          const chirpPulse = Math.sin(now * 0.015)
          bobY = chirpPulse * 1.8
          targetBank = chirpPulse * 2.5
        } else if (idleMs > 23000) {
          clearIdleAction(now)
          switchFrame(FRAMES.sleep, now, 200)
          bobY = Math.sin(now * 0.002) * 0.9
        } else if (idleMs > 13000) {
          clearIdleAction(now)
          switchFrame(FRAMES.fluff, now, 180)
          // Occasional sleepy blink while puffed up cozy
          bobY = Math.sin(now * 0.0026) * 1.1
          targetBank = Math.sin(now * 0.0018) * 1.2
        } else {
          // Run randomized idle actions with cozy pauses on neutral perch
          if (idleAction.kind === 'none' && now >= nextIdleActionAt) {
            triggerIdleAction(now)
          }

          if (idleAction.kind !== 'none' && now >= idleAction.endAt) {
            if (idleAction.kind === 'lookAround' && idleAction.flipped) {
              // Gently look back after glancing aside
              targetFacing = targetFacing === 1 ? -1 : 1
              lastFlipAt = now
            }
            clearIdleAction(now, 1100, 2700)
          }

          const actElapsed = now - idleAction.startAt
          const actDuration = Math.max(1, idleAction.endAt - idleAction.startAt)

          switch (idleAction.kind) {
            case 'headbob': {
              // Classic cockatiel rhythmic head-bob up and down!
              const repMs = actDuration / Math.max(1, idleAction.reps)
              const t = (actElapsed % repMs) / repMs
              const down = t < 0.5
              switchFrame(down ? FRAMES.bob : FRAMES.idle, now, 80)
              bobY = Math.sin(t * Math.PI * 2) * 3.4
              targetBank = Math.sin(t * Math.PI * 2) * -4.2
              break
            }
            case 'blink': {
              switchFrame(FRAMES.blink, now, 55)
              bobY = Math.sin(now * 0.0034) * 1
              break
            }
            case 'doubleBlink': {
              const isClosed = actElapsed < 170 || (actElapsed > 370 && actElapsed < 540)
              switchFrame(isClosed ? FRAMES.blink : FRAMES.idle, now, 50)
              bobY = Math.sin(now * 0.0034) * 1
              break
            }
            case 'tilt': {
              switchFrame(FRAMES.tilt, now, 120)
              bobY = Math.sin(now * 0.0032) * 1.1
              targetBank = Math.sin((actElapsed / actDuration) * Math.PI) * 3.2
              break
            }
            case 'lookAround': {
              if (!idleAction.flipped && actElapsed > 120) {
                targetFacing = targetFacing === 1 ? -1 : 1
                idleAction.flipped = true
                lastFlipAt = now
              }
              switchFrame(FRAMES.tilt, now, 120)
              bobY = Math.sin(now * 0.003) * 1
              break
            }
            case 'chirp': {
              const repMs = actDuration / Math.max(1, idleAction.reps)
              const t = (actElapsed % repMs) / repMs
              switchFrame(t < 0.65 ? FRAMES.chirp : FRAMES.idle, now, 85)
              bobY = -Math.sin(t * Math.PI) * 3.2
              targetBank = Math.sin(t * Math.PI) * 3.5
              break
            }
            case 'fluff': {
              switchFrame(FRAMES.fluff, now, 140)
              // Cute brief feather-fluff wiggle during the middle of the action
              const wiggleWindow = actElapsed > 320 && actElapsed < 920
              targetBank = wiggleWindow ? Math.sin(actElapsed * 0.036) * 4.5 : 0
              bobY = wiggleWindow ? Math.abs(Math.sin(actElapsed * 0.02)) * -1.4 : 0
              break
            }
            case 'miniHop': {
              const t = Math.min(1, actElapsed / actDuration)
              switchFrame(FRAMES.hop, now, 65)
              bobY = -Math.sin(t * Math.PI) * 11
              targetBank = -Math.sin(t * Math.PI) * 3.5
              break
            }
            default: {
              switchFrame(FRAMES.idle, now, 140)
              bobY = Math.sin(now * 0.0032) * 1.3
              break
            }
          }
        }
      }

      // Click hop overlay while noticing/landing too (without interrupting flight/hop)
      if (
        (state === 'noticing' || state === 'landing') &&
        now < hopUntilRef.current
      ) {
        switchFrame(FRAMES.hop, now, 75)
        const hopProgress = 1 - (hopUntilRef.current - now) / 300
        bobY = -Math.sin(hopProgress * Math.PI) * 12
      }

      // Advance dual-layer smoothstep opacity cross-fade
      if (fading && layerARef.current && layerBRef.current) {
        const t = Math.min(1, (now - fadeStart) / fadeDuration)
        const eased = t * t * (3 - 2 * t)
        const incomingIdx = activeLayer
        const outgoingIdx: 0 | 1 = incomingIdx === 0 ? 1 : 0
        const inOp = fadeFromOpacity + (1 - fadeFromOpacity) * eased
        const outOp = 1 - inOp
        layerOpacity[incomingIdx] = inOp
        layerOpacity[outgoingIdx] = outOp
        const incoming = incomingIdx === 0 ? layerARef.current : layerBRef.current
        const outgoing = outgoingIdx === 0 ? layerARef.current : layerBRef.current
        incoming.style.opacity = inOp.toFixed(3)
        outgoing.style.opacity = outOp.toFixed(3)
        if (t >= 1) fading = false
      }

      displayFacing += (targetFacing - displayFacing) * (1 - Math.exp(-13 * dt))
      displayBank += (targetBank - displayBank) * (1 - Math.exp(-9 * dt))

      if (wrapRef.current) {
        wrapRef.current.style.transform = `translate3d(${pos.x.toFixed(2)}px, ${(
          pos.y + bobY
        ).toFixed(2)}px, 0)`
      }
      if (rigRef.current) {
        rigRef.current.style.transform = `scaleX(${displayFacing.toFixed(3)}) rotate(${displayBank.toFixed(
          2,
        )}deg)`
      }

      raf = requestAnimationFrame(tick)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onPointerDown, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    raf = requestAnimationFrame(tick)

    return () => {
      window.clearTimeout(introTimer)
      if (bubbleTimer) window.clearTimeout(bubbleTimer)
      if (scrollRaf) window.cancelAnimationFrame(scrollRaf)
      if (raf) cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className={`pointer-events-none fixed left-0 top-0 z-[75] hidden select-none transition-opacity duration-500 md:block ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
      style={{ willChange: 'transform', width: SPRITE_SIZE }}
    >
      {showBubble && bubble && (
        <div
          key={bubble}
          className="nk-chiku-bubble absolute bottom-[calc(100%+2px)] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-2xl border-2 border-[#4a3b33] bg-white px-3 py-1.5 text-[12px] font-semibold text-[#3b2a25] shadow-md"
        >
          {bubble}
          <span className="absolute -bottom-[6px] left-1/2 h-2.5 w-2.5 -translate-x-1/2 rotate-45 border-b-2 border-r-2 border-[#4a3b33] bg-white" />
        </div>
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1 left-1/2 h-2.5 w-14 -translate-x-1/2 rounded-full bg-[#4a3b33]/15"
      />
      <div
        ref={rigRef}
        className="relative"
        style={{
          width: SPRITE_SIZE,
          height: SPRITE_SIZE,
          transformOrigin: '50% 52%',
          willChange: 'transform',
        }}
      >
        <div ref={layerARef} style={baseLayerStyle} />
        <div ref={layerBRef} style={baseLayerStyle} />
      </div>
    </div>
  )
}
