import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone, Mail, Instagram, MessageCircle } from "lucide-react";

const contactInfo = [
  { 
    icon: Phone, 
    label: "هاتف", 
    value: "0791036401",
    link: "tel:0791036401"
  },
  { 
    icon: Mail, 
    label: "بريد إلكتروني", 
    value: "Nafasshababy@gmail.com",
    link: "mailto:Nafasshababy@gmail.com"
  },
  { 
    icon: Instagram, 
    label: "إنستغرام", 
    value: "@nafas.shababi",
    link: "https://instagram.com/nafas.shababi"
  },
  { 
    icon: MessageCircle, 
    label: "واتساب", 
    value: "انضم للقروب",
    link: "https://chat.whatsapp.com/KrQQPuoQnsQAiUxlcgVUb5"
  },
];

export default function Contact() {
  return (
    <section className="py-20 px-4 relative">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12 space-y-4 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
            📞 تواصل معنا
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary via-accent to-secondary mx-auto rounded-full animate-shimmer" />
          <p className="text-xl text-foreground/80 font-medium">
            نحن هنا للإجابة على أسئلتك ومساعدتك
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {contactInfo.map((contact, index) => (
            <Card 
              key={index}
              className="glass-panel border-2 border-white/20 hover:border-accent/50 hover-scale transition-all group"
            >
              <CardContent className="p-6">
                <a 
                  href={contact.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4"
                >
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary via-accent to-secondary rounded-full blur-lg opacity-50 group-hover:opacity-80 transition-all" />
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-secondary to-accent flex items-center justify-center group-hover:scale-110 transition-transform relative animate-float">
                      <contact.icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div className="text-right flex-1">
                    <p className="text-sm text-foreground/60 mb-1">
                      {contact.label}
                    </p>
                    <p className="text-lg font-bold text-primary group-hover:text-accent transition-colors">
                      {contact.value}
                    </p>
                  </div>
                </a>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button 
            size="lg"
            variant="secondary"
            className="text-lg px-8 py-6 rounded-full animate-float"
            onClick={() => window.open('https://chat.whatsapp.com/KrQQPuoQnsQAiUxlcgVUb5', '_blank')}
          >
            <MessageCircle className="ml-2 h-5 w-5" />
            تواصل معنا عبر الواتساب
          </Button>
        </div>
      </div>
    </section>
  );
}
