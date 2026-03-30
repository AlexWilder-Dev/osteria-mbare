export interface Review {
  quote: string
  author: string
  source: 'Google' | 'OpenTable' | 'TripAdvisor'
  rating: number
}

export const REVIEWS: Review[] = [
  {
    quote:
      'The pasta is absolutely divine — we devoured every bite. The atmosphere is exactly what Clapham needed. Felt like a proper Italian trattoria but cooler.',
    author: 'Sarah M.',
    source: 'Google',
    rating: 5,
  },
  {
    quote:
      'Bottomless pasta on a Saturday afternoon is a ritual now. The ragù is extraordinary. Staff make you feel like you\'re in someone\'s home.',
    author: 'James T.',
    source: 'OpenTable',
    rating: 5,
  },
  {
    quote:
      'The nduja bruschetta alone is worth the trip. Brilliant cocktails, incredible value, and the vibe is electric on a Friday night.',
    author: 'Priya K.',
    source: 'Google',
    rating: 5,
  },
  {
    quote:
      'Drag Brunch was the most fun I\'ve had in London all year. The food matched the entertainment — absolutely spectacular.',
    author: 'Olivia R.',
    source: 'TripAdvisor',
    rating: 5,
  },
  {
    quote:
      'Pasta masterclass was a highlight of our trip to London. Learned so much, ate even more. Can\'t recommend highly enough.',
    author: 'Marco L.',
    source: 'Google',
    rating: 5,
  },
]

export const RATING_SOURCES = [
  { name: 'Google', rating: '4.4', stars: 4.4 },
  { name: 'OpenTable', rating: '4.6', stars: 4.6 },
  { name: 'TripAdvisor', rating: '4.1', stars: 4.1 },
] as const
