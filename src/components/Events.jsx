import { VENUES } from '../config/wedding'

// Holy Mass Wedding, Wedding Reception and Grand Reception cards
const wr = VENUES.find((v) => v.tab === 'Wedding Reception')
const wrCal = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent('Wedding Reception – Anishvin Paul & Rafna Fredy') +
  '&dates=20270115T070000Z/20270115T100000Z' + (wr.address ? '&location=' + encodeURIComponent(wr.address) : '') + '&details=' + encodeURIComponent('Wedding Reception at 12:30 PM')

export default function Events() {
  return (
    <section id="events" style={{'paddingTop': '20px'}}>
     <div className="eyebrow" data-r>The Celebrations</div>
     <h2 className="title foil" data-r="write" style={{'--d': '.1s'}}>Wedding Festivities</h2>
     <div className="divider" data-r style={{'--d': '.2s'}}><i></i><svg><use href="#orn" /></svg><i></i></div>
     <div className="wrap wide events">
      <article className="card event" data-r="card">
       <svg className="cgyp" aria-hidden="true"><use href="#gyp1" /></svg>
       <svg className="corner tl"><use href="#corner" /></svg><svg className="corner tr"><use href="#corner" /></svg><svg className="corner bl"><use href="#corner" /></svg><svg className="corner br"><use href="#corner" /></svg>
       <svg className="ico" viewBox="0 0 54 54" fill="none" stroke="currentColor" strokeWidth="1.1" aria-hidden="true"><path d="M27 4v8M23 8h8" /><path d="M14 50V26l13-12 13 12v24" /><path d="M8 50h38" /><path d="M22 50V38a5 5 0 0 1 10 0v12" /><circle cx="27" cy="27" r="3" /></svg>
       <h3>Holy Mass Wedding</h3>
       <div className="sub">The Sacrament of Holy Matrimony</div>
       <div className="dblock"><span className="side">Friday</span><span className="num">15</span><span className="side">January</span></div>
       <div className="yr">2027</div>
       <div className="time">10 : 30 AM</div>
       <div className="venue"><b>St. Jude’s Church</b>Chinnathurai</div>
       <a className="btn" target="_blank" rel="noopener" href="https://calendar.google.com/calendar/render?action=TEMPLATE&text=Wedding%20of%20Anishvin%20Paul%20%26%20Rafna%20Fredy&dates=20270115T050000Z/20270115T080000Z&location=St.%20Jude%27s%20Church%2C%20Chinnathurai&details=Holy%20Mass%20Wedding%20at%2010%3A30%20AM"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></svg>Save the date</a>
      </article>
      <article className="card event" data-r="card" style={{'--d': '.15s'}}>
       <svg className="cgyp" aria-hidden="true"><use href="#gyp2" /></svg>
       <svg className="corner tl"><use href="#corner" /></svg><svg className="corner tr"><use href="#corner" /></svg><svg className="corner bl"><use href="#corner" /></svg><svg className="corner br"><use href="#corner" /></svg>
       <svg className="ico" viewBox="0 0 54 54" fill="none" stroke="currentColor" strokeWidth="1.1" aria-hidden="true"><circle cx="21" cy="32" r="12" /><circle cx="33" cy="32" r="12" /><path d="M24 12l3-5 3 5-3 3z" /></svg>
       <h3>Wedding Reception</h3>
       <div className="sub">Celebrating the newly-weds</div>
       <div className="dblock"><span className="side">Friday</span><span className="num">15</span><span className="side">January</span></div>
       <div className="yr">2027</div>
       <div className="time">12 : 30 PM</div>
       <div className="venue">{wr.name ? <><b>{wr.name}</b>{wr.place}</> : <b>Venue to be announced</b>}</div>
       <a className="btn" target="_blank" rel="noopener" href={wrCal}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></svg>Save the date</a>
      </article>
      <article className="card event" data-r="card" style={{'--d': '.3s'}}>
       <svg className="cgyp" aria-hidden="true"><use href="#gyp1" /></svg>
       <svg className="corner tl"><use href="#corner" /></svg><svg className="corner tr"><use href="#corner" /></svg><svg className="corner bl"><use href="#corner" /></svg><svg className="corner br"><use href="#corner" /></svg>
       <svg className="ico" viewBox="0 0 54 54" fill="none" stroke="currentColor" strokeWidth="1.1" aria-hidden="true"><path d="M18 6h8l-1 14a4 4 0 0 1-6 0z" /><path d="M22 22v20M17 42h10" /><path d="M30 10h8l-1 14a4 4 0 0 1-6 0z" /><path d="M34 26v20M29 46h10" /><path d="M26 4l2-2M30 6l3-1M27 9l3 0" opacity=".7" /></svg>
       <h3>Grand Reception</h3>
       <div className="sub">Groom’s reception &amp; dinner</div>
       <div className="dblock"><span className="side">Thursday</span><span className="num">14</span><span className="side">January</span></div>
       <div className="yr">2027</div>
       <div className="time">3 : 30 PM – 8 : 30 PM</div>
       <div className="venue"><b>St. Antony’s Community Hall</b>Enayam Puthenthurai</div>
       <a className="btn" target="_blank" rel="noopener" href="https://calendar.google.com/calendar/render?action=TEMPLATE&text=Reception%20%E2%80%93%20Anishvin%20Paul%20%26%20Rafna%20Fredy&dates=20270114T100000Z/20270114T150000Z&location=St.%20Antony%27s%20Community%20Hall%2C%20Enayam%20Puthenthurai&details=Groom%27s%20Reception%20and%20dinner%2C%203%3A30%20PM%20%E2%80%93%208%3A30%20PM"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></svg>Save the date</a>
      </article>
     </div>
    </section>
  )
}
