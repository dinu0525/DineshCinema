export function AnimatedGradient() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-emerald-highlight/5 animate-gradient" />
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background: `
            radial-gradient(circle at 20% 50%, hsl(var(--primary)) 0%, transparent 50%),
            radial-gradient(circle at 80% 80%, hsl(var(--emerald-highlight)) 0%, transparent 50%),
            radial-gradient(circle at 40% 20%, hsl(var(--primary)) 0%, transparent 50%)
          `,
          animation: "gradient-shift 15s ease infinite",
        }}
      />
      <style>{`
        @keyframes gradient-shift {
          0%, 100% { opacity: 0.3; transform: scale(1) rotate(0deg); }
          50% { opacity: 0.5; transform: scale(1.1) rotate(5deg); }
        }
      `}</style>
    </div>
  );
}
