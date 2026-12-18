import { useState } from 'react'
import { WISHES_WHATSAPP } from '../config/wedding'

// Guests leave their name and a wish; it opens WhatsApp with the message ready to send
export default function Wishes({ toast }) {
  const [name, setName] = useState('')
  const [wish, setWish] = useState('')

  const submit = (e) => {
    e.preventDefault()
    const n = name.trim(), w = wish.trim()
    if (!n) { e.target.name.focus(); toast('Please enter your name'); return }
    if (!w) { e.target.wish.focus(); toast('Please write your wishes'); return }
    const msg = '💌 Wishes for Anishvin & Rafna\n\nFrom: ' + n + '\n\n' + w
    window.open('https://wa.me/' + WISHES_WHATSAPP + '?text=' + encodeURIComponent(msg), '_blank')
    toast('Thank you, ' + n.split(' ')[0] + ' ♡')
  }

  return (
    <section id="rsvp" style={{ paddingTop: '20px' }}>
      <div className="eyebrow" data-r>With love</div>
      <h2 className="title foil" data-r="write" style={{ '--d': '.1s' }}>Your Blessings</h2>
      <p className="lead" data-r style={{ '--d': '.15s', maxWidth: '340px' }}>Leave your name and a heartfelt wish for the couple</p>
      <div className="wrap" style={{ marginTop: '26px' }}>
        <form className="card rsvp" id="rsvpform" data-r="card" style={{ '--d': '.2s' }} noValidate onSubmit={submit}>
          <svg className="corner tl"><use href="#corner" /></svg><svg className="corner tr"><use href="#corner" /></svg><svg className="corner bl"><use href="#corner" /></svg><svg className="corner br"><use href="#corner" /></svg>
          <div className="field" style={{ marginTop: 0 }}><label htmlFor="rn">Your name</label><input id="rn" name="name" autoComplete="name" required placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} /></div>
          <div className="field"><label htmlFor="rw">Wishes for the couple</label><textarea id="rw" name="wish" placeholder="Write your blessings…" value={wish} onChange={(e) => setWish(e.target.value)}></textarea></div>
          <div className="actions"><button className="btn gold" type="submit"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .3-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.2-1.6-1.2-3s.8-2.1 1-2.4c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.3.5-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.1 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l2 1c.3.1.5.2.5.3.1.1.1.7-.1 1.3z" /></svg>Send Wishes</button></div>
        </form>
      </div>
    </section>
  )
}
