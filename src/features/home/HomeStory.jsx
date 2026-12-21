import ClosingCTA from '@/components/common/ClosingCTA.jsx'
import DeferredMount from '@/components/common/DeferredMount.jsx'
import StorySection from './StorySection.jsx'
import WhoWeAreSection from './WhoWeAreSection.jsx'
import ServicesBento from './ServicesBento.jsx'
import ProcessSection from './ProcessSection.jsx'
import ProductsShowcase from './ProductsShowcase.jsx'
import IndustriesSection from './IndustriesSection.jsx'
import TechStackSection from './TechStackSection.jsx'
import WhySection from './WhySection.jsx'
import ClientsSection from './ClientsSection.jsx'
import PortfolioSection from './PortfolioSection.jsx'
import InsightsSection from './InsightsSection.jsx'

/**
 * Everything below the hero, loaded as its own chunk so the hero paints first.
 * Sections after the pinned process section mount as the visitor approaches
 * them (or during idle time), which halves the work done during page load.
 */
export default function HomeStory() {
  return (
    <>
      <StorySection />
      <WhoWeAreSection />
      <ServicesBento />
      <ProcessSection />
      <DeferredMount>
        <ProductsShowcase />
      </DeferredMount>
      <DeferredMount>
        <IndustriesSection />
      </DeferredMount>
      <DeferredMount>
        <TechStackSection />
      </DeferredMount>
      <DeferredMount>
        <WhySection />
      </DeferredMount>
      <DeferredMount>
        <ClientsSection />
      </DeferredMount>
      <DeferredMount>
        <PortfolioSection />
      </DeferredMount>
      <DeferredMount>
        <InsightsSection />
      </DeferredMount>
      <DeferredMount>
        <ClosingCTA />
      </DeferredMount>
    </>
  )
}
