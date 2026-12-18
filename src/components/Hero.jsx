import couple from '../assets/couple.jpg'

// Opening section: cross, families line, taped polaroid of the couple, date
export default function Hero() {
  return (
    <section id="hero">
     <div className="glow"></div>
     <div className="hero-in">
      <svg className="cross-sm h-a" style={{'--d': '.3s'}} viewBox="0 0 16 22" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" aria-hidden="true"><path d="M8 1v20M2.5 7h11" /></svg>
      <div className="eyebrow h-a" style={{'--d': '.4s'}}>Together with their families</div>
      <h1 className="hname" aria-label="Anishvin and Rafna">
       <span className="w1 foil">Anishvin</span>
       <span className="amp">&amp;</span>
       <span className="w2 foil">Rafna</span>
      </h1>
      <div className="hp-wrap">
       <svg className="gyp b" aria-hidden="true"><use href="#gyp2" /></svg>
       <figure className="hp">
        <span className="hp-tape"></span>
        <div className="ph"><img id="heroimg" src={couple} alt="Anishvin and Rafna" /><div className="haze"></div>
         <i className="tw" style={{'left': '18%', 'top': '10%', '--t': '2.6s', '--d': '.2s'}}></i><i className="tw" style={{'left': '72%', 'top': '8%', '--t': '3.4s', '--d': '1.1s'}}></i><i className="tw" style={{'left': '44%', 'top': '18%', '--t': '2.9s', '--d': '.6s'}}></i><i className="tw" style={{'left': '86%', 'top': '28%', '--t': '3.8s', '--d': '1.8s'}}></i><i className="tw" style={{'left': '8%', 'top': '34%', '--t': '3.1s', '--d': '2.2s'}}></i>
         <div className="sweep"></div></div>
        <figcaption>Two hearts, one faith</figcaption>
       </figure>
       <svg className="gyp" aria-hidden="true"><use href="#gyp1" /></svg>
       <div className="seal-gold"><svg viewBox="0 0 24 24" fill="#7A5A26"><path d="M12 21.3l-1.4-1.3C5.4 15.4 2 12.3 2 8.5 2 5.4 4.4 3 7.5 3c1.7 0 3.4.8 4.5 2.1C13.1 3.8 14.8 3 16.5 3 19.6 3 22 5.4 22 8.5c0 3.8-3.4 6.9-8.6 11.5L12 21.3z" /></svg></div>
      </div>
      <div className="datebar h-a" style={{'--d': '2.4s'}}><span className="side">Friday</span><span className="day">15</span><span className="side">January</span></div>
      <div className="caps h-a" style={{'--d': '2.6s', 'letterSpacing': '.6em', 'paddingLeft': '.6em', 'marginTop': '4px'}}>2027</div>
      <div className="scroll-cue h-a" style={{'--d': '3s'}}><i></i>Scroll</div>
     </div>
    </section>
  )
}
