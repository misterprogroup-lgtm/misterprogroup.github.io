export function SectionHeading({
  eyebrow,
  title,
  description
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="max-w-2xl">
      <p className="text-xs font-semibold uppercase tracking-[0.34em] text-orange-200/70">{eyebrow}</p>
      <h2 className="display-font mt-3 text-2xl font-semibold text-white sm:text-4xl">{title}</h2>
      <p className="mt-3 text-sm leading-7 text-stone-300 sm:text-base">{description}</p>
    </div>
  );
}
