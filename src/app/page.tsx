import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import WhyPharmavet from "@/components/sections/WhyPharmavet";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Grooming from "@/components/sections/Grooming";
import Plans from "@/components/sections/Plans";
import Gallery from "@/components/sections/Gallery";
import Testimonials from "@/components/sections/Testimonials";
import PetAgeCalculator from "@/components/sections/PetAgeCalculator";
import Blog from "@/components/sections/Blog";
import Promotions from "@/components/sections/Promotions";
import FAQ from "@/components/sections/FAQ";
import Contact from "@/components/sections/Contact";
import WhatsAppButton from "@/components/ui/WhatsAppButton";

export default function Home() {
  return (
    <main className="relative">
      <Header />
      <Hero />
      <WhyPharmavet />
      <About />
      <Services />
      <Grooming />
      <Plans />
      <Gallery />
      <Testimonials />
      <PetAgeCalculator />
      <Promotions />
      <Blog />
      <FAQ />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
