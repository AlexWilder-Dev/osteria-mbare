'use client'

import { useRef, useEffect, useState, useCallback } from 'react'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { MobileStack } from './MobileStack'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { SLIDE_COUNT } from '@/lib/constants'
import { gsap } from '@/lib/gsap'

interface HorizontalScrollProps {
  children: React.ReactNode[]
}

export function HorizontalScroll({ children }: HorizontalScrollProps) {
  const isDesktop = useMediaQuery('(min-width: 1024px)')
  const trackRef = useRef<HTMLDivElement | null>(null)
  const currentSlideRef = useRef(0)
  const isAnimating = useRef(false)
  const [currentSlide, setCurrentSlide] = useState(0)

  const goToSlide = useCallback((index: number) => {
    if (index < 0 || index >= SLIDE_COUNT) return
    if (isAnimating.current) return

    isAnimating.current = true
    currentSlideRef.current = index
    setCurrentSlide(index)
    window.dispatchEvent(new CustomEvent('slide-changed', { detail: { index } }))

    gsap.to(trackRef.current, {
      x: -index * window.innerWidth,
      duration: 0.85,
      ease: 'power3.inOut',
      onComplete: () => { isAnimating.current = false },
    })
  }, [])

  // Lock body scroll on desktop — we own all scrolling
  useEffect(() => {
    if (!isDesktop) return
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [isDesktop])

  // Wheel — one scroll gesture = one slide
  useEffect(() => {
    if (!isDesktop) return
    const onWheel = (e: WheelEvent) => {
      e.preventDefault()
      if (isAnimating.current) return
      if (Math.abs(e.deltaY) < 10) return
      goToSlide(currentSlideRef.current + (e.deltaY > 0 ? 1 : -1))
    }
    window.addEventListener('wheel', onWheel, { passive: false })
    return () => window.removeEventListener('wheel', onWheel)
  }, [isDesktop, goToSlide])

  // Keyboard arrow navigation
  useEffect(() => {
    if (!isDesktop) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') goToSlide(currentSlideRef.current + 1)
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') goToSlide(currentSlideRef.current - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isDesktop, goToSlide])

  // Listen for programmatic navigation (nav links, buttons)
  useEffect(() => {
    if (!isDesktop) return
    const handler = (e: Event) => goToSlide((e as CustomEvent<{ index: number }>).detail.index)
    window.addEventListener('goto-slide', handler)
    return () => window.removeEventListener('goto-slide', handler)
  }, [isDesktop, goToSlide])

  if (!isDesktop) return <MobileStack>{children}</MobileStack>

  return (
    <div className="fixed inset-0 overflow-hidden">
      <div
        ref={trackRef}
        className="flex flex-row h-screen will-change-transform"
        style={{ width: `${SLIDE_COUNT * 100}vw` }}
      >
        {children}
      </div>
      <ProgressBar currentSlide={currentSlide} total={SLIDE_COUNT} />
    </div>
  )
}
