'use client'

import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import { scrollToSlide } from '@/lib/scrollToSlide'

export function ScrollHint() {
  return (
    <motion.button
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 2, duration: 1 }}
      onClick={() => scrollToSlide(1)}
      className="flex items-center gap-2 text-terracotta/80 hover:text-terracotta transition-colors cursor-pointer group"
      aria-label="Go to next slide"
    >
      <span className="font-sans text-[10px] uppercase tracking-[0.2em]">Scroll to explore</span>
      <motion.div
        animate={{ x: [0, 6, 0] }}
        transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
      >
        <ChevronRight size={14} />
      </motion.div>
    </motion.button>
  )
}
