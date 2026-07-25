import Navbar from "@/components/landing/shared/Navbar";
import HeroSection from "@/components/landing/hero/HeroSection";
import WorkflowSection from "@/components/landing/workflow/WorkflowSection";
import CapabilitiesSection from "@/components/landing/capabilities/CapabilitiesSection";
import CtaSection from "@/components/landing/cta/CtaSection";
import Footer from "@/components/landing/shared/Footer";



export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f1efe7] text-[#111111]">
      <div
        className="pointer-events-none fixed inset-0 opacity-[0.38]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(17,17,17,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(17,17,17,0.06) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />

      <div className="relative">
        <Navbar />

        <HeroSection />

        <WorkflowSection />

        <CapabilitiesSection />

        <CtaSection />

        <Footer />

        
      </div>
    </main>
  );
}
