'use client'

import { useRef, useEffect, useCallback } from 'react'
import { gsap, ScrollTrigger } from '@/lib/gsap'

interface UseHorizontalScrollReturn {
  containerRef: React.MutableRefObject<HTMLDivElement | null>
  trackRef: React.MutableRefObject<HTMLDivElement | null>
  getProgress: () => number
}

export function useHorizontalScroll(): UseHorizontalScrollReturn {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const trackRef = useRef<HTMLDivElement | null>(null)
  const progressRef = useRef(0)

  const getProgress = useCallback(() => progressRef.current, [])

  useEffect(() => {
    const container = containerRef.current
    const track = trackRef.current
    if (!container || !track) return

    const tween = gsap.to(track, {
      x: () => -(track.scrollWidth - window.innerWidth),
      ease: 'none',
      scrollTrigger: {
        trigger: container,
        start: 'top top',
        end: () => '+=' + (track.scrollWidth - window.innerWidth),
        scrub: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          progressRef.current = self.progress
        },
      },
    })

    document.fonts.ready.then(() => ScrollTrigger.refresh())

    return () => {
      tween.scrollTrigger?.kill()
      tween.kill()
    }
  }, [])

  return { containerRef, trackRef, getProgress }
}
