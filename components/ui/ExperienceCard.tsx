'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { fadeUp } from '@/hooks/useSlideEntrance'
import type { Experience } from '@/data/experiences'

interface ExperienceCardProps {
  experience: Experience
  index?: number
}

export function ExperienceCard({ experience, index = 0 }: ExperienceCardProps) {
  return (
    <motion.div
      variants={fadeUp}
      custom={index}
      className="group relative flex flex-col overflow-hidden rounded-sm cursor-pointer h-[420px]"
    >
      {/* Image */}
      <div className="absolute inset-0">
        <Image
          src={experience.image}
          alt={experience.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        {/* Base overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/30 to-transparent" />
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-terracotta/0 group-hover:bg-terracotta/20 transition-colors duration-500" />
      </div>

      {/* Badge */}
      {experience.badge && (
        <div className="absolute top-4 right-4 z-10 bg-terracotta text-cream text-[9px] uppercase tracking-widest px-3 py-1 rounded-full">
          {experience.badge}
        </div>
      )}

      {/* Content — pinned to bottom */}
      <div className="relative z-10 mt-auto p-6">
        <p className="label-light mb-2">{experience.category}</p>
        <h3 className="font-display text-2xl italic text-cream leading-snug mb-2">
          {experience.title}
        </h3>
        {experience.price && (
          <p className="font-sans text-sm text-blush mb-3">{experience.price}</p>
        )}
        {/* Reveal on hover */}
        <div className="overflow-hidden max-h-0 group-hover:max-h-32 transition-all duration-500 ease-expo-out">
          <p className="font-sans text-xs text-cream/70 leading-relaxed mb-3">
            {experience.description}
          </p>
        </div>
        <a
          href={experience.ctaHref}
          className="inline-flex items-center gap-1.5 font-sans text-xs uppercase tracking-widest text-terracotta hover:text-blush transition-colors"
        >
          {experience.cta}
          <ArrowRight size={12} className="animate-bounce-x" />
        </a>
      </div>
    </motion.div>
  )
}
