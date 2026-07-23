import LoadingScreen from '@/components/ui/LoadingScreen';
import Hero from '@/sections/hero/Hero';
import FeaturedCars from '@/sections/featured-cars/FeaturedCars';
import Technology from '@/sections/technology/Technology';
import Performance from '@/sections/performance/Performance';
import Gallery from '@/sections/gallery/Gallery';
import About from '@/sections/about/About';
import Contact from '@/sections/contact/Contact';

export default function Home() {
  return (
    <div className="min-h-screen bg-black overflow-hidden">
      {/* High-Fashion Initial Loading Screen */}
      <LoadingScreen />

      {/* Hero section */}
      <Hero />
      
      {/* Main content sections */}
      <section className="relative z-10">
        <FeaturedCars />
        <Technology />
        <Performance />
        <Gallery />
        <About />
        <Contact />
      </section>
    </div>
  );
}

