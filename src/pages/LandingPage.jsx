import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Hero from '../sections/Hero'
import ProblemStatement from '../sections/ProblemStatement'
import DigitalTwinExplainer from '../sections/DigitalTwinExplainer'
import AgentsEcosystem from '../sections/AgentsEcosystem'
import HowItWorks from '../sections/HowItWorks'
import LiveDemo from '../sections/LiveDemo'
import ImpactStats from '../sections/ImpactStats'
import Technology from '../sections/Technology'
import CTASection from '../sections/CTASection'
import AetherArchitects from '../sections/AetherArchitects'

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ProblemStatement />
        <DigitalTwinExplainer />
        <AgentsEcosystem />
        <HowItWorks />
        <LiveDemo />
        <ImpactStats />
        <Technology />
        <AetherArchitects />
        <CTASection />
      </main>
      <Footer />
    </>
  )
}

