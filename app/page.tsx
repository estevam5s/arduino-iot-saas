import Navbar from '@/components/landing/Navbar';
import { useAnimeScroll } from '@/hooks/use-anime';
import Hero from '@/components/landing/Hero';
import LogoWall from '@/components/landing/LogoWall';
import Benefits from '@/components/landing/Benefits';
import Features from '@/components/landing/Features';
import DashboardShowcase from '@/components/landing/DashboardShowcase';
import HowItWorks from '@/components/landing/HowItWorks';
import UseCases from '@/components/landing/UseCases';
import Integrations from '@/components/landing/Integrations';
import Stats from '@/components/landing/Stats';
import Testimonials from '@/components/landing/Testimonials';
import Pricing from '@/components/landing/Pricing';
import FAQ from '@/components/landing/FAQ';
import CTA from '@/components/landing/CTA';
import Footer from '@/components/landing/Footer';
import AnimeScrollProvider from '@/components/landing/AnimeScrollProvider';

export default function Home() {
  return (
    <>
      <Navbar />
      <AnimeScrollProvider />
      <main>
        <Hero />
        <LogoWall />
        <Benefits />
        <Features />
        <DashboardShowcase />
        <HowItWorks />
        <UseCases />
        <Integrations />
        <Stats />
        <Testimonials />
        <Pricing />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
