import { SHARE } from '../config/wedding'
import { copyText } from '../utils/clipboard'

export default function Footer({ toast }) {
  const share = () => {
    const data = { ...SHARE, url: location.href }
    if (navigator.share) navigator.share(data).catch(() => {})
    else copyText(location.href).then(() => toast('Link copied'), () => toast('Could not copy'))
  }
  return (
    <footer>
     <svg className="sprig" style={{'position': 'relative', 'display': 'block', 'margin': '0 auto 14px', 'width': '44px', 'height': '96px', 'opacity': '.55', 'animation': 'none'}} viewBox="0 0 120 260" aria-hidden="true"><use href="#sprig" /></svg>
     <div className="eyebrow" data-r>With love &amp; gratitude</div>
     <div className="script foil" data-r="write" style={{'--d': '.1s', 'marginTop': '10px'}}>Anishvin &amp; Rafna</div>
     <div className="divider" data-r style={{'--d': '.2s'}}><i></i><svg><use href="#orn" /></svg><i></i></div>
     <p className="lead" data-r style={{'--d': '.25s'}}>Your presence is the greatest gift</p>
     <button className="btn ghost" id="share" onClick={share} data-r style={{'--d': '.3s'}}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="18" cy="5" r="2.5" /><circle cx="6" cy="12" r="2.5" /><circle cx="18" cy="19" r="2.5" /><path d="M8.2 10.8l7.6-4.4M8.2 13.2l7.6 4.4" /></svg>Share invitation</button>
     <p className="compl" data-r style={{'--d': '.35s'}}><b>With best compliments from</b>Fr. P. Arun · Sr. G. Bency · A. Ansiya Sherin</p>
    </footer>
  )
}
