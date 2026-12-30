import { useEffect } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { DemoRibbon } from './components/DemoRibbon';
import { FacilitiesSection } from './components/FacilitiesSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProgramsSection } from './components/ProgramsSection';
import { RegistrationSection } from './components/RegistrationSection';
import { ACTIVE_PACKAGE } from './config/site';

export default function App() {
  useEffect(() => {
    document.documentElement.dataset.theme = ACTIVE_PACKAGE;
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-background text-text">
      <DemoRibbon />
      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <ProgramsSection />
        <FacilitiesSection />
        <RegistrationSection />
        <ContactSection />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
