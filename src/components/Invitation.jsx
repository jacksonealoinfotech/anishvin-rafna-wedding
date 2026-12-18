// Wedding invitation card: parents, couple, keep the date
export default function Invitation() {
  return (
    <section id="invite" style={{'paddingTop': '24px'}}>
     <div className="wrap">
      <div className="card" data-r="card">
       <svg className="cgyp" aria-hidden="true"><use href="#gyp1" /></svg><svg className="cgyp r" aria-hidden="true"><use href="#gyp2" /></svg>
       <svg className="corner tl"><use href="#corner" /></svg><svg className="corner tr"><use href="#corner" /></svg><svg className="corner bl"><use href="#corner" /></svg><svg className="corner br"><use href="#corner" /></svg>
       <div className="tamil">திருமண அழைப்பிதழ்</div>
       <div className="eyebrow" style={{'marginTop': '8px'}}>Wedding Invitation</div>
       <div className="divider"><i></i><svg><use href="#orn" /></svg><i></i></div>
       <div className="parents">
        <div><span className="caps">Son of</span><b>Mr. P. Anparasan</b><b>&amp; Mrs. C. Mary Stella</b></div>
        <div className="sep"></div>
        <div><span className="caps">Daughter of</span><b>Mr. P. Fredy</b><b>&amp; Mrs. T. Stella</b></div>
       </div>
       <div className="divider"><i></i><svg><use href="#orn" /></svg><i></i></div>
       <div className="kd-names" data-r><em>Mr. Anishvin</em> <span>&amp;</span> <em>Ms. Rafna</em></div>
       <div className="kd" data-r style={{'--d': '.15s'}}>Keep the date free</div>
      </div>
     </div>
    </section>
  )
}
