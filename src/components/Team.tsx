import { Card, CardContent } from "@/components/ui/card";
import { Users, ChevronDown } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const teamMembers = [
  { 
    name: "أحمد الصباغ", 
    role: "مؤسس ومسؤول المبادرة",
    bio: "مرشد نفسي وتربوي مهتم بتمكين الشباب وتعزيز الوعي الذاتي والرفاه النفسي. بشوف إن كل شخص لديه القدرة يغيّر حياته لما يفهم نفسه ويعرف كيف يتعامل مع مشاعره وتفكيره.\n\nأسست مبادرة نَفَس شبابي لتكون مساحة تجمع الشباب على التعلم، المشاركة، والدعم المتبادل، بعيد عن الأحكام وبأسلوب بسيط وقريب من الواقع.\n\nإلى جانب المجال النفسي، عندي شغف كبير في التصميم والمجال التقني، وبحب أدمج التكنولوجيا مع التدريب والعمل المجتمعي—سواء من خلال تصميم محتوى بصري، مواقع إلكترونية، أو أفكار تفاعلية — لأن التكنولوجيا اليوم جزء من حياة كل شاب وبتساعدنا نوصل رسائلنا بطريقة أقرب وأسهل.\n\nأنا مؤمن إن التغيير مش خطوة واحدة… هو رحلة مستمرة.\nبدأت من نفسي، وبحاول أساعد غيري يبدأ."
  },
  { 
    name: "نورس المومني", 
    role: "نائب رئيس",
    bio: "العمر 23 مرشد نفسي حاصل على العديد من الدورات منها ال ABA تحليل السلوك والصدمات النفسيه مهتم في مجال التدريب والتوعيه بالصحه والاضطرابات النفسية الهدف عندي كل المجتمع انه الاضطراب النفسي مش ضعف"
  },
  { 
    name: "أماني بطوش", 
    role: "عضو إداري / هندسة برمجيات",
    bio: "متخصصة بتصميم وتطوير المواقع الإلكترونية وتطبيقات الأندرويد. اشتغلت وتدربت على أدوات اختبار البرمجيات مثل Postman وFiddler وGhost Inspector، وعندي خبرة بمجال QA وضمان الجودة طورت مشاريع ويب وتطبيقات بسيطة خلال دراستي، واشتغلت على تحسين تجربة المستخدم والتصميم الإبداعي.\nمهتمة بتقديم ورشات تدريبية في مجال البرمجة والتقنية، وبحب أشارك معرفتي مع غيري وأشجع الشباب على دخول هذا المجال. طموحة، بحب التطور المستمر والعمل بروح الفريق حتى أترك بصمة حقيقية في مجالي."
  },
  { 
    name: "مرح القضاة", 
    role: "عضو إداري / صيدلة",
    bio: "عمري ١٩ سنة طالبة صيدلة سنة ثانيه بجامعة العلوم والتكنولوجيا سنه ثانيه بتقدير ممتاز بفضل شغفي الكبير بتخصصي واهتمامي\nأنا ايضاً عضو في فريق فارمسجي ،وبتحمّس دايمًا للمشاركة بالمبادرات والمشاريع اللي بتدمج بين العلم والعمل التطوعي والاهتمام بالشباب\nبحب أطور نفسي باستمرار، سواء من خلال العمل الجماعي أو حضور الورشات والأنشطة الجامعية\nوبآمن إن التميز بالمسؤولية والإبداع"
  },
  { 
    name: "فاطمة القضاة", 
    role: "عضو إداري / تكنولوجيا معلومات الاعمال"
  },
  { 
    name: "ياسمين المومني", 
    role: "عضو إداري / ماجستير علم نفس تربوي",
    bio: "باحثة في علم النفس التربوي\nمعلمة و أخصائية تربوية ونفسية\nرائدة أعمال وسفيرة سابقة في مؤسسة إنجاز\nمتطوعة في المراكز الشبابية و مُشاركة مجتمعية في مؤسسات التعليم\nوهاوية الاعمال الفنية بأشكالها.\nرسالتي أن لا تكف عن العطاء ولو جفت عروقك."
  },
];

export default function Team() {
  return (
    <section className="py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 space-y-4 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent flex items-center justify-center gap-3">
            <Users className="text-accent animate-pulse" />
            فريقنا
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary via-accent to-secondary mx-auto rounded-full animate-shimmer" />
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {teamMembers.map((member, index) => (
            <Card 
              key={index}
              className="glass-panel border-2 border-white/20 hover:border-accent/50 transition-all group overflow-hidden"
            >
              <CardContent className="p-6 space-y-2">
                <div className="text-center space-y-2">
                  <div className="relative inline-block mb-4">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary via-accent to-secondary rounded-full blur-xl opacity-50 group-hover:opacity-70 transition-all" />
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-secondary to-accent flex items-center justify-center relative animate-float">
                      <Users className="w-10 h-10 text-white" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-primary">
                    {member.name}
                  </h3>
                  <p className="text-foreground/70 text-sm">
                    {member.role}
                  </p>
                </div>
                
                {member.bio && (
                  <Accordion type="single" collapsible className="w-full mt-2">
                    <AccordionItem value="bio" className="border-none">
                      <AccordionTrigger className="flex justify-center items-center py-2 hover:no-underline group [&[data-state=open]>svg]:rotate-180">
                        <ChevronDown className="h-5 w-5 text-accent transition-transform duration-300" />
                      </AccordionTrigger>
                      <AccordionContent className="text-foreground/80 text-sm text-right leading-relaxed whitespace-pre-line pt-2">
                        {member.bio}
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
