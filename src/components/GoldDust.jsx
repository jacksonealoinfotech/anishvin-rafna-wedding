import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '../utils/clipboard'

// Slow-rising gold dust behind everything (pre-rendered sprite, no per-frame blur)
export default function GoldDust() {
  const ref = useRef(null)
  useEffect(() => {
    if (prefersReducedMotion()) return
    const c = ref.current, x = c.getContext('2d'), dpr = Math.min(2, devicePixelRatio || 1)
    let W, H, raf
    const size = () => {
      W = innerWidth; H = innerHeight
      c.width = W * dpr; c.height = H * dpr
      c.style.width = W + 'px'; c.style.height = H + 'px'
      x.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    size()
    addEventListener('resize', size)
    const spr = document.createElement('canvas')
    spr.width = spr.height = 24
    const sx = spr.getContext('2d'), gr = sx.createRadialGradient(12, 12, 0, 12, 12, 12)
    gr.addColorStop(0, 'rgba(255,246,214,1)'); gr.addColorStop(0.25, 'rgba(214,180,110,.9)'); gr.addColorStop(1, 'rgba(214,180,110,0)')
    sx.fillStyle = gr; sx.fillRect(0, 0, 24, 24)
    const P = Array.from({ length: 30 }, () => ({
      x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.6 + 0.4,
      s: Math.random() * 0.25 + 0.06, dx: (Math.random() - 0.5) * 0.15, p: Math.random() * 6.28,
      w: Math.random() * 6.28, a: 6 + Math.random() * 14,
    }))
    // time-based so the drift is equally smooth at 60, 90 or 120 Hz, and does not jump after a pause
    let last = performance.now()
    const frame = (now = last) => {
      const k = Math.min(3, (now - last) / 16.67)
      last = now
      x.clearRect(0, 0, W, H)
      for (const p of P) {
        p.y -= p.s * k; p.x += p.dx * k; p.p += 0.025 * k; p.w += 0.008 * k
        if (p.y < -5) { p.y = H + 5; p.x = Math.random() * W }
        if (p.x < -20) p.x = W + 20; else if (p.x > W + 20) p.x = -20
        x.globalAlpha = 0.3 + 0.4 * Math.sin(p.p) ** 2
        const d = p.r * 7, px = p.x + Math.sin(p.w) * p.a
        x.drawImage(spr, px - d / 2, p.y - d / 2, d, d)
      }
      x.globalAlpha = 1
      raf = requestAnimationFrame(frame)
    }
    frame()
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', size) }
  }, [])
  return <canvas id="dust" ref={ref} aria-hidden="true"></canvas>
}
