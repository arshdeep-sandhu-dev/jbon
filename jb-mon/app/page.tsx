import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import VibeStrip from "@/components/VibeStrip";
import About from "@/components/About";
import SignatureDishes from "@/components/SignatureDishes";
import FullMenu from "@/components/FullMenu";
import LateNightBanner from "@/components/LateNightBanner";
import HoursLocation from "@/components/HoursLocation";
import Testimonials from "@/components/Testimonials";
import CTABanner from "@/components/CTABanner";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <VibeStrip />
      <About />
      <SignatureDishes />
      <FullMenu />
      <LateNightBanner />
      <HoursLocation />
      <Testimonials />
      <CTABanner />
      <Footer />
    </>
  );
}
