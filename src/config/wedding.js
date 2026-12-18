// ======== EDIT HERE ========
// Wedding day (Indian Standard Time) – drives the countdown
export const WEDDING_DATE = new Date('2027-01-15T10:30:00+05:30')

// WhatsApp number that receives guests' wishes: country code + number, no "+" (e.g. "919876543210").
// Leave empty and the guest picks a contact in WhatsApp.
export const WISHES_WHATSAPP = ''

// Start the song from this second (0 = from the beginning)
export const SONG_START = 0

export const VENUES = [
  {
    tab: 'Wedding',
    name: 'St. Jude’s Church',
    address: "St. Jude's Church, Chinnathurai, Tamil Nadu",
    when: 'Holy Mass Wedding · Fri, 15 Jan 2027 · 10:30 AM',
  },
  {
    tab: 'Reception',
    name: 'St. Antony’s Community Hall',
    address: "St. Antony's Community Hall, Enayam Puthenthurai, Tamil Nadu",
    when: 'Grand Reception · Thu, 14 Jan 2027 · 3:30 – 8:30 PM',
  },
]

export const SHARE = {
  title: 'Anishvin & Rafna · Wedding Invitation',
  text: 'You are invited to the wedding of Anishvin Paul & Rafna Fredy · 15 January 2027',
}
