import LegalPage from '@/components/common/LegalPage.jsx'
import { privacySections } from '@/data/legal.js'
import { pageMeta } from '@/config/seo.js'

export default function PrivacyPage() {
  return (
    <LegalPage
      meta={pageMeta.privacy}
      title="Privacy Policy"
      intro="What information this website collects, why, and the choices you have."
      sections={privacySections}
    />
  )
}
