import Navigation from '@/components/sections/Navigation';
import HeroSection from '@/components/sections/HeroSection';
import ServicesStrip from '@/components/sections/ServicesStrip';
import PropertyListings from '@/components/sections/PropertyListings';
import FeaturesSection from '@/components/sections/FeaturesSection';
import MarketInsightsSection from '@/components/sections/MarketInsightsSection';
import AboutSection from '@/components/sections/AboutSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import BlogSection from '@/components/sections/BlogSection';
import ContactSection from '@/components/sections/ContactSection';
import Footer from '@/components/sections/Footer';
import ScrollProgress from '@/components/shared/ScrollProgress';
import ServicesSection from '@/components/sections/ServicesSection';

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Navigation />
      <main>
        <HeroSection />
        <ServicesStrip />
        <PropertyListings />
        <FeaturesSection />
        <MarketInsightsSection />
        <AboutSection />
        <ServicesSection />
        <TestimonialsSection />
        <BlogSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
