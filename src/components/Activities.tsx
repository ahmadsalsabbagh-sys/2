import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, Sparkles } from "lucide-react";

const activities = [
  "ورشات توعوية عن الصحة النفسية والمهارات الحياتية",
  "فعاليات ودورات عن التغذية، إدارة الغضب، والذكاء العاطفي",
  "بناء شبكة دعم شبابية من خلال منصة نحن ومؤسسات محلية",
  "تعاون مع مختصين لتقديم محتوى ودعم فعّال للشباب",
  "تدريبات خاصة بالتصاميم والإبداع",
  "ورشات وتدريبات متنوعة",
];

export default function Activities() {
  return (
    <section className="py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 space-y-4 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent flex items-center justify-center gap-3">
            <Sparkles className="text-accent animate-pulse" />
            شو عملنا لليوم
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary via-accent to-secondary mx-auto rounded-full animate-shimmer" />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {activities.map((activity, index) => (
            <Card 
              key={index}
              className="glass-panel border-2 border-white/20 hover:border-accent/50 hover-scale transition-all cursor-pointer group"
            >
              <CardContent className="p-6 flex items-start gap-4">
                <div className="relative">
                  <div className="absolute inset-0 bg-accent/30 rounded-full blur-lg group-hover:blur-xl transition-all" />
                  <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0 mt-1 relative animate-pulse" />
                </div>
                <p className="text-lg text-foreground/90 leading-relaxed font-medium">
                  {activity}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
