import { useCallback, useEffect, useRef, useState } from 'react'
import SvgSprites from './components/SvgSprites'
import GoldDust from './components/GoldDust'
import Intro from './components/Intro'
import MusicButton from './components/MusicButton'
import Hero from './components/Hero'
import Invitation from './components/Invitation'
import Moment from './components/Moment'
import Events from './components/Events'
import SaveTheDate from './components/SaveTheDate'
import Venue from './components/Venue'
import Wishes from './components/Wishes'
import Footer from './components/Footer'
import Petals from './components/Petals'
import useMusic from './hooks/useMusic'
import useReveal from './hooks/useReveal'
import { prefersReducedMotion } from './utils/clipboard'
import song from './assets/new-song.mp3'

export default function App() {
  // closed → fading (intro fades out) → open (intro hidden, page live)
  const [stage, setStage] = useState('closed')
  const [toastMsg, setToastMsg] = useState('')
  const [toastOn, setToastOn] = useState(false)
  const toastTimer = useRef(null)
  const progress = useRef(null)
  const music = useMusic(song)

  const toast = useCallback((msg) => {
    setToastMsg(msg)
    setToastOn(true)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToastOn(false), 2000)
  }, [])

  // Start the song on the envelope screen. Browsers usually block sound until the guest
  // interacts, so if autoplay is refused, start on the first tap/click/key anywhere.
  const { play } = music
  useEffect(() => {
    const evts = ['pointerdown', 'touchend', 'click', 'keydown']
    const stop = () => evts.forEach((e) => removeEventListener(e, tryPlay, true))
    let busy = false
    const tryPlay = () => {
      if (busy) return
      busy = true
      play().then((ok) => { busy = false; if (ok) stop() })
    }
    evts.forEach((e) => addEventListener(e, tryPlay, true))
    tryPlay()
    return stop
  }, [play])

  const open = () => {
    if (stage !== 'closed') return
    if (!music.playing) music.play()
    setStage('fading')
  }

  useEffect(() => {
    document.body.classList.toggle('locked', stage === 'closed')
    document.body.classList.toggle('opened', stage !== 'closed')
    if (stage !== 'fading') return
    const t = setTimeout(() => setStage('open'), prefersReducedMotion() ? 60 : 1300)
    return () => clearTimeout(t)
  }, [stage])

  useReveal(stage === 'open')

  // thin gold reading-progress bar + scroll position for parallax, batched into one frame
  useEffect(() => {
    const h = document.documentElement
    const hero = document.getElementById('hero')
    let raf = 0
    const update = () => {
      raf = 0
      const y = h.scrollTop
      progress.current.style.transform = 'scaleX(' + y / (h.scrollHeight - innerHeight || 1) + ')'
      // only the hero uses it, and only while it is on screen
      if (y < innerHeight * 1.2) hero.style.setProperty('--sy', y.toFixed(1))
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    addEventListener('scroll', onScroll, { passive: true })
    return () => { removeEventListener('scroll', onScroll); cancelAnimationFrame(raf) }
  }, [])

  return (
    <>
      <SvgSprites />
      <div className="vignette"></div>
      <GoldDust />
      {stage !== 'closed' && <Petals />}
      <div className="grain" aria-hidden="true"></div>
      <div className="progress" id="progress" ref={progress}></div>

      <Intro stage={stage} onOpen={open} />
      <MusicButton show={stage === 'open'} playing={music.playing} onToggle={music.toggle} />
      <div className={'toast' + (toastOn ? ' on' : '')} id="toast" role="status">{toastMsg}</div>

      <main>
        <Hero />
        <Invitation />
        <Moment />
        <Events />
        <SaveTheDate />
        <Venue toast={toast} />
        <Wishes toast={toast} />
        <Footer toast={toast} />
      </main>
    </>
  )
}
