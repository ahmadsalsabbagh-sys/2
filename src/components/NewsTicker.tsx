export default function NewsTicker() {
  const news = [
    "🌟 ورشة جديدة عن الصحة النفسية قريباً",
    "💪 انضم لمجتمع نَفَس شبابي اليوم",
    "🎓 ورشات مجانية للشباب",
    "🤝 بناء مساحة آمنة للدعم والتطوير",
    "✨ نحن هنا من القلب للقلب",
  ];

  return (
    <div className="fixed top-0 left-0 right-0 z-50 glass-panel py-2 overflow-hidden border-b-2 border-accent/30">
      <div className="animate-ticker whitespace-nowrap">
        <span className="inline-flex gap-8 text-sm md:text-base font-medium text-primary">
          {[...news, ...news, ...news].map((item, i) => (
            <span key={i} className="inline-flex items-center gap-2">
              {item}
              <span className="text-accent">•</span>
            </span>
          ))}
        </span>
      </div>
    </div>
  );
}
