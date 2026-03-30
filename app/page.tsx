import { Nav } from '@/components/layout/Nav'
import { HorizontalScroll } from '@/components/layout/HorizontalScroll'
import { GSAPProvider } from '@/components/providers/GSAPProvider'
import { SlideHero } from '@/components/slides/SlideHero'
import { SlideStory } from '@/components/slides/SlideStory'
import { SlideBottomlessPasta } from '@/components/slides/SlideBottomlessPasta'
import { SlideMenu } from '@/components/slides/SlideMenu'
import { SlideExperiences } from '@/components/slides/SlideExperiences'
import { SlideReviews } from '@/components/slides/SlideReviews'
import { SlideFindUs } from '@/components/slides/SlideFindUs'

export default function Home() {
  return (
    <GSAPProvider>
      <Nav />
      <main>
        <HorizontalScroll>
          <SlideHero />
          <SlideStory />
          <SlideBottomlessPasta />
          <SlideMenu />
          <SlideExperiences />
          <SlideReviews />
          <SlideFindUs />
        </HorizontalScroll>
      </main>
    </GSAPProvider>
  )
}
