import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Ecosystem from "@/components/Ecosystem";
import OSOffice from "@/components/OSOffice";
import IndustryModules from "@/components/IndustryModules";
import Stats from "@/components/Stats";
import ContactForm from "@/components/ContactForm";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-clip bg-ink-950">
      {/* Global ambient background */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-grid-fade opacity-60" />
        <div className="absolute left-1/2 top-[-10%] h-[60vh] w-[80vw] -translate-x-1/2 bg-aurora blur-3xl animate-aurora-shift" />
        <div className="absolute right-[-10%] top-1/3 h-[50vh] w-[50vw] bg-aurora-2 blur-3xl animate-aurora-shift" />
        <div className="absolute inset-0 noise opacity-[0.35] mix-blend-overlay" />
      </div>

      <Nav />
      <Hero />
      <Stats />
      <Ecosystem />
      <OSOffice />
      <IndustryModules />
      <ContactForm />
      <FinalCTA />
      <Footer />
    </main>
  );
}
