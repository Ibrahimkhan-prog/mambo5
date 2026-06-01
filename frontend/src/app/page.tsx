import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/home/HeroSection';
import FeaturedItems from '@/components/home/FeaturedItems';
import CategoryGrid from '@/components/home/CategoryGrid';
import Testimonials from '@/components/home/Testimonials';
import WhyUs from '@/components/home/WhyUs';
import CTABanner from '@/components/home/CTABanner';
import LocationSection from '@/components/home/LocationSection';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <CategoryGrid />
        <FeaturedItems />
        <WhyUs />
        <Testimonials />
        <CTABanner />
        <LocationSection />
      </main>
      <Footer />
    </>
  );
}
