import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Features } from "./components/Features";
import { HowItWorks } from "./components/HowItWorks";
import { Stats } from "./components/Stats";
import { CTA } from "./components/CTA";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen relative">
      {/* Subtle background pattern inspired by your hand-drawn concept */}
      <div className="fixed inset-0 opacity-5 pointer-events-none">
        <svg width="100%" height="100%" viewBox="0 0 800 600" fill="none">
          <circle cx="100" cy="100" r="40" stroke="#FFD700" strokeWidth="2" fill="none" strokeDasharray="3,2"/>
          <circle cx="700" cy="150" r="30" stroke="#87CEEB" strokeWidth="2" fill="none" strokeDasharray="4,2"/>
          <circle cx="150" cy="500" r="35" stroke="#FFD700" strokeWidth="2" fill="none" strokeDasharray="5,3"/>
          <circle cx="650" cy="450" r="25" stroke="#87CEEB" strokeWidth="2" fill="none" strokeDasharray="3,2"/>
          <path d="M50 300 Q400 250, 750 300 Q400 350, 50 300" stroke="#FFD700" strokeWidth="1" fill="none" strokeDasharray="2,3"/>
          <path d="M100 200 Q300 150, 500 200 Q300 250, 100 200" stroke="#87CEEB" strokeWidth="1" fill="none" strokeDasharray="3,2"/>
        </svg>
      </div>
      
      <Header />
      <main className="pt-16 relative">
        <Hero />
        <Features />
        <HowItWorks />
        <Stats />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}