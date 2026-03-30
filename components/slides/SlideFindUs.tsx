'use client'

import { motion } from 'framer-motion'
import { MapPin, Phone, Clock, ArrowUpRight } from 'lucide-react'
import { LinkButton } from '@/components/ui/Button'
import { useSlideEntrance, staggerContainer, fadeUp } from '@/hooks/useSlideEntrance'
import { CONTACT, HOURS } from '@/lib/constants'

export function SlideFindUs() {
  const { ref, isInView } = useSlideEntrance(0.2)
  const today = new Date().getDay()

  return (
    <div className="slide flex">
      {/* Left — map */}
      <div className="hidden lg:block w-1/2 relative bg-cream-dark">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2486.0!2d-0.1389!3d51.4613!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48760548a4c3e4af%3A0x9ec63a9ef8d5b8ae!2s167%20Clapham%20High%20St%2C%20London%20SW4%207SS!5e0!3m2!1sen!2suk!4v1700000000000"
          width="100%"
          height="100%"
          style={{ border: 0, filter: 'grayscale(20%) contrast(1.1)' }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Osteria Mbare location on Google Maps"
          className="absolute inset-0"
        />
      </div>

      {/* Right — contact info */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-10 lg:px-16 xl:px-20 bg-cream overflow-y-auto">
        <motion.div
          ref={ref}
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="max-w-md pt-24 pb-8"
        >
          <motion.p variants={fadeUp} className="label mb-5">
            Visit Us
          </motion.p>

          <motion.h2
            variants={fadeUp}
            className="font-display font-light italic text-charcoal leading-tight mb-10"
            style={{ fontSize: 'clamp(2rem, 3.5vw, 3.5rem)' }}
          >
            Find Us
          </motion.h2>

          {/* Address */}
          <motion.div variants={fadeUp} className="flex gap-3 mb-6">
            <MapPin size={16} className="text-terracotta shrink-0 mt-0.5" />
            <div>
              <p className="font-sans text-sm text-charcoal leading-relaxed">
                167 Clapham High Street<br />London SW4 7SS
              </p>
              <p className="font-sans text-xs text-charcoal/50 mt-1">
                Adjacent to Clapham Common Tube
              </p>
            </div>
          </motion.div>

          {/* Phone */}
          <motion.div variants={fadeUp} className="flex gap-3 mb-8">
            <Phone size={16} className="text-terracotta shrink-0 mt-0.5" />
            <a
              href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}
              className="font-sans text-sm text-charcoal hover:text-terracotta transition-colors"
            >
              {CONTACT.phone}
            </a>
          </motion.div>

          {/* Opening hours */}
          <motion.div variants={fadeUp} className="mb-10">
            <div className="flex items-center gap-2 mb-4">
              <Clock size={16} className="text-terracotta" />
              <span className="font-sans text-xs uppercase tracking-[0.15em] text-charcoal/60">
                Opening Hours
              </span>
            </div>
            <table className="w-full">
              <tbody>
                {HOURS.map((h) => (
                  <tr
                    key={h.day}
                    className={`border-b border-charcoal/8 ${
                      h.dayNum === today ? 'text-terracotta' : 'text-charcoal/70'
                    }`}
                  >
                    <td className="font-sans text-sm py-2 w-28">
                      {h.day}
                      {h.dayNum === today && (
                        <span className="ml-2 text-[9px] uppercase tracking-widest text-terracotta/60">Today</span>
                      )}
                    </td>
                    <td className={`font-sans text-sm py-2 text-right ${
                      h.hours === 'Closed' ? 'text-charcoal/30' : ''
                    }`}>
                      {h.hours}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>

          {/* CTAs */}
          <motion.div variants={fadeUp} className="flex flex-wrap gap-3 mb-8">
            <LinkButton
              href={CONTACT.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              size="md"
              variant="primary"
            >
              Reserve a Table
            </LinkButton>
            <a
              href="https://maps.google.com/?q=167+Clapham+High+Street+London+SW4+7SS"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-sans text-sm text-charcoal/60 hover:text-terracotta transition-colors border-b border-charcoal/20 hover:border-terracotta pb-0.5"
            >
              Get Directions
              <ArrowUpRight size={12} />
            </a>
          </motion.div>

          {/* Social + footer note */}
          <motion.div variants={fadeUp} className="flex items-center gap-3">
            <a
              href="https://instagram.com/osteriambare"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 font-sans text-sm text-charcoal/60 hover:text-terracotta transition-colors"
              aria-label="Osteria Mbare on Instagram"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              <span>{CONTACT.instagram}</span>
            </a>
          </motion.div>

          <motion.p variants={fadeUp} className="font-sans text-xs text-charcoal/30 mt-8">
            Made with ❤️ in Clapham
          </motion.p>
        </motion.div>
      </div>
    </div>
  )
}
