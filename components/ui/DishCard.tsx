'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { fadeUp } from '@/hooks/useSlideEntrance'
import type { MenuItem } from '@/data/menu'

const DIETARY_LABELS: Record<string, string> = {
  V: 'Vegetarian',
  VG: 'Vegan',
  GF: 'Gluten Free',
}

interface DishCardProps {
  item: MenuItem
  index?: number
}

export function DishCard({ item, index = 0 }: DishCardProps) {
  return (
    <motion.div
      variants={fadeUp}
      custom={index}
      className="group flex flex-col bg-cream-dark rounded-sm overflow-hidden hover:shadow-md transition-shadow duration-300"
    >
      {item.image && (
        <div className="relative h-36 overflow-hidden">
          <Image
            src={item.image}
            alt={item.name}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 300px"
          />
          {item.featured && (
            <div className="absolute top-2 left-2 bg-terracotta text-cream text-[9px] uppercase tracking-widest px-2 py-0.5 rounded-full">
              Chef&apos;s Pick
            </div>
          )}
        </div>
      )}
      <div className="p-4 flex flex-col gap-1.5 flex-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-lg leading-snug text-charcoal">{item.name}</h3>
          <span className="font-sans text-sm font-medium text-terracotta shrink-0 mt-0.5">{item.price}</span>
        </div>
        <p className="font-sans text-xs text-charcoal/60 leading-relaxed">{item.description}</p>
        {item.dietary && item.dietary.length > 0 && (
          <div className="flex gap-1 mt-auto pt-1">
            {item.dietary.map((tag) => (
              <span
                key={tag}
                title={DIETARY_LABELS[tag]}
                className="font-sans text-[9px] uppercase tracking-wider border border-charcoal/20 text-charcoal/50 px-1.5 py-0.5 rounded"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  )
}
