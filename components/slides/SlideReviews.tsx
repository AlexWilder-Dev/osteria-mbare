'use client'

import Image from 'next/image'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { useSlideEntrance, staggerContainer, fadeUp } from '@/hooks/useSlideEntrance'
import { REVIEWS, RATING_SOURCES } from '@/data/reviews'

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={14}
          className={i <= rating ? 'fill-terracotta text-terracotta' : 'text-charcoal/20'}
        />
      ))}
    </div>
  )
}

const GALLERY_IMAGES = [
  'https://images.unsplash.com/photo-1559847844-5315695dadae?w=600&q=80',
  'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=600&q=80',
  'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80',
  'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600&q=80',
]

export function SlideReviews() {
  const [activeIndex, setActiveIndex] = useState(0)
  const { ref, isInView } = useSlideEntrance(0.25)

  const prev = () => setActiveIndex((i) => (i - 1 + REVIEWS.length) % REVIEWS.length)
  const next = () => setActiveIndex((i) => (i + 1) % REVIEWS.length)

  const review = REVIEWS[activeIndex]

  return (
    <div className="slide flex">
      {/* Left — review content */}
      <div className="w-full lg:w-3/5 flex flex-col justify-center px-12 lg:px-16 xl:px-20 bg-cream">
        <motion.div
          ref={ref}
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="max-w-xl"
        >
          <motion.p variants={fadeUp} className="label mb-5">
            What Our Guests Say
          </motion.p>

          {/* Large decorative quote mark */}
          <motion.div
            variants={fadeUp}
            className="font-display text-8xl leading-none text-terracotta/20 mb-2 select-none"
            aria-hidden
          >
            &ldquo;
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.blockquote
              key={activeIndex}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="font-display italic text-charcoal leading-[1.3] mb-6"
              style={{ fontSize: 'clamp(1.3rem, 2.5vw, 2rem)' }}
            >
              {review.quote}
            </motion.blockquote>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.div
              key={`meta-${activeIndex}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="flex items-center gap-3 mb-8"
            >
              <StarRating rating={review.rating} />
              <span className="font-sans text-sm text-charcoal/60">
                {review.author} &nbsp;·&nbsp; {review.source}
              </span>
            </motion.div>
          </AnimatePresence>

          {/* Carousel controls */}
          <div className="flex items-center gap-4 mb-12">
            <button
              onClick={prev}
              className="w-9 h-9 rounded-full border border-charcoal/20 flex items-center justify-center hover:border-terracotta hover:text-terracotta transition-colors"
              aria-label="Previous review"
            >
              <ChevronLeft size={16} />
            </button>
            <div className="flex gap-1.5">
              {REVIEWS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIndex(i)}
                  aria-label={`Review ${i + 1}`}
                  className={`rounded-full transition-all duration-300 ${
                    i === activeIndex ? 'w-5 h-1.5 bg-terracotta' : 'w-1.5 h-1.5 bg-charcoal/20'
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-9 h-9 rounded-full border border-charcoal/20 flex items-center justify-center hover:border-terracotta hover:text-terracotta transition-colors"
              aria-label="Next review"
            >
              <ChevronRight size={16} />
            </button>
          </div>

          {/* Rating source badges */}
          <motion.div variants={fadeUp} className="flex gap-6">
            {RATING_SOURCES.map((source) => (
              <div key={source.name} className="flex flex-col gap-1">
                <StarRating rating={Math.floor(source.stars)} />
                <span className="font-sans text-xs text-charcoal/50">
                  {source.rating}★ {source.name}
                </span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Right — 2×2 photo grid */}
      <div className="hidden lg:grid w-2/5 grid-cols-2 gap-0">
        {GALLERY_IMAGES.map((src, i) => (
          <div key={i} className="relative overflow-hidden group">
            <Image
              src={src}
              alt={`Osteria Mbare atmosphere — food, cocktails and dining`}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="20vw"
            />
            <div className="absolute inset-0 bg-charcoal/10 group-hover:bg-charcoal/0 transition-colors duration-500" />
          </div>
        ))}
      </div>
    </div>
  )
}
