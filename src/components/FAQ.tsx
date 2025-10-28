import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle } from "lucide-react";

const faqs = [
  {
    question: "كيف يقدر الشباب يشارك مع نَفَس شبابي؟",
    answer: "يمكنهم حضور الورش أونلاين أو المشاركة بالورش الوجاهية.",
  },
  {
    question: "كيف أقدر أكون متطوع أو مدرب؟",
    answer: "تواصل معنا على: 📱 0791036401",
  },
  {
    question: "هل الورش مجانية؟",
    answer: "نعم، جميع ورشات نَفَس شبابي مجانية وتقدم بشكل تطوعي.",
  },
  {
    question: "كيف أقدر أتابع أخبار الورش والفعاليات القادمة؟",
    answer: "تابعنا على إنستغرام @nafas.shababi أو انضم لقروب واتساب.",
  },
];

export default function FAQ() {
  return (
    <section className="py-20 px-4 relative">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12 space-y-4 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent flex items-center justify-center gap-3">
            <HelpCircle className="text-accent animate-pulse" />
            الأسئلة الشائعة
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary via-accent to-secondary mx-auto rounded-full animate-shimmer" />
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem 
              key={index} 
              value={`item-${index}`}
              className="glass-panel border-2 border-white/20 hover:border-accent/50 rounded-2xl px-6 transition-all hover-scale"
            >
              <AccordionTrigger className="text-lg font-bold text-primary hover:text-accent text-right">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-lg text-foreground/80 text-right">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
