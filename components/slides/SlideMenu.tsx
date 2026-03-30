'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { DishCard } from '@/components/ui/DishCard'
import { useSlideEntrance, staggerContainer, fadeUp } from '@/hooks/useSlideEntrance'
import { MENU } from '@/data/menu'

export function SlideMenu() {
  const [activeTab, setActiveTab] = useState('pasta')
  const { ref, isInView } = useSlideEntrance(0.2)

  const activeCategory = MENU.find((c) => c.id === activeTab) ?? MENU[0]

  return (
    <div className="slide bg-cream flex flex-col justify-center overflow-hidden">
      <div className="flex h-full">
        {/* Left — title column */}
        <div className="hidden lg:flex w-72 xl:w-80 flex-col justify-center px-12 xl:px-16 bg-cream-dark shrink-0">
          <motion.div
            ref={ref}
            variants={staggerContainer}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
          >
            <motion.p variants={fadeUp} className="label mb-5">
              What We Serve
            </motion.p>
            <motion.span variants={fadeUp} className="block w-10 h-px bg-terracotta mb-8" />
            <motion.h2
              variants={fadeUp}
              className="font-display font-light italic text-charcoal leading-tight mb-10"
              style={{ fontSize: 'clamp(2.5rem, 3.5vw, 3.5rem)' }}
            >
              Il Menu
            </motion.h2>

            {/* Tab list — vertical on sidebar */}
            <motion.nav variants={fadeUp} className="flex flex-col gap-1">
              {MENU.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveTab(cat.id)}
                  className={`text-left font-sans text-sm py-2 px-3 rounded-sm transition-all duration-200 ${
                    activeTab === cat.id
                      ? 'bg-terracotta text-cream'
                      : 'text-charcoal/60 hover:text-charcoal hover:bg-charcoal/5'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </motion.nav>
          </motion.div>
        </div>

        {/* Right — menu cards */}
        <div className="flex-1 flex flex-col justify-center px-8 lg:px-12 overflow-hidden">
          {/* Mobile tab pills */}
          <div className="flex lg:hidden gap-2 mb-8 overflow-x-auto pb-1">
            {MENU.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`shrink-0 font-sans text-xs px-4 py-2 rounded-full transition-colors ${
                  activeTab === cat.id
                    ? 'bg-terracotta text-cream'
                    : 'border border-charcoal/20 text-charcoal/60'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
              >
                {activeCategory.items.slice(0, 4).map((item, i) => (
                  <DishCard key={item.name} item={item} index={i} />
                ))}
              </motion.div>
            </motion.div>
          </AnimatePresence>

          <p className="font-sans text-xs text-charcoal/40 mt-6">
            V — Vegetarian &nbsp;·&nbsp; VG — Vegan &nbsp;·&nbsp; GF — Gluten Free &nbsp;·&nbsp;
            Please inform us of any allergies
          </p>
        </div>
      </div>
    </div>
  )
}
