import Hero from '../components/Hero';
import BenefitsCarousel from '../components/BenefitsCarousel';
import RegistrationGuide from '../components/RegistrationGuide';
import CalculatorSection from '../components/CalculatorSection';
import FinalCTA from '../components/FinalCTA';
import Footer from '../components/Footer';
import StickyCTA from '../components/StickyCTA';

export default function HomePage() {
  return (
    <>
      <main>
        <Hero />
        <BenefitsCarousel />
        <RegistrationGuide />
        <CalculatorSection />
        <FinalCTA />
      </main>
      <Footer />
      <StickyCTA />
    </>
  );
}
