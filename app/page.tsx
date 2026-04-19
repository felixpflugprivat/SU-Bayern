import Hero from "@/components/Hero";
import BentoGrid, { CTASection, ThemenSection } from "@/components/BentoGrid";

export default function Home() {
  return (
    <>
      <Hero />
      <BentoGrid />
      <ThemenSection />
      <CTASection />
    </>
  );
}
