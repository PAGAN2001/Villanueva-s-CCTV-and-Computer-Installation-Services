import { useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { CredentialsSection } from './components/CredentialsSection';
import { DeploymentsSection } from './components/DeploymentsSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ServicePortfolio } from './components/ServicePortfolio';
import type { ServiceOffering } from './data/businessData';

export default function App() {
  const [selectedService, setSelectedService] = useState<ServiceOffering | null>(null);

  const scrollToContact = () => {
    const target = document.getElementById('contact');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectServiceForQuote = (service: ServiceOffering) => {
    setSelectedService(service);
    scrollToContact();
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar onRequestSurvey={scrollToContact} />
      <main>
        <HeroSection onRequestSurvey={scrollToContact} />
        <ServicePortfolio onSelectServiceForQuote={handleSelectServiceForQuote} />
        <DeploymentsSection />
        <CredentialsSection />
        <ContactSection
          selectedService={selectedService}
          onClearSelectedService={() => setSelectedService(null)}
        />
      </main>
      <Footer />
    </div>
  );
}
