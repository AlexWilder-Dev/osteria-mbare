'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Wine, Utensils, Heart } from 'lucide-react'
import { LinkButton } from '@/components/ui/Button'
import { useSlideEntrance, staggerContainer, fadeUp } from '@/hooks/useSlideEntrance'
import { CONTACT } from '@/lib/constants'

const features = [
  {
    icon: Utensils,
    title: '4–5 Rotating Pasta Dishes',
    description: 'From classic ragù to seasonal specials — eat as much as you like',
  },
  {
    icon: Wine,
    title: 'Bottomless Prosecco & Bellinis',
    description: 'Prosecco, Bellinis, or Mimosas — keep them coming for 90 minutes',
  },
  {
    icon: Heart,
    title: 'Warm Italian Hospitality',
    description: 'Bread and olives on arrival, genuine warmth throughout',
  },
]

export function SlideBottomlessPasta() {
  const { ref, isInView } = useSlideEntrance(0.25)

  return (
    <div className="slide relative bg-charcoal overflow-hidden">
      {/* Background image */}
      <Image
        src="https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=1800&q=80"
        alt="Bottomless pasta at Osteria Mbare — unlimited pasta and Prosecco in Clapham"
        fill
        className="object-cover opacity-30"
        sizes="100vw"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal/60 via-charcoal/80 to-charcoal/95" />

      {/* Content */}
      <motion.div
        ref={ref}
        variants={staggerContainer}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        className="relative z-10 flex flex-col items-center justify-center h-full px-8 lg:px-16 text-center max-w-4xl mx-auto pt-20"
      >
        <motion.p variants={fadeUp} className="label-light mb-5">
          Signature Experience
        </motion.p>

        <motion.h2
          variants={fadeUp}
          className="font-display font-light italic text-cream mb-4"
          style={{ fontSize: 'clamp(2.5rem, 5.5vw, 5.5rem)' }}
        >
          Bottomless Pasta &amp; Bubbles
        </motion.h2>

        <motion.p variants={fadeUp} className="font-sans text-cream/70 text-lg mb-3">
          90 Minutes of Unlimited Pasta Heaven
        </motion.p>

        <motion.p variants={fadeUp} className="font-sans text-terracotta text-2xl font-medium mb-10">
          £35 per person
        </motion.p>

        {/* Feature columns */}
        <motion.div variants={fadeUp} className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-12 w-full">
          {features.map(({ icon: Icon, title, description }) => (
            <div key={title} className="flex flex-col items-center gap-3 text-center">
              <div className="w-10 h-10 rounded-full border border-terracotta/40 flex items-center justify-center">
                <Icon size={18} className="text-terracotta" />
              </div>
              <h3 className="font-sans text-sm text-cream font-medium leading-snug">{title}</h3>
              <p className="font-sans text-xs text-cream/50 leading-relaxed">{description}</p>
            </div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div variants={fadeUp}>
          <LinkButton
            href={CONTACT.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            size="lg"
            variant="primary"
          >
            Book Your Bottomless Experience
          </LinkButton>
        </motion.div>

        {/* Testimonial pull-quote */}
        <motion.blockquote
          variants={fadeUp}
          className="mt-12 max-w-lg font-display italic text-cream/40 text-lg leading-relaxed"
        >
          &ldquo;The ragù is extraordinary. Staff make you feel like you&apos;re in someone&apos;s home.&rdquo;
          <cite className="block font-sans not-italic text-xs text-cream/30 mt-2 tracking-wide">— James T. via OpenTable</cite>
        </motion.blockquote>
      </motion.div>
    </div>
  )
}
