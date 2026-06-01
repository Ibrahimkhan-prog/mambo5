'use client';
import HeroSection from '@/components/home/HeroSection';
import FeaturedItems from '@/components/home/FeaturedItems';
import CategoryGrid from '@/components/home/CategoryGrid';
import CTABanner from '@/components/home/CTABanner';
import Testimonials from '@/components/home/Testimonials';
import WhyUs from '@/components/home/WhyUs';
import LocationSection from '@/components/home/LocationSection';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <CategoryGrid />
      <FeaturedItems />
      <WhyUs />
      <Testimonials />
      <CTABanner />
      <LocationSection />
      <Footer />
    </>
  );
}
