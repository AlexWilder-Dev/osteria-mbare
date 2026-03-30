'use client'

import { motion } from 'framer-motion'
import { ExperienceCard } from '@/components/ui/ExperienceCard'
import { useSlideEntrance, staggerContainer, fadeUp } from '@/hooks/useSlideEntrance'
import { EXPERIENCES } from '@/data/experiences'

export function SlideExperiences() {
  const { ref, isInView } = useSlideEntrance(0.2)

  return (
    <div className="slide bg-charcoal flex flex-col overflow-hidden">
      {/* Header strip — sits below the nav with proper top clearance */}
      <motion.div
        ref={ref}
        variants={staggerContainer}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        className="flex items-end justify-between px-10 lg:px-16 pt-28 pb-6 shrink-0"
      >
        <div>
          <motion.p variants={fadeUp} className="label-light mb-3">
            Beyond the Table
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-display font-light italic text-cream leading-none"
            style={{ fontSize: 'clamp(2.5rem, 4.5vw, 4.5rem)' }}
          >
            Experiences
          </motion.h2>
        </div>
        <motion.p
          variants={fadeUp}
          className="hidden xl:block font-sans text-sm text-cream/40 max-w-xs text-right leading-relaxed"
        >
          More than just dinner — events and experiences that make memories.
        </motion.p>
      </motion.div>

      {/* Cards — fill remaining height */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        className="flex-1 grid grid-cols-2 lg:grid-cols-4 gap-3 px-10 lg:px-16 pb-10 min-h-0"
      >
        {EXPERIENCES.map((exp, i) => (
          <ExperienceCard key={exp.id} experience={exp} index={i} />
        ))}
      </motion.div>
    </div>
  )
}
