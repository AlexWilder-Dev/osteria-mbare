export interface Experience {
  id: string
  category: string
  title: string
  description: string
  details: string[]
  cta: string
  ctaHref: string
  image: string
  badge?: string
  price?: string
}

export const EXPERIENCES: Experience[] = [
  {
    id: 'bottomless-pasta',
    category: 'Every Weekend',
    title: 'Bottomless Pasta & Bubbles',
    description:
      '90 minutes of unlimited pasta joy, bottomless Prosecco, Bellinis or Mimosas, and all the warm Italian hospitality you can handle.',
    details: [
      '4–5 rotating pasta dishes',
      'Bottomless Prosecco, Bellinis or Mimosas',
      '90-minute sitting',
      'Warm bread and olives on arrival',
    ],
    cta: 'Book Your Table',
    ctaHref: '#booking',
    image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800&q=80',
    price: '£35 per person',
  },
  {
    id: 'drag-brunch',
    category: 'Saturday & Sunday',
    title: 'Drag Brunch',
    description:
      'Our spectacular drag brunch is the boldest table in Clapham. World-class performances, incredible food and drinks that keep on coming.',
    details: [
      'Live drag performances',
      'Full brunch menu',
      'Bottomless drinks package available',
      'Doors open 12PM',
    ],
    cta: 'Get Tickets',
    ctaHref: '#booking',
    image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&q=80',
    badge: 'Fan Favourite',
  },
  {
    id: 'pasta-masterclass',
    category: 'Monthly',
    title: 'Pasta Masterclass',
    description:
      'Get hands-on with our chefs and learn the art of fresh pasta making. You\'ll leave with flour on your hands and pasta in your belly.',
    details: [
      'Make 2 types of fresh pasta from scratch',
      'Includes a 3-course lunch',
      'Bottomless Prosecco during the class',
      'Recipe cards to take home',
    ],
    cta: 'Book Your Class',
    ctaHref: '#booking',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80',
    price: '£65 per person',
  },
  {
    id: 'private-events',
    category: 'Private Hire',
    title: 'Private Events',
    description:
      'Host your event in our beautiful private dining space upstairs. Birthdays, corporate dinners, celebrations — we make it unforgettable.',
    details: [
      'Private upstairs space for up to 40 guests',
      'Bespoke menus tailored to you',
      'Dedicated events coordinator',
      'Full bar service',
    ],
    cta: 'Enquire Now',
    ctaHref: 'mailto:events@osteriambare.co.uk',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80',
  },
]
