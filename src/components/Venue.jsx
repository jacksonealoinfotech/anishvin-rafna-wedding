import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { VENUES } from '../config/wedding'
import { copyText } from '../utils/clipboard'

export default function Venue({ toast }) {
  const [cur, setCur] = useState(0)
  const [shown, setShown] = useState(0)
  const [visible, setVisible] = useState(true)
  const tabs = useRef([])
  const pill = useRef(null)

  // slide the gold pill under the active tab
  const placePill = () => {
    const t = tabs.current[cur]
    if (!t || !pill.current) return
    pill.current.style.left = t.offsetLeft + 'px'
    pill.current.style.width = t.offsetWidth + 'px'
  }
  useLayoutEffect(placePill)
  useEffect(() => {
    addEventListener('resize', placePill)
    document.fonts?.ready.then(placePill)
    return () => removeEventListener('resize', placePill)
  })

  // cross-fade the details when the tab changes
  const fadeTimer = useRef(null)
  const choose = (i) => {
    if (i === cur) return
    setCur(i)
    setVisible(false)
    clearTimeout(fadeTimer.current)
    fadeTimer.current = setTimeout(() => { setShown(i); setVisible(true) }, 300)
  }
  useEffect(() => () => clearTimeout(fadeTimer.current), [])

  // Google's embedded map sizes itself once when it loads, so reload it when the box changes size
  // (phone rotation, resizing the window) or it ends up drawn in a corner of the box.
  const frame = useRef(null)
  const [frameW, setFrameW] = useState(0)
  useEffect(() => {
    const el = frame.current
    if (!el || !window.ResizeObserver) return
    let t
    const ro = new ResizeObserver(([e]) => {
      clearTimeout(t)
      t = setTimeout(() => setFrameW(Math.round(e.contentRect.width)), 250)
    })
    ro.observe(el)
    return () => { ro.disconnect(); clearTimeout(t) }
  }, [])

  const v = VENUES[shown]
  const q = encodeURIComponent(v.mapQuery || v.address)
  const map = 'https://maps.google.com/maps?q=' + q + '&z=15&output=embed'
  // opens Google Maps with turn-by-turn directions from the guest's current location
  const dir = 'https://www.google.com/maps/dir/?api=1&destination=' + q

  return (
    <section id="venue">
      <div className="eyebrow" data-r>Find your way</div>
      <h2 className="title foil" data-r="write" style={{ '--d': '.1s' }}>How to Reach</h2>
      <div className="tabs" role="tablist" data-r style={{ '--d': '.2s' }}>
        <span className="pill" id="pill" ref={pill}></span>
        {VENUES.map((x, i) => (
          <button key={x.tab} role="tab" aria-selected={cur === i} ref={(el) => (tabs.current[i] = el)} onClick={() => choose(i)}>{x.tab}</button>
        ))}
      </div>
      <div className="wrap">
        <div className="card map-card" data-r="card" style={{ '--d': '.25s' }}>
          <div className="map-frame" ref={frame}>{v.address
            ? <><iframe key={map + '|' + frameW} id="mapf" title="Venue map" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={map} tabIndex={-1}></iframe>
              <a className="map-tap" href={dir} target="_blank" rel="noopener" aria-label={'Directions to ' + (v.name || v.tab)}></a></>
            : <div className="map-soon">Location coming soon</div>}</div>
          <div className="map-info" id="mapinfo" style={{ opacity: visible ? 1 : 0 }}>
            <h3 id="vn">{v.name || v.tab}</h3>
            {v.address && <p id="va">{v.address.replace(', Tamil Nadu', '')}</p>}
            <p className="when" id="vt">{v.when}</p>
            {v.address && <>
            <a className="btn" id="dir" target="_blank" rel="noopener" href={dir}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>Directions</a>
            <button className="btn ghost" id="copy" onClick={() => copyText(v.address).then(() => toast('Address copied'), () => toast('Could not copy'))}>Copy address</button>
            </>}
          </div>
        </div>
      </div>
    </section>
  )
}
