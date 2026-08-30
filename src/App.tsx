import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { WorkflowSection } from "./components/WorkflowSection";
import { InteractiveDemo } from "./components/InteractiveDemo";
import { SecuritySection } from "./components/SecuritySection";
import { ArchitectureSection } from "./components/ArchitectureSection";
import { SkillsSection } from "./components/SkillsSection";
import { FaqSection } from "./components/FaqSection";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 selection:bg-[#158F93]/30 selection:text-[#38bdf8] overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <WorkflowSection />
        <InteractiveDemo />
        <SecuritySection />
        <ArchitectureSection />
        <SkillsSection />
        <FaqSection />
      </main>
      <Footer />
    </div>
  );
}
