import LegalPage from '@/components/common/LegalPage.jsx'
import { termsSections } from '@/data/legal.js'
import { pageMeta } from '@/config/seo.js'

export default function TermsPage() {
  return (
    <LegalPage
      meta={pageMeta.terms}
      title="Terms and Conditions"
      intro="The terms that apply when you use the Tech26 website."
      sections={termsSections}
    />
  )
}
