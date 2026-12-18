import { useEffect, useRef } from 'react'

// Opening screen: ivory envelope with the burgundy wax seal. Tap it to fade into the invitation.
export default function Intro({ stage, onOpen }) {
  const tiltRef = useRef(null)
  const introRef = useRef(null)
  // gentle 3D tilt that follows the finger / mouse / phone
  useEffect(() => {
    if (stage !== 'closed') return
    const tilt = tiltRef.current
    const set = (x, y) => {
      tilt.style.setProperty('--rx', (7 - y * 10).toFixed(2) + 'deg')
      tilt.style.setProperty('--ry', (-5 + x * 14).toFixed(2) + 'deg')
    }
    const onMove = (e) => set(e.clientX / innerWidth - 0.5, e.clientY / innerHeight - 0.5)
    const onOrient = (e) => {
      if (e.gamma == null) return
      set(Math.max(-0.5, Math.min(0.5, e.gamma / 40)), Math.max(-0.5, Math.min(0.5, (e.beta - 50) / 50)))
    }
    const intro = introRef.current
    intro.addEventListener('pointermove', onMove)
    addEventListener('deviceorientation', onOrient)
    return () => {
      intro.removeEventListener('pointermove', onMove)
      removeEventListener('deviceorientation', onOrient)
      tilt.style.removeProperty('--rx')
      tilt.style.removeProperty('--ry')
    }
  }, [stage])

  const cls = stage === 'closed' ? '' : stage === 'fading' ? 'fade' : 'fade gone'

  return (
    <div id="intro" ref={introRef} className={cls}>
      <div className="intro-bg"></div>
      <div className="it">
        <div className="eyebrow">You are cordially invited</div>
        <div className="script foil inames">Anishvin &amp; Rafna</div>
        <div className="idate">15 · 01 · 2027</div>
      </div>
      <div className="stage">
        <div className="env-tilt" id="tilt" ref={tiltRef}>
          <div className="env-float">
            <div className="env" id="env" onClick={onOpen}>
                 <div className="e-back"></div>
                 <div className="e-card">
                  <svg className="gyp" aria-hidden="true"><use href="#gyp1" /></svg>
                  <svg className="cx" viewBox="0 0 16 22" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden="true"><path d="M8 1v20M2.5 7h11" /></svg>
                  <div className="k1">The wedding of</div>
                  <div className="k2 foil">Anishvin &amp; Rafna</div>
                  <div className="k3">Friday · 15 January 2027</div>
                  <div className="k4">St. Jude’s Church, Chinnathurai</div>
                 </div>
                 <svg className="e-pocket" viewBox="0 0 147 100" preserveAspectRatio="none" aria-hidden="true">
                  <defs>
                   <linearGradient id="pkl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#F3EADB" /><stop offset="1" stopColor="#EADDC6" /></linearGradient>
                   <linearGradient id="pkr" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stopColor="#F1E7D6" /><stop offset="1" stopColor="#E6D8C0" /></linearGradient>
                   <linearGradient id="pkb" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#FBF5EA" /><stop offset="1" stopColor="#F1E6D3" /></linearGradient>
                   <filter id="pks" x="-10%" y="-20%" width="120%" height="140%"><feDropShadow dx="0" dy="-.5" stdDeviation=".7" floodColor="#5a3c1e" floodOpacity=".22" /></filter>
                  </defs>
                  <polygon points="0,1.2 75.5,56 0,100" fill="url(#pkl)" filter="url(#pks)" />
                  <polygon points="147,1.2 71.5,56 147,100" fill="url(#pkr)" filter="url(#pks)" />
                  <polygon points="0,100 73.5,46 147,100" fill="url(#pkb)" filter="url(#pks)" />
                  <polyline points="1.5,99.2 73.5,47.4 145.5,99.2" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth=".35" />
                 </svg>
                 <div className="e-flap">
                  <svg className="ff" viewBox="0 0 147 58" preserveAspectRatio="none" aria-hidden="true">
                   <defs><linearGradient id="fpg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F7EFE2" /><stop offset="1" stopColor="#ECE0CA" /></linearGradient>
                   <filter id="fps" x="-10%" y="-10%" width="120%" height="140%"><feDropShadow dx="0" dy=".8" stdDeviation=".9" floodColor="#5a3c1e" floodOpacity=".28" /></filter></defs>
                   <polygon points="0,0 147,0 73.5,57" fill="url(#fpg)" filter="url(#fps)" />
                   <polyline points="1.2,.6 73.5,56 145.8,.6" fill="none" stroke="#fff" strokeOpacity=".6" strokeWidth=".35" />
                  </svg>
                  <svg className="fb" viewBox="0 0 147 58" preserveAspectRatio="none" aria-hidden="true">
                   <defs><pattern id="lnp" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#F1E2C4" /><g fill="none" stroke="#B8924D" strokeWidth=".28" strokeOpacity=".8"><circle cx="3" cy="1.9" r="1.1" /><circle cx="3" cy="4.1" r="1.1" /><circle cx="1.9" cy="3" r="1.1" /><circle cx="4.1" cy="3" r="1.1" /></g><circle cx="0" cy="0" r=".35" fill="#B8924D" /><circle cx="6" cy="6" r=".35" fill="#B8924D" /><circle cx="6" cy="0" r=".35" fill="#B8924D" /><circle cx="0" cy="6" r=".35" fill="#B8924D" /></pattern></defs>
                   <polygon points="0,0 147,0 73.5,57" fill="#E3D3B6" />
                   <polygon points="5,2.5 142,2.5 73.5,52" fill="url(#lnp)" />
                   <polygon points="5,2.5 142,2.5 73.5,52" fill="none" stroke="#B8924D" strokeWidth=".5" />
                  </svg>
                 </div>
                 <svg className="gyp tuck" aria-hidden="true"><use href="#gyp2" /></svg>
              <span className="ring"></span>
              <button className="seal" id="seal" aria-label="Open the invitation" onClick={(e) => { e.stopPropagation(); onOpen() }}>
                <span className="sh l"><b>A&thinsp;R</b></span>
                <span className="sh r"><b>A&thinsp;R</b></span>
              </button>
            </div>
          </div>
        </div>
        <div className="env-shadow"></div>
      </div>
      <p className="ih">Tap the seal to open your invitation<b>Open invitation</b></p>
    </div>
  )
}
