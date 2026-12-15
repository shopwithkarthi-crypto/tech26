import { Suspense, lazy, useEffect } from 'react'
import Seo from '@/components/common/Seo.jsx'
import HeroSection from '@/features/home/HeroSection.jsx'
import { pageMeta } from '@/config/seo.js'
import { requestScrollRefresh } from '@/utils/scrollRefresh.js'

const HomeStory = lazy(() => import('@/features/home/HomeStory.jsx'))

function StoryLoaded() {
  // Pinned sections change the page height, so re-measure once they mount.
  useEffect(() => {
    requestScrollRefresh()
  }, [])
  return null
}

export default function HomePage() {
  return (
    <>
      <Seo {...pageMeta.home} />
      <HeroSection />
      <Suspense fallback={<div className="min-h-[100svh]" aria-hidden="true" />}>
        <HomeStory />
        <StoryLoaded />
      </Suspense>
    </>
  )
}
