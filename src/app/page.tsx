import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import Hero from "@/components/sections/Hero";
import Courses from "@/components/sections/Courses";
import Talleres from "@/components/sections/Talleres";
import Seminarios from "@/components/sections/Seminarios";
import Methodology from "@/components/sections/Methodology";
import Mentor from "@/components/sections/Mentor";
import CTAFinal from "@/components/sections/CTAFinal";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Courses />
        <Seminarios />
        <Talleres />
        <Mentor />
        <Methodology />
        <CTAFinal />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
