type SectionHeadingProps = {
  eyebrow: string;
  heading: string;
  paragraph: string;
  tone?: "light" | "dark" | "mist";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  heading,
  paragraph,
  tone = "light",
  className = "",
}: SectionHeadingProps) {
  const eyebrowClass =
    tone === "dark" ? "eyebrow text-brand-blue" : "eyebrow";
  const headingClass =
    tone === "dark"
      ? "mt-3 font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]"
      : "mt-3 font-display text-3xl font-bold tracking-tight text-brand-ink text-balance sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]";
  const paragraphClass =
    tone === "dark"
      ? "mt-4 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg"
      : "mt-4 max-w-xl text-base leading-relaxed text-brand-ink/70 sm:text-lg";

  return (
    <div className={`max-w-2xl ${className}`.trim()}>
      <p className={eyebrowClass}>{eyebrow}</p>
      <h2 className={headingClass}>{heading}</h2>
      <p className={paragraphClass}>{paragraph}</p>
    </div>
  );
}
