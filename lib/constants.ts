export const SLIDE_COUNT = 7

export const SLIDES = [
  { id: 'hero',      label: 'Home',        index: 0 },
  { id: 'story',     label: 'Our Story',   index: 1 },
  { id: 'pasta',     label: 'Bottomless',  index: 2 },
  { id: 'menu',      label: 'Menu',        index: 3 },
  { id: 'experiences', label: 'Experiences', index: 4 },
  { id: 'reviews',   label: 'Reviews',     index: 5 },
  { id: 'findus',    label: 'Find Us',     index: 6 },
] as const

export const BRAND = {
  cream:      '#FAF7F2',
  charcoal:   '#1A1A1A',
  terracotta: '#C4614A',
  blush:      '#E8C4B8',
} as const

export const CONTACT = {
  address:  '167 Clapham High Street, London SW4 7SS',
  phone:    '07508 813513',
  instagram: '@osteriambare',
  bookingUrl: 'https://www.sumupbookings.com',
} as const

export const HOURS = [
  { day: 'Monday',    hours: 'Closed',           dayNum: 1 },
  { day: 'Tuesday',   hours: 'Closed',           dayNum: 2 },
  { day: 'Wednesday', hours: '5:00 PM – 11:00 PM', dayNum: 3 },
  { day: 'Thursday',  hours: '5:00 PM – 11:00 PM', dayNum: 4 },
  { day: 'Friday',    hours: '5:00 PM – 12:00 AM', dayNum: 5 },
  { day: 'Saturday',  hours: '12:00 PM – 12:00 AM', dayNum: 6 },
  { day: 'Sunday',    hours: '12:00 PM – 7:00 PM',  dayNum: 0 },
] as const
