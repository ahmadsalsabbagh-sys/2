import Water3DBackground from "@/components/Water3DBackground";
import NewsTicker from "@/components/NewsTicker";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Activities from "@/components/Activities";
import Workshops from "@/components/Workshops";
import Team from "@/components/Team";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="relative min-h-screen" dir="rtl">
      <Water3DBackground />
      <NewsTicker />
      <main className="relative z-10">
        <Hero />
        <About />
        <Activities />
        <Workshops />
        <Team />
        <FAQ />
        <Contact />
        <Footer />
      </main>
    </div>
  );
};

export default Index;
