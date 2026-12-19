# Anishvin & Rafna – Wedding Invitation

A digital wedding invitation built with React and Vite. It is ivory and gold, fits phone screens, and plays the song Hosanna.

## Run it

```bash
npm install
npm run dev       # local preview at http://localhost:5173
npm run build     # production files in dist/
npm run preview   # serve the built dist/ folder
```

## Edit the details

Most things you might change live in `src/config/wedding.js`:

- `WEDDING_DATE`: drives the countdown.
- `WISHES_WHATSAPP`: the number that receives guests' wishes.
- `VENUES`: names, addresses and times shown under "How to Reach".
- `SONG_START`: the second the song starts from.
- `SHARE`: the text used by the Share button.

Other places:

- Photo: `src/assets/couple.jpg`
- Song: `src/assets/new-song.mp3`
- Styles: `src/styles/invitation.css`

## Structure

| File | Section |
|---|---|
| `components/Intro.jsx` | Envelope opening screen (tap the seal and it fades into the invitation) |
| `components/Hero.jsx` | Cross, couple's names, photo, date |
| `components/Invitation.jsx` | Parents, couple, "Keep the date free" |
| `components/Moment.jsx` | A & R laurel crest and scripture |
| `components/Events.jsx` | Holy Mass Wedding and Grand Reception cards |
| `components/SaveTheDate.jsx` | Calendar and live countdown |
| `components/Venue.jsx` | Map tabs, directions, copy address |
| `components/Wishes.jsx` | Name and wishes, sent on WhatsApp |
| `components/Footer.jsx` | Thanks, share, compliments |
| `components/GoldDust.jsx` | Floating gold dust in the background |
| `components/Petals.jsx` | Petals that drift down once the invitation is open |
| `hooks/useMusic.js` | Song playback with fade in and out |
| `hooks/useReveal.js` | Scroll-in animations |

## Deploy

Run `npm run build` and upload the `dist/` folder to any static host, such as Netlify, Vercel or GitHub Pages. Then share the link.
# anishvin-rafna-wedding
