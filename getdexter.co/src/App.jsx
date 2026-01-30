import React from 'react'
import DexterHero from "./components/DexterHero"
import TrustedBy from './components/TrustedBy'
import IntakeChatbotSection from './components/IntakeChatbotSection'
import BidEvaluationSection from './components/BidEvaluationSection'
import VendorOnboardingSection from './components/VendorOnboardingSection'
import DueDiligenceSection from './components/DueDiligenceSection'
import InvoiceMatchingSection from './components/InvoiceMatchingSection'
import IntegrationsSection from './components/IntegrationsSection'
import TestimonialsSection from './components/TestimonialsSection'
import TeamSection from './components/TeamSection'
import FinalCTASection from './components/FinalCTASection'
import Footer from './components/Footer'
const App = () => {
  return (
    <div>
    <DexterHero />
    <TrustedBy />
    <IntakeChatbotSection />
    <BidEvaluationSection />
    <VendorOnboardingSection />
    <DueDiligenceSection />
    <InvoiceMatchingSection />
    <IntegrationsSection />
    <TestimonialsSection />
    <TeamSection />
    <FinalCTASection />
    <Footer />
    </div>
  )
}

export default App