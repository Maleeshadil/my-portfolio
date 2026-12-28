import { Navigation } from "./components/sections/Navigation";
import { Hero } from "./components/sections/Hero";
import { About } from "./components/sections/About";
import { SkillsSection } from "./components/sections/SkillsSection";
import { Portfolio } from "./components/sections/Portfolio";
import { Certifications } from "./components/sections/Certifications";
import { Badges } from "./components/sections/Badges";
import { Contact } from "./components/sections/Contact";
import { Footer } from "./components/sections/Footer";
import { ParticleBackground } from "./components/ui/ParticleBackground";
import { ScrollToTop } from "./components/ui/ScrollToTop";
import "./App.css";

function App() {
  return (
    <div className="min-h-[100dvh] bg-[#060913] text-slate-100 relative selection:bg-blue-500/30">
      {/* Subtle ambient background grid & radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-15%,rgba(59,130,246,0.16),transparent)]"
      />
      <ParticleBackground />

      <div className="relative z-10 flex flex-col min-h-[100dvh]">
        <Navigation />
        <main className="flex-1">
          <Hero />
          <About />
          <SkillsSection />
          <Portfolio />
          <Certifications />
          <Badges />
          <Contact />
        </main>
        <Footer />
      </div>
      <ScrollToTop />
    </div>
  );
}

export default App;
