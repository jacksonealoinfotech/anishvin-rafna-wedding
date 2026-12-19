import { useEffect, useState } from 'react'
import { SONG_START } from '../config/wedding'

// Plays the song with a soft fade in/out; pauses while the tab is hidden and resumes on return.
// The controller (audio element + timers) is created once, so its functions stay stable across renders.
export default function useMusic(src) {
  const [playing, setPlaying] = useState(false)
  const [ctl] = useState(() => {
    let audio = null, fadeTimer = null, started = false
    const get = () => {
      if (!audio) {
        audio = new Audio(src)
        audio.loop = true
        audio.preload = 'auto'
        audio.setAttribute('playsinline', '')
      }
      return audio
    }
    const fadeTo = (v, ms, done) => {
      const a = get(), from = a.volume, t0 = Date.now()
      clearInterval(fadeTimer)
      fadeTimer = setInterval(() => {
        const k = Math.min(1, (Date.now() - t0) / ms)
        a.volume = from + (v - from) * k
        if (k >= 1) { clearInterval(fadeTimer); if (done) done() }
      }, 40)
    }
    const play = () => {
      const a = get()
      if (!started) { started = true; try { a.currentTime = SONG_START } catch { /* not loaded yet */ } }
      a.volume = 0
      setPlaying(true)
      fadeTo(1, 1800)
      return Promise.resolve(a.play()).then(() => true, () => { setPlaying(false); return false })
    }
    const pause = () => {
      setPlaying(false)
      fadeTo(0, 500, () => get().pause())
    }
    return { play, pause, isPlaying: () => !!audio && !audio.paused }
  })

  useEffect(() => {
    let resume = false
    const { play, pause, isPlaying } = ctl
    const onVis = () => {
      if (document.hidden && isPlaying()) { resume = true; pause() }
      else if (!document.hidden && resume) { resume = false; play() }
    }
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [ctl])

  const { play, pause } = ctl
  return { playing, play, pause, toggle: () => (playing ? pause() : play()) }
}
