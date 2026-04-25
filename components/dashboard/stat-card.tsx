import { cn } from "@/lib/utils";

export function StatCard({
  label,
  value,
  accent = false
}: {
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div className={cn("rounded-[1.5rem] border p-5", accent ? "border-amber-300/35 bg-amber-200/8" : "border-white/10 bg-white/5")}>
      <p className="text-xs uppercase tracking-[0.28em] text-orange-200/70">{label}</p>
      <p className="mt-3 display-font text-3xl font-semibold text-white">{value}</p>
    </div>
  );
}
