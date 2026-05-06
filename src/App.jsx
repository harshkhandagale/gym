import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import Gallery from './components/Gallery';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import CTASection from './components/CTASection';
import Footer from './components/Footer';
import Loader from './components/Loader';
import ScrollTop from './components/ScrollTop';

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // brief intro loader for premium feel
    const t = setTimeout(() => setLoading(false), 1100);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <Loader visible={loading} />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <WhyChooseUs />
        <Gallery />
        <Pricing />
        <Testimonials />
        <CTASection />
      </main>
      <Footer />
      <ScrollTop />
    </>
  );
}
