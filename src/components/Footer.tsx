import logo from "@/assets/nafas-logo.jpeg";

export default function Footer() {
  return (
    <footer className="py-12 px-4 glass-panel border-t-2 border-white/20 backdrop-blur-xl">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary via-accent to-secondary rounded-full blur-xl opacity-40" />
              <img 
                src={logo} 
                alt="نَفَس شبابي" 
                className="w-16 h-16 object-contain relative animate-float"
              />
            </div>
            <div className="text-right">
              <h3 className="text-xl font-bold bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">نَفَس شبابي</h3>
              <p className="text-sm text-foreground/70">مبادرة شبابية من القلب للقلب</p>
            </div>
          </div>
          
          <div className="text-center md:text-left space-y-1">
            <p className="text-sm text-foreground/70">
              © 2025 نَفَس شبابي. جميع الحقوق محفوظة.
            </p>
            <p className="text-xs text-foreground/60">
              صُنع بواسطة فريق نَفَس شبابي
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
