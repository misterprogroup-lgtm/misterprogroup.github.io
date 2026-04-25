import { cn } from "@/lib/utils";

const motifMap: Record<string, string> = {
  percussions:
    "radial-gradient(circle at 18% 24%, rgba(255,255,255,0.25) 0, rgba(255,255,255,0.25) 6px, transparent 7px), radial-gradient(circle at 72% 65%, rgba(255,255,255,0.16) 0, rgba(255,255,255,0.16) 9px, transparent 10px)",
  tissage:
    "repeating-linear-gradient(90deg, rgba(255,255,255,0.11) 0, rgba(255,255,255,0.11) 8px, transparent 8px, transparent 20px), repeating-linear-gradient(0deg, rgba(255,255,255,0.08) 0, rgba(255,255,255,0.08) 8px, transparent 8px, transparent 20px)",
  etoiles:
    "radial-gradient(circle at 20% 30%, rgba(255,255,255,0.22) 0, rgba(255,255,255,0.22) 2px, transparent 3px), radial-gradient(circle at 70% 20%, rgba(255,255,255,0.22) 0, rgba(255,255,255,0.22) 2px, transparent 3px), radial-gradient(circle at 60% 74%, rgba(255,255,255,0.18) 0, rgba(255,255,255,0.18) 3px, transparent 4px)",
  rayons:
    "repeating-linear-gradient(135deg, rgba(255,255,255,0.12) 0, rgba(255,255,255,0.12) 10px, transparent 10px, transparent 22px)",
  chevrons:
    "repeating-linear-gradient(45deg, rgba(255,255,255,0.12) 0, rgba(255,255,255,0.12) 6px, transparent 6px, transparent 20px), repeating-linear-gradient(-45deg, rgba(255,255,255,0.08) 0, rgba(255,255,255,0.08) 6px, transparent 6px, transparent 20px)",
  spirales:
    "radial-gradient(circle at center, rgba(255,255,255,0.12) 0, rgba(255,255,255,0.12) 10px, transparent 11px), radial-gradient(circle at center, rgba(255,255,255,0.08) 0, rgba(255,255,255,0.08) 24px, transparent 25px)",
  arcades:
    "repeating-radial-gradient(circle at 50% 100%, rgba(255,255,255,0.14) 0, rgba(255,255,255,0.14) 10px, transparent 10px, transparent 26px)",
  vagues:
    "repeating-radial-gradient(circle at 0 50%, rgba(255,255,255,0.12) 0, rgba(255,255,255,0.12) 10px, transparent 10px, transparent 22px)",
  traits:
    "repeating-linear-gradient(90deg, rgba(255,255,255,0.12) 0, rgba(255,255,255,0.12) 2px, transparent 2px, transparent 14px)"
};

export function CoverArt({
  title,
  subtitle,
  mood,
  className
}: {
  title: string;
  subtitle: string;
  mood: {
    from: string;
    to: string;
    accent: string;
    motif: string;
  };
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[1.6rem] border border-white/10 p-5 text-white shadow-[0_20px_50px_rgba(0,0,0,0.28)]",
        className
      )}
      style={{
        backgroundImage: `${motifMap[mood.motif] || motifMap.traits}, linear-gradient(135deg, ${mood.from}, ${mood.to})`
      }}
    >
      <div
        className="hero-orb animate-pulse-soft h-28 w-28"
        style={{ top: "-12px", right: "-8px", background: `${mood.accent}40` }}
      />
      <div className="hero-orb h-20 w-20" style={{ bottom: "-10px", left: "-12px", background: `${mood.accent}22` }} />
      <div className="relative z-10 flex h-full flex-col justify-between">
        <div className="text-[11px] uppercase tracking-[0.34em] text-white/72">NgowaMix</div>
        <div>
          <p className="display-font text-2xl font-semibold leading-tight">{title}</p>
          <p className="mt-2 max-w-[18ch] text-sm text-white/80">{subtitle}</p>
        </div>
      </div>
    </div>
  );
}
