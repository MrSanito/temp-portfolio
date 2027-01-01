'use client'

import { useEffect, useRef } from 'react'

interface Tendril {
  angle: number
  len: number
  width: number
  phase: number
  speed: number
}

const TENDRILS: Tendril[] = Array.from({ length: 10 }, (_, i) => ({
  angle: (i / 10) * Math.PI * 2,
  len: 10 + (i % 3) * 5,
  width: 5 + (i % 2) * 3,
  phase: i * 1.17,
  speed: 0.002 + (i % 4) * 0.0007,
}))

export function VenomButton({
  href,
  label = 'Start a Project !',
  className = '',
}: {
  href: string
  label?: string
  className?: string
}) {
  const wrapRef = useRef<HTMLDivElement | null>(null)
  const backCanvasRef = useRef<HTMLCanvasElement | null>(null)
  const frontCanvasRef = useRef<HTMLCanvasElement | null>(null)
  const btnRef = useRef<HTMLAnchorElement | null>(null)

  useEffect(() => {
    const wrap = wrapRef.current
    const back = backCanvasRef.current
    const front = frontCanvasRef.current
    const btn = btnRef.current
    if (!wrap || !back || !front || !btn) return

    const bCtx = back.getContext('2d')
    const fCtx = front.getContext('2d')
    if (!bCtx || !fCtx) return

    let width = 360
    let height = 160
    let btnW = 248
    let btnH = 58
    const dpr = Math.min(2, window.devicePixelRatio || 1)

    const resize = () => {
      const rect = wrap.getBoundingClientRect()
      width = Math.max(260, Math.round(rect.width))
      height = Math.max(120, Math.round(rect.height))
      const br = btn.getBoundingClientRect()
      btnW = br.width || 248
      btnH = br.height || 58
      for (const c of [back, front]) {
        c.width = width * dpr
        c.height = height * dpr
        const ctx = c.getContext('2d')
        ctx?.setTransform(dpr, 0, 0, dpr, 0, 0)
      }
      scheduleDraw()
    }

    const pointer = { x: width / 2, y: height / 2, active: false }
    const pull = { x: 0, y: 0, vx: 0, vy: 0 }
    let hover = 0
    let raf = 0
    let visible = false

    const scheduleDraw = () => {
      if (visible && raf === 0) raf = requestAnimationFrame(draw)
    }

    const onMove = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect()
      pointer.x = e.clientX - r.left
      pointer.y = e.clientY - r.top
      pointer.active = true
      scheduleDraw()
    }

    const onLeave = () => {
      pointer.active = false
      scheduleDraw()
    }

    const roundPill = (
      ctx: CanvasRenderingContext2D,
      cx: number,
      cy: number,
      w: number,
      h: number,
    ) => {
      const rad = h / 2
      ctx.beginPath()
      ctx.moveTo(cx - w / 2 + rad, cy - rad)
      ctx.lineTo(cx + w / 2 - rad, cy - rad)
      ctx.arc(cx + w / 2 - rad, cy, rad, -Math.PI / 2, Math.PI / 2)
      ctx.lineTo(cx - w / 2 + rad, cy + rad)
      ctx.arc(cx - w / 2 + rad, cy, rad, Math.PI / 2, (Math.PI * 3) / 2)
      ctx.closePath()
    }

    const draw = (t: number) => {
      raf = 0
      if (!visible) return
      const pw = btnW
      const ph = btnH
      const cx0 = width / 2
      const cy0 = height / 2

      let targetX = 0
      let targetY = 0
      let near = 0
      if (pointer.active) {
        const dx = pointer.x - cx0
        const dy = pointer.y - cy0
        const dist = Math.hypot(dx, dy)
        const maxDist = Math.max(pw * 0.72, 165)
        if (dist < maxDist) {
          near = Math.max(0, 1 - dist / maxDist)
          targetX = dx * 0.14 * (0.4 + near * 0.6)
          targetY = dy * 0.2 * (0.4 + near * 0.6)
        }
      }

      hover += (near - hover) * 0.12
      pull.vx = (pull.vx + (targetX - pull.x) * 0.18) * 0.74
      pull.vy = (pull.vy + (targetY - pull.y) * 0.18) * 0.74
      pull.x += pull.vx
      pull.y += pull.vy

      btn.style.transform = `translate3d(${pull.x.toFixed(2)}px, ${pull.y.toFixed(2)}px, 0) scale(${(
        1 +
        hover * 0.045
      ).toFixed(4)})`

      const cx = cx0 + pull.x
      const cy = cy0 + pull.y

      // Clear canvases
      bCtx.clearRect(0, 0, width, height)
      fCtx.clearRect(0, 0, width, height)

      // Back canvas: soft magnetic shadow + liquid gooey tendrils reaching toward cursor
      bCtx.save()
      bCtx.shadowColor = 'rgba(0, 0, 0, 0.34)'
      bCtx.shadowBlur = 22 + hover * 10
      bCtx.shadowOffsetY = 9
      roundPill(bCtx, cx, cy, pw + hover * 4, ph + hover * 2)
      bCtx.fillStyle = '#09090b'
      bCtx.fill()
      bCtx.restore()

      // Draw organic liquid tendrils stretching toward pointer when hovering
      if (hover > 0.03) {
        const pdx = pointer.x - cx
        const pdy = pointer.y - cy
        const pAngle = Math.atan2(pdy, pdx)

        bCtx.save()
        bCtx.fillStyle = '#08080a'
        bCtx.strokeStyle = '#08080a'
        bCtx.lineCap = 'round'

        for (const tr of TENDRILS) {
          const wobble = Math.sin(t * tr.speed + tr.phase) * 0.35
          const a = tr.angle + wobble
          const alignment = Math.max(0, Math.cos(a - pAngle))
          const reach = (6 + tr.len * (0.35 + alignment * 1.45)) * hover
          const ex = cx + Math.cos(a) * (pw * 0.44)
          const ey = cy + Math.sin(a) * (ph * 0.44)
          const tx = ex + Math.cos(a + wobble * 0.4) * reach
          const ty = ey + Math.sin(a + wobble * 0.4) * reach

          bCtx.lineWidth = Math.max(2, tr.width * (0.5 + alignment * 0.7) * hover)
          bCtx.beginPath()
          bCtx.moveTo(ex, ey)
          bCtx.quadraticCurveTo(
            (ex + tx) / 2 + Math.sin(t * 0.004 + tr.phase) * 4,
            (ey + ty) / 2 + Math.cos(t * 0.004 + tr.phase) * 4,
            tx,
            ty,
          )
          bCtx.stroke()

          // Glossy droplet tip
          bCtx.beginPath()
          bCtx.arc(tx, ty, (2.2 + alignment * 3.1) * hover, 0, Math.PI * 2)
          bCtx.fill()
        }
        bCtx.restore()
      }

      // Glossy dark liquid fill on back canvas
      bCtx.save()
      roundPill(bCtx, cx, cy, pw + hover * 2, ph + hover * 2)
      const grad = bCtx.createRadialGradient(
        cx + (pointer.active ? (pointer.x - cx) * 0.3 : 0),
        cy - ph * 0.38,
        6,
        cx,
        cy,
        pw * 0.72,
      )
      grad.addColorStop(0, '#5a5a60')
      grad.addColorStop(0.42, '#1a1a1e')
      grad.addColorStop(1, '#040406')
      bCtx.fillStyle = grad
      bCtx.fill()
      bCtx.restore()

      // Front canvas: crisp liquid specular rim & sheen over button
      fCtx.save()
      roundPill(fCtx, cx, cy, pw, ph)
      fCtx.clip()

      // Top liquid highlight bar
      const sheenX = pointer.active
        ? cx + (pointer.x - cx) * 0.28
        : cx + Math.sin(t * 0.0014) * (pw * 0.14)
      const topGrad = fCtx.createRadialGradient(sheenX, cy - ph * 0.38, 2, sheenX, cy - ph * 0.1, pw * 0.44)
      topGrad.addColorStop(0, `rgba(255, 255, 255, ${(0.52 + hover * 0.18).toFixed(2)})`)
      topGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.12)')
      topGrad.addColorStop(1, 'rgba(255, 255, 255, 0)')
      fCtx.fillStyle = topGrad
      fCtx.fillRect(cx - pw / 2, cy - ph / 2, pw, ph * 0.56)

      // Bottom subtle rim reflection
      const botGrad = fCtx.createLinearGradient(0, cy + ph * 0.2, 0, cy + ph / 2)
      botGrad.addColorStop(0, 'rgba(255, 255, 255, 0)')
      botGrad.addColorStop(1, 'rgba(255, 255, 255, 0.22)')
      fCtx.fillStyle = botGrad
      fCtx.fillRect(cx - pw / 2, cy + ph * 0.2, pw, ph * 0.3)

      // Crisp inner glass border
      roundPill(fCtx, cx, cy, pw - 2, ph - 2)
      fCtx.strokeStyle = 'rgba(255, 255, 255, 0.36)'
      fCtx.lineWidth = 1.5
      fCtx.stroke()
      fCtx.restore()

      // Only keep looping while hovered or settling (saves continuous dual-canvas redraws when idle)
      const isSettled =
        !pointer.active &&
        hover < 0.005 &&
        Math.abs(pull.x) < 0.05 &&
        Math.abs(pull.y) < 0.05 &&
        Math.abs(pull.vx) < 0.05 &&
        Math.abs(pull.vy) < 0.05
      if (!isSettled) {
        raf = requestAnimationFrame(draw)
      }
    }

    const io = new IntersectionObserver((entries) => {
      visible = entries.some((e) => e.isIntersecting)
      if (visible) scheduleDraw()
    })
    io.observe(wrap)

    const ro = new ResizeObserver(resize)
    ro.observe(wrap)
    ro.observe(btn)

    wrap.addEventListener('pointermove', onMove)
    wrap.addEventListener('pointerleave', onLeave)
    resize()

    return () => {
      if (raf) cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      wrap.removeEventListener('pointermove', onMove)
      wrap.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <div
      ref={wrapRef}
      className={`relative flex h-[156px] w-full max-w-[380px] items-center justify-center touch-pan-y select-none ${className}`}
    >
      <canvas
        ref={backCanvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 h-full w-full"
      />
      <a
        ref={btnRef}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="nk-font-playfair relative z-20 inline-flex h-[54px] items-center justify-center whitespace-nowrap rounded-full px-7 text-[21px] font-bold leading-none tracking-[-0.01em] text-white outline-none focus-visible:ring-4 focus-visible:ring-black/20 sm:h-[58px] sm:px-9 sm:text-[26px]"
        style={{
          background: 'radial-gradient(120% 90% at 50% 0%, #525252 0%, #1c1c1c 45%, #050505 100%)',
          textShadow: '0 1px 0 rgba(0,0,0,0.75), 0 -0.5px 0 rgba(255,255,255,0.25)',
        }}
      >
        {label}
      </a>
      <canvas
        ref={frontCanvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-30 h-full w-full"
      />
    </div>
  )
}
