import { useState } from 'react'
import { prefersReducedMotion } from '../utils/clipboard'

// A light, slow fall of ivory and blush petals once the invitation is open (pure CSS animation)
export default function Petals() {
  const [petals] = useState(() =>
    prefersReducedMotion() ? [] : Array.from({ length: 14 }, (_, i) => ({
      rose: i % 3 === 0,
      left: Math.random() * 100 + '%',
      size: 0.7 + Math.random() * 0.6,
      dur: 13 + Math.random() * 10 + 's',
      // the first few start right away so the opening feels celebratory
      delay: (i < 6 ? Math.random() * 1.5 : 2 + Math.random() * 14) + 's',
      dx: (Math.random() * 160 - 80).toFixed(0) + 'px',
      rot: (Math.random() * 720 - 360).toFixed(0) + 'deg',
      sway: 2.5 + Math.random() * 2 + 's',
    })),
  )
  return (
    <div className="petals" aria-hidden="true">
      {petals.map((p, i) => (
        <span key={i} className="petal-fall" style={{ left: p.left, '--dur': p.dur, '--delay': p.delay, '--dx': p.dx }}>
          <i className={'petal' + (p.rose ? ' rose' : '')}
            style={{ '--k': p.size, '--rot': p.rot, '--sway': p.sway, '--dur': p.dur, '--delay': p.delay }}></i>
        </span>
      ))}
    </div>
  )
}
