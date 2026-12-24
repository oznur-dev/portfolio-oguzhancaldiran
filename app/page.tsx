import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { Portfolio } from "@/components/Portfolio";
import { Contact } from "@/components/Contact";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Faq } from "@/components/Faq";
import { StructuredData } from "@/components/StructuredData";

export default function Home() {
  return (
    <main className="relative">
      <StructuredData />
      <Navigation />
      <Hero />
      <About />
      <Services />
      <Portfolio />
      <Faq />
      <Contact />
      <Footer />
    </main>
  );
}
