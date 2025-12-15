import Hero from "@/components/home/Hero";
import Manifesto from "@/components/home/Manifesto";
import PrismSection from "@/components/home/PrismSection";
import WhyUs from "@/components/home/WhyUs";
import SocialProof from "@/components/home/SocialProof";
import BlogSection from "@/components/home/BlogSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-deep-charcoal text-white selection:bg-neon-lime selection:text-black">
      <Hero />
      <Manifesto />
      <PrismSection />
      <WhyUs />
      <SocialProof />
      <BlogSection />
    </main>
  );
}
