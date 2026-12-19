// ======== EDIT HERE ========
// Wedding day (Indian Standard Time) – drives the countdown
export const WEDDING_DATE = new Date('2027-01-15T10:30:00+05:30')

// WhatsApp number that receives guests' wishes: country code + number, no "+" (e.g. "919876543210").
// Leave empty and the guest picks a contact in WhatsApp.
export const WISHES_WHATSAPP = '919445522411'

// Start the song from this second (0 = from the beginning)
export const SONG_START = 0

export const VENUES = [
  {
    tab: 'Wedding',
    name: 'St. Jude’s Church',
    address: '747Q+GX2, Erayumanthurai - Pozhiyur Road, Thoothoor, Chinnathurai, Tamil Nadu 629176',
    // optional: what the map and Directions search for (defaults to address); the plus code pins the exact spot
    mapQuery: "St. Jude's Church, 747Q+GX2, Chinnathurai, Tamil Nadu 629176",
    when: 'Holy Mass Wedding · Fri, 15 Jan 2027 · 10:30 AM',
  },
  {
    // Wedding Reception – name and place show on the card; address/mapQuery drive the map
    tab: 'Wedding Reception',
    name: 'St. Jude’s Community Hall',
    place: 'Chinnathurai',
    address: '747R+66H, Thoothoor, Chinnathurai, Tamil Nadu 629176',
    mapQuery: "St. Jude's Community Hall, 747R+66H, Chinnathurai, Tamil Nadu 629176",
    when: 'Wedding Reception · Fri, 15 Jan 2027 · 12:30 PM',
  },
  {
    tab: 'Reception',
    name: 'St. Antony’s Community Hall',
    address: '65FM+H2M, Enayam, Tamil Nadu 629193',
    mapQuery: "St. Antony's Community Hall, 65FM+H2M, Enayam, Tamil Nadu 629193",
    when: 'Grand Reception · Thu, 14 Jan 2027 · 3:30 – 8:30 PM',
  },
]

export const SHARE = {
  title: 'Anishvin & Rafna · Wedding Invitation',
  text: 'You are invited to the wedding of Anishvin Paul & Rafna Fredy · 15 January 2027',
}
