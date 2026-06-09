import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import { HeroSection02 } from "@/components/ui/hero-02";
import AboutPHA from "@/components/sections/AboutPHA";
import WhyPHA from "@/components/sections/WhyPHA";
import Courses from "@/components/sections/Courses";
import ForWho from "@/components/sections/ForWho";
import Methodology from "@/components/sections/Methodology";
import FAQ from "@/components/sections/FAQ";
import CTAFinal from "@/components/sections/CTAFinal";
export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection02 />
        <AboutPHA />
        <WhyPHA />
        <Courses />
        <ForWho />
        <Methodology />
        <FAQ />
        <CTAFinal />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
