'use client'

import Image from 'next/image'
import { motion, type Variants } from 'framer-motion'
import { LinkButton } from '@/components/ui/Button'
import { ScrollHint } from '@/components/ui/ScrollHint'
import { CONTACT } from '@/lib/constants'
import { scrollToSlide } from '@/lib/scrollToSlide'

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15, delayChildren: 0.4 } },
}

const item: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: 'easeOut' } },
}

export function SlideHero() {
  return (
    <div className="slide relative bg-charcoal">
      {/* Background image */}
      <Image
        src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1800&q=85"
        alt="Osteria Mbare restaurant interior — warm, candlelit Italian dining in Clapham"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />

      {/* Gradient overlay — left-biased for text legibility */}
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/85 via-charcoal/50 to-charcoal/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent" />

      {/* Content */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="relative z-10 flex flex-col justify-center h-full px-12 lg:px-20 xl:px-28 max-w-3xl"
      >
        {/* Eyebrow */}
        <motion.p variants={item} className="label-light mb-6">
          Clapham, London
        </motion.p>

        {/* Headline */}
        <motion.h1
          variants={item}
          className="font-display font-light italic text-cream leading-[1.05] mb-6"
          style={{ fontSize: 'clamp(2.75rem, 6vw, 6.5rem)' }}
        >
          Where life is just an interlude between meals
        </motion.h1>

        {/* Tagline */}
        <motion.p variants={item} className="font-sans text-cream/70 text-base lg:text-lg tracking-wide mb-10">
          Italian Restaurant &amp; Cocktail Bar
        </motion.p>

        {/* CTAs */}
        <motion.div variants={item} className="flex flex-wrap gap-4">
          <LinkButton
            href={CONTACT.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            size="lg"
            variant="primary"
          >
            Reserve a Table
          </LinkButton>
          <button
            onClick={() => scrollToSlide(3)}
            className="inline-flex items-center justify-center font-sans tracking-wide rounded-full transition-all duration-300 border border-cream/60 text-cream hover:bg-cream hover:text-charcoal text-base px-8 py-4"
          >
            Explore Menu
          </button>
        </motion.div>
      </motion.div>

      {/* Scroll hint — bottom left */}
      <div className="absolute bottom-10 left-12 lg:left-20 z-10">
        <ScrollHint />
      </div>
    </div>
  )
}
