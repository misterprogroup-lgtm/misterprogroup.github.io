import { cn } from "@/lib/utils";

export function PageIntro({
  eyebrow,
  title,
  description,
  className
}: {
  eyebrow: string;
  title: string;
  description: string;
  className?: string;
}) {
  return (
    <section className={cn("animate-rise", className)}>
      <div className="panel kente-glow rounded-[2rem] px-6 py-8 sm:px-8 sm:py-10">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.34em] text-orange-200/70">{eyebrow}</p>
        <h1 className="display-font max-w-3xl text-3xl font-semibold leading-tight text-white sm:text-5xl">
          <span className="text-gradient">{title}</span>
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-stone-300 sm:text-base">{description}</p>
      </div>
    </section>
  );
}
