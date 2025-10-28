import { Card, CardContent } from "@/components/ui/card";
import { Heart, Target, Users } from "lucide-react";
import { Sparkles } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 space-y-4 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent flex items-center justify-center gap-3">
            <Sparkles className="text-accent animate-pulse" />
            من نحن
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary via-accent to-secondary mx-auto rounded-full animate-shimmer" />
        </div>

        <Card className="glass-panel border-2 border-white/30 hover:border-accent/50 transition-all hover-scale">
          <CardContent className="p-8 md:p-12 space-y-6">
            <p className="text-lg md:text-xl text-foreground/90 leading-relaxed text-center font-medium">
              منؤمن إنّ التغيير بيبدأ من وعي صغير وبيكبر مع المشاركة. هدفنا نخلق مساحة آمنة للشباب بالأردن، نساعدهم يطوّروا مهاراتهم، وندعمهم يحققوا توازن نفسي واجتماعي وصحي.
            </p>
            
            <div className="grid md:grid-cols-3 gap-6 mt-8">
              <div className="text-center p-6 rounded-2xl glass-card hover:glass-panel transition-all hover-scale group">
                <div className="relative inline-block">
                  <div className="absolute inset-0 bg-accent/30 rounded-full blur-xl group-hover:blur-2xl transition-all" />
                  <Heart className="w-12 h-12 mx-auto mb-4 text-accent relative animate-pulse" />
                </div>
                <h3 className="font-bold text-lg text-primary mb-2">دعم نفسي</h3>
                <p className="text-foreground/70">بيئة آمنة للمشاركة والتعبير</p>
              </div>
              
              <div className="text-center p-6 rounded-2xl glass-card hover:glass-panel transition-all hover-scale group">
                <div className="relative inline-block">
                  <div className="absolute inset-0 bg-secondary/30 rounded-full blur-xl group-hover:blur-2xl transition-all" />
                  <Users className="w-12 h-12 mx-auto mb-4 text-secondary relative animate-float" />
                </div>
                <h3 className="font-bold text-lg text-primary mb-2">مجتمع شبابي</h3>
                <p className="text-foreground/70">شبكة واسعة من الشباب المتفاعلين</p>
              </div>
              
              <div className="text-center p-6 rounded-2xl glass-card hover:glass-panel transition-all hover-scale group">
                <div className="relative inline-block">
                  <div className="absolute inset-0 bg-primary/30 rounded-full blur-xl group-hover:blur-2xl transition-all" />
                  <Target className="w-12 h-12 mx-auto mb-4 text-primary relative animate-bounce-slow" />
                </div>
                <h3 className="font-bold text-lg text-primary mb-2">تطوير مهارات</h3>
                <p className="text-foreground/70">ورش تدريبية لتطوير الذات</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
