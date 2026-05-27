import Loader from '@/components/Loader';
import CustomCursor from '@/components/CustomCursor';
import SmoothScroll from '@/components/SmoothScroll';
import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import Ticker from '@/components/Ticker';
import About from '@/components/About';
import Services from '@/components/Services';
import Work from '@/components/Work';
import Clients from '@/components/Clients';
import Process from '@/components/Process';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';
import RevealEffects from '@/components/RevealEffects';

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Loader />
      <CustomCursor />
      <div className="noise" />
      <Nav />
      <main>
        <Hero />
        <Ticker />
        <Work />
        <Services />
        <About />
        <Clients />
        <Process />
        <CTA />
      </main>
      <Footer />
      <RevealEffects />
    </>
  );
}
