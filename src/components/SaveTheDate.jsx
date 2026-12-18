import { useEffect, useState } from 'react'
import { WEDDING_DATE } from '../config/wedding'

const C = 2 * Math.PI * 47
const WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

function remaining() {
  const s = Math.max(0, Math.floor((WEDDING_DATE.getTime() - Date.now()) / 1000))
  return { d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60, total: s }
}

function Unit({ value, max, label }) {
  return (
    <div className="u">
      <svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="47" style={{ strokeDasharray: C, strokeDashoffset: C * (1 - value / max) }} /></svg>
      {/* keyed so the tick animation replays whenever the number changes */}
      <b key={value} className="tick">{value}</b>
      <span>{label}</span>
    </div>
  )
}

export default function SaveTheDate() {
  const [t, setT] = useState(remaining)
  useEffect(() => {
    const id = setInterval(() => setT(remaining()), 1000)
    return () => clearInterval(id)
  }, [])

  const first = new Date(2027, 0, 1).getDay()
  const days = Array.from({ length: 31 }, (_, i) => i + 1)

  return (
    <section id="count">
      <svg className="sprig" style={{ right: '-20px', top: '30px', width: '100px', '--r': '14deg', opacity: 0.45 }} aria-hidden="true"><use href="#sprig" /></svg>
      <div className="eyebrow" data-r>Mark your calendar</div>
      <h2 className="title foil" data-r="write" style={{ '--d': '.1s' }}>Save the Date</h2>
      <div className="card cal" data-r="card" style={{ '--d': '.2s' }}>
        <div className="cal-head">January<small>2027</small></div>
        <div className="cal-grid" id="calgrid">
          {WEEK.map((d) => <div key={d} className="wd">{d}</div>)}
          {Array.from({ length: first }, (_, i) => <div key={'b' + i}></div>)}
          {days.map((d) => (
            <div key={d} className={d === 15 ? 'd main' : d === 14 ? 'd ev' : 'd'} style={{ '--i': d }}
              aria-label={d === 15 ? '15, wedding day' : d === 14 ? '14, reception' : undefined}>{d}</div>
          ))}
        </div>
        <div className="cal-legend"><span><i></i>Reception</span><span><i className="h"></i>Wedding</span></div>
      </div>
      <p className="lead" data-r style={{ marginTop: '34px' }}>counting every moment until</p>
      <div className="cd" data-r aria-live="off">
        <Unit value={t.d} max={Math.max(60, Math.ceil(t.total / 86400))} label="Days" />
        <Unit value={t.h} max={24} label="Hours" />
        <Unit value={t.m} max={60} label="Mins" />
        <Unit value={t.s} max={60} label="Secs" />
      </div>
    </section>
  )
}
