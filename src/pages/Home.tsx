import PromoBanner from '../components/PromoBanner';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Steps from '../components/Steps';
import Courses from '../components/Courses';
import Features from '../components/Features';
import Testimonials from '../components/Testimonials';
import Footer from '../components/Footer';
import FloatingWhatsApp from '../components/FloatingWhatsApp';
import DynamicScripts from '../components/DynamicScripts';

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/30 selection:text-primary">
      <DynamicScripts />
      <PromoBanner />
      <Header />
      <main>
        <Hero />
        <Steps />
        <Courses />
        <Features />
        <Testimonials />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
