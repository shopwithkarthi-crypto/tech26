import { lazy } from 'react'
import { Route, Routes } from 'react-router-dom'
import RootLayout from '@/components/layout/RootLayout.jsx'
import HomePage from '@/pages/HomePage.jsx'

// The home page ships in the main bundle for the fastest first paint;
// every other route is split into its own chunk.
const AboutPage = lazy(() => import('@/pages/AboutPage.jsx'))
const ServicesPage = lazy(() => import('@/pages/ServicesPage.jsx'))
const ServiceDetailPage = lazy(() => import('@/pages/ServiceDetailPage.jsx'))
const ProductsPage = lazy(() => import('@/pages/ProductsPage.jsx'))
const ProductDetailPage = lazy(() => import('@/pages/ProductDetailPage.jsx'))
const IndustriesPage = lazy(() => import('@/pages/IndustriesPage.jsx'))
const PortfolioPage = lazy(() => import('@/pages/PortfolioPage.jsx'))
const CaseStudyPage = lazy(() => import('@/pages/CaseStudyPage.jsx'))
const TechnologiesPage = lazy(() => import('@/pages/TechnologiesPage.jsx'))
const CareersPage = lazy(() => import('@/pages/CareersPage.jsx'))
const InsightsPage = lazy(() => import('@/pages/InsightsPage.jsx'))
const ArticlePage = lazy(() => import('@/pages/ArticlePage.jsx'))
const ContactPage = lazy(() => import('@/pages/ContactPage.jsx'))
const PrivacyPage = lazy(() => import('@/pages/PrivacyPage.jsx'))
const TermsPage = lazy(() => import('@/pages/TermsPage.jsx'))
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage.jsx'))

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="services" element={<ServicesPage />} />
        <Route path="services/:slug" element={<ServiceDetailPage />} />
        <Route path="products" element={<ProductsPage />} />
        <Route path="products/:slug" element={<ProductDetailPage />} />
        <Route path="industries" element={<IndustriesPage />} />
        <Route path="portfolio" element={<PortfolioPage />} />
        <Route path="portfolio/:slug" element={<CaseStudyPage />} />
        <Route path="technologies" element={<TechnologiesPage />} />
        <Route path="careers" element={<CareersPage />} />
        <Route path="insights" element={<InsightsPage />} />
        <Route path="insights/:slug" element={<ArticlePage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="privacy-policy" element={<PrivacyPage />} />
        <Route path="terms-and-conditions" element={<TermsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
