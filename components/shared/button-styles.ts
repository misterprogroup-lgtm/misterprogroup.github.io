import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost" | "dark";
type ButtonSize = "sm" | "md" | "lg";

export function buttonStyles({
  variant = "primary",
  size = "md"
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
} = {}) {
  return cn(
    "inline-flex items-center justify-center rounded-full font-semibold transition duration-200",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300/70 focus-visible:ring-offset-2 focus-visible:ring-offset-black",
    size === "sm" && "px-4 py-2 text-sm",
    size === "md" && "px-5 py-3 text-sm sm:text-base",
    size === "lg" && "px-6 py-3.5 text-base",
    variant === "primary" &&
      "bg-gradient-to-r from-orange-500 via-orange-400 to-amber-300 text-stone-950 shadow-[0_20px_45px_rgba(249,115,22,0.28)] hover:scale-[1.02]",
    variant === "secondary" &&
      "border border-white/12 bg-white/8 text-white hover:border-amber-300/40 hover:bg-white/12",
    variant === "ghost" && "text-amber-100 hover:bg-white/8",
    variant === "dark" &&
      "border border-orange-300/25 bg-black/35 text-amber-100 hover:border-orange-300/55 hover:bg-black/55"
  );
}
