import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";
import logo from "@/assets/nafas-logo.jpeg";

export default function Hero() {
  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative px-4 pt-16">
      <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in">
        <div className="relative inline-block animate-float">
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-accent to-secondary rounded-full blur-3xl opacity-30 animate-pulse" />
          <img 
            src={logo} 
            alt="نَفَس شبابي" 
            className="w-48 h-48 mx-auto object-contain relative z-10 animate-scale-in glass-panel rounded-full p-4"
          />
        </div>
        
        <div className="space-y-4 glass-panel rounded-3xl p-8 md:p-12">
          <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent animate-shimmer bg-[length:200%_auto]">
            نَفَس شبابي 🌿
          </h1>
          <p className="text-xl md:text-2xl text-foreground/90 max-w-2xl mx-auto leading-relaxed font-medium">
            مبادرة شبابية من القلب للقلب، مساحة للشباب يتشاركوا ويتعلموا ويدعموا بعض
          </p>
        </div>

        <Button 
          onClick={scrollToAbout}
          size="lg"
          className="glass-panel hover:glass-card text-primary hover:text-accent border-2 border-accent/50 hover:border-accent shadow-lg hover:shadow-2xl transition-all hover-scale text-lg px-8 py-6 rounded-full backdrop-blur-xl"
        >
          اعرف أكثر عن نَفَس شبابي
          <ArrowDown className="mr-2 h-5 w-5 animate-bounce" />
        </Button>
      </div>
    </section>
  );
}
