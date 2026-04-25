import { cn } from "@/lib/utils";

export function BrandMark({
  compact = false,
  className
}: {
  compact?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div className="relative grid h-11 w-11 place-items-center rounded-2xl border border-amber-200/20 bg-gradient-to-br from-orange-500 via-amber-300 to-orange-700 text-black shadow-[0_14px_40px_rgba(249,115,22,0.28)]">
        <div className="grid grid-cols-2 gap-1">
          <span className="h-2.5 w-2.5 rounded-sm bg-black/85" />
          <span className="h-2.5 w-2.5 rounded-sm bg-black/35" />
          <span className="h-2.5 w-2.5 rounded-sm bg-black/35" />
          <span className="h-2.5 w-2.5 rounded-sm bg-black/85" />
        </div>
      </div>

      <div className="min-w-0">
        <div className="display-font text-lg font-bold tracking-[0.24em] text-white sm:text-xl">NGOWAMIX</div>
        {!compact ? <p className="text-xs uppercase tracking-[0.24em] text-amber-100/70">tradi moderne ivoirien</p> : null}
      </div>
    </div>
  );
}
