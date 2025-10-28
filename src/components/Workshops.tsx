import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap } from "lucide-react";

const workshops = [
  { icon: "🧠", title: "الصحة النفسية" },
  { icon: "🤝", title: "العلاقة بين الصحة النفسية والجسدية" },
  { icon: "📱", title: "تأثير السوشال ميديا على صحتنا النفسية" },
  { icon: "🌈", title: "رحلة لفهم التوحّد" },
  { icon: "🐾", title: "الحيوانات الأليفة وصحتنا النفسية" },
  { icon: "💔", title: "الصدمات النفسية" },
  { icon: "✨", title: "رحلة مع نَفَس شبابي" },
  { icon: "💬", title: "تعرفوا علينا – مبادرة نَفَس شبابي" },
  { icon: "🔍", title: "الفرق بين الغَزَلِة والتوحّد" },
  { icon: "🥗", title: "التغذية والصحة النفسية" },
  { icon: "💡", title: "الذكاء العاطفي" },
];

export default function Workshops() {
  return (
    <section className="py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 space-y-4 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent flex items-center justify-center gap-3">
            <GraduationCap className="text-accent animate-pulse" />
            ورشات نَفَس شبابي
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary via-accent to-secondary mx-auto rounded-full animate-shimmer" />
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {workshops.map((workshop, index) => (
            <Card 
              key={index}
              className="glass-card border-2 border-white/10 hover:glass-panel hover:border-accent/50 hover-scale transition-all cursor-pointer group"
            >
              <CardContent className="p-6 text-center space-y-3">
                <div className="text-4xl group-hover:scale-125 transition-transform animate-bounce-slow">
                  {workshop.icon}
                </div>
                <h3 className="text-lg font-bold text-primary leading-relaxed">
                  {workshop.title}
                </h3>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
