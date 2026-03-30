'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { useSlideEntrance, staggerContainer, fadeUp } from '@/hooks/useSlideEntrance'

export function SlideStory() {
  const { ref, isInView } = useSlideEntrance(0.3)

  return (
    <div className="slide flex">
      {/* Left — charcoal panel with text */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-12 lg:px-16 xl:px-20 bg-charcoal">
        <motion.div
          ref={ref}
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="max-w-lg"
        >
          <motion.p variants={fadeUp} className="label-light mb-5">
            Our Story
          </motion.p>

          <motion.span variants={fadeUp} className="block w-10 h-px bg-terracotta mb-8" />

          <motion.h2
            variants={fadeUp}
            className="font-display font-light italic text-cream leading-[1.1] mb-8"
            style={{ fontSize: 'clamp(2rem, 4vw, 4rem)' }}
          >
            A Taste of Italy in the Heart of Clapham
          </motion.h2>

          <motion.p variants={fadeUp} className="font-sans text-cream/60 text-base leading-relaxed mb-6">
            Osteria Mbare was born from a simple belief: that life&apos;s best moments happen around a table. We&apos;re not a quiet trattoria — we&apos;re a destination. A place where Italian craft meets London energy, where bottomless pasta meets perfectly shaken Negronis.
          </motion.p>

          <motion.p variants={fadeUp} className="font-sans text-cream/60 text-base leading-relaxed mb-10">
            Located just steps from Clapham Common Tube, we&apos;ve made our corner of SW4 feel like the warmest room in Rome.
          </motion.p>

          <motion.div variants={fadeUp} className="flex items-center gap-3">
            <span className="block w-8 h-px bg-terracotta/40" />
            <p className="font-sans text-xs uppercase tracking-[0.2em] text-terracotta">
              Adjacent to Clapham Common Tube
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Right — full-bleed image */}
      <div className="hidden lg:block w-1/2 relative">
        <Image
          src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1200&q=85"
          alt="Elegant Italian dining at Osteria Mbare — seasonal ingredients and handmade pasta"
          fill
          className="object-cover"
          sizes="50vw"
        />
        {/* Subtle left-edge fade to blend panels */}
        <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-charcoal to-transparent" />
      </div>
    </div>
  )
}
