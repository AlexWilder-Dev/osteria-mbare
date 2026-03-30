import React from 'react'

interface MobileStackProps {
  children: React.ReactNode
}

export function MobileStack({ children }: MobileStackProps) {
  return (
    <div className="snap-container w-full">
      {React.Children.map(children, (child, i) => (
        <section key={i} className="snap-slide relative overflow-hidden">
          {child}
        </section>
      ))}
    </div>
  )
}
