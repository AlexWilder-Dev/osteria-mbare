'use client'

import { useEffect } from 'react'
import { ScrollTrigger } from '@/lib/gsap'

export function GSAPProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Refresh ScrollTrigger after fonts have loaded to fix pin-distance calculations
    document.fonts.ready.then(() => {
      ScrollTrigger.refresh()
    })
  }, [])

  return <>{children}</>
}
