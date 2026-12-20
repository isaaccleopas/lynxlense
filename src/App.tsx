import Nav from './components/Nav';
import Hero from './components/Hero';
import TrustBand from './components/TrustBand';
import WorkGrid from './components/WorkGrid';
import Services from './components/Services';
import About from './components/About';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import AnimatedBackground from './components/AnimatedBackground';
import WhatsAppButton from './components/WhatsAppButton';
import MobileActionBar from './components/MobileActionBar';

/** Page composition — sections are added stage by stage. */
export default function App() {
  return (
    <div className="min-h-screen bg-bg font-body text-ink">
      <AnimatedBackground />
      <div className="relative z-10">
        <Nav />
        <main className="pb-20 sm:pb-0">
        <Hero />
        <TrustBand />
        <WorkGrid />
        <Services />
        <About />
        <Testimonials />
        <Contact />
        </main>
      </div>
      <WhatsAppButton />
      <MobileActionBar />
    </div>
  );
}
