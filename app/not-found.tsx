import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-cream flex flex-col items-center justify-center px-6 text-center">
      <p className="font-sans text-xs uppercase tracking-[0.2em] text-terracotta mb-4">404</p>
      <h1 className="font-display italic text-charcoal mb-4" style={{ fontSize: 'clamp(2rem, 5vw, 4rem)' }}>
        This page doesn&apos;t exist
      </h1>
      <p className="font-sans text-charcoal/50 mb-8">But our pasta does. Come find us.</p>
      <Link
        href="/"
        className="bg-terracotta text-cream font-sans text-sm px-6 py-3 rounded-full hover:bg-terracotta/90 transition-colors"
      >
        Back to Osteria Mbare
      </Link>
    </div>
  )
}
