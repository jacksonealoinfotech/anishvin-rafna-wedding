export default function MusicButton({ show, playing, onToggle }) {
  return (
    <button className={'music' + (show ? ' show' : '') + (playing ? ' on' : '')} id="music"
      aria-label={playing ? 'Pause music' : 'Play music'} onClick={onToggle}>
      <svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 18.5A2.5 2.5 0 1 1 6.5 16c.17 0 .34.02.5.05V5l12-2v12.5a2.5 2.5 0 1 1-2-2.45V7.1L9 8.4v10.1z" /></svg>
      <span className="bars"><i></i><i></i><i></i><i></i></span>
    </button>
  )
}
