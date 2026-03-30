'use client'

interface ProgressBarProps {
  currentSlide: number
  total: number
}

export function ProgressBar({ currentSlide, total }: ProgressBarProps) {
  return (
    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20">
      {/* Slide counter */}
      <span className="font-sans text-xs text-charcoal/40 tabular-nums w-6 text-right">
        {String(currentSlide + 1).padStart(2, '0')}
      </span>

      {/* Dot indicators */}
      <div className="flex items-center gap-1.5">
        {Array.from({ length: total }).map((_, i) => (
          <div
            key={i}
            className={`rounded-full transition-all duration-500 ${
              i === currentSlide
                ? 'w-5 h-1.5 bg-terracotta'
                : 'w-1.5 h-1.5 bg-charcoal/20'
            }`}
          />
        ))}
      </div>

      <span className="font-sans text-xs text-charcoal/40 tabular-nums w-6">
        {String(total).padStart(2, '0')}
      </span>
    </div>
  )
}
