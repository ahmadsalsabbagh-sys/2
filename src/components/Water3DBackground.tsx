export default function Water3DBackground() {
  return (
    <div className="fixed inset-0 -z-10 bg-gradient-to-br from-background via-primary/5 to-accent/10">
      {/* Animated gradient orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse delay-700" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-secondary/10 rounded-full blur-3xl animate-pulse delay-1000" />
      
      {/* Decorative patterns */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 right-1/4 w-2 h-2 bg-primary rounded-full animate-ping" />
        <div className="absolute bottom-1/3 left-1/3 w-2 h-2 bg-accent rounded-full animate-ping delay-500" />
        <div className="absolute top-2/3 right-1/2 w-2 h-2 bg-secondary rounded-full animate-ping delay-1000" />
      </div>
      
      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/30 to-background/60 pointer-events-none" />
    </div>
  );
}
