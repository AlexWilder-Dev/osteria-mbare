'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { CONTACT } from '@/lib/constants'
import { scrollToSlide } from '@/lib/scrollToSlide'

interface NavProps {
  currentSlide?: number
  onSlideChange?: (index: number) => void
}

export function Nav({ currentSlide = 0, onSlideChange }: NavProps) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    // Mobile: real scroll
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })

    // Desktop: scroll is hijacked — watch slide-changed fired by goToSlide
    const onSlide = (e: Event) => {
      const index = (e as CustomEvent<{ index: number }>).detail.index
      setScrolled(index > 0)
    }
    window.addEventListener('slide-changed', onSlide)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('slide-changed', onSlide)
    }
  }, [])

  const navLinks = [
    { label: 'Menu', slideIndex: 3 },
    { label: 'Experiences', slideIndex: 4 },
    { label: 'Our Story', slideIndex: 1 },
    { label: 'Reviews', slideIndex: 5 },
    { label: 'Find Us', slideIndex: 6 },
  ]

  const handleNav = (index: number) => {
    onSlideChange?.(index)
    setMenuOpen(false)
    scrollToSlide(index)
  }

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'bg-cream/95 backdrop-blur-sm shadow-sm' : 'bg-transparent'
        }`}
      >
        <div className="flex items-center justify-between px-6 lg:px-12 py-4">
          {/* Logo Badge */}
          <button
            onClick={() => handleNav(0)}
            className="flex items-center gap-3 group"
            aria-label="Osteria Mbare — Back to top"
          >
            <div
              className={`w-12 h-12 rounded-full border flex flex-col items-center justify-center transition-colors duration-300 ${
                scrolled ? 'border-charcoal' : 'border-cream/70'
              }`}
            >
              <span
                className={`font-sans text-[7px] uppercase tracking-[0.15em] leading-none transition-colors ${
                  scrolled ? 'text-charcoal' : 'text-cream'
                }`}
              >
                OSTERIA
              </span>
              <span
                className={`font-display font-semibold text-[11px] leading-tight transition-colors ${
                  scrolled ? 'text-charcoal' : 'text-cream'
                }`}
              >
                MBARE
              </span>
            </div>
            <div className="hidden sm:block">
              <p
                className={`font-sans text-[9px] uppercase tracking-[0.2em] leading-none transition-colors ${
                  scrolled ? 'text-charcoal' : 'text-cream/80'
                }`}
              >
                Italian Restaurant
              </p>
              <p
                className={`font-sans text-[9px] uppercase tracking-[0.2em] leading-none mt-0.5 transition-colors ${
                  scrolled ? 'text-charcoal' : 'text-cream/80'
                }`}
              >
                & Cocktail Bar
              </p>
            </div>
          </button>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleNav(link.slideIndex)}
                className={`font-sans text-sm tracking-wide transition-colors hover:text-terracotta ${
                  scrolled ? 'text-charcoal' : 'text-cream/90'
                } ${currentSlide === link.slideIndex ? 'text-terracotta' : ''}`}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Reserve CTA */}
          <div className="flex items-center gap-4">
            <a
              href={CONTACT.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:block bg-terracotta text-cream font-sans text-sm tracking-wide px-5 py-2.5 rounded-full hover:bg-terracotta/90 transition-colors"
            >
              Reserve a Table
            </a>
            {/* Mobile menu toggle */}
            <button
              className={`lg:hidden p-1 transition-colors ${scrolled ? 'text-charcoal' : 'text-cream'}`}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Slide-out Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-charcoal flex flex-col justify-center px-10"
          >
            <nav className="flex flex-col gap-6">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.label}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 + 0.15, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => handleNav(link.slideIndex)}
                  className="text-left font-display text-4xl italic text-cream hover:text-terracotta transition-colors"
                >
                  {link.label}
                </motion.button>
              ))}
              <motion.a
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                href={CONTACT.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-block bg-terracotta text-cream font-sans text-base px-6 py-3 rounded-full w-fit"
              >
                Reserve a Table
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
