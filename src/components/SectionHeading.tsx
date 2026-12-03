export function SectionHeading({
  eyebrow, title, description, inverse = false, align = "left"
}: { eyebrow?: string; title: string; description?: string; inverse?: boolean; align?: "left" | "center" }) {
  const centered = align === "center" ? "mx-auto text-center" : "";
  return (
    <div className={`max-w-3xl ${centered}`}>
      {eyebrow && <div className={`mb-4 text-xs font-black uppercase tracking-[.2em] ${inverse ? "text-blue-200" : "text-[#0875e7]"}`}>{eyebrow}</div>}
      <h2 className={`text-3xl font-black leading-tight tracking-[-.04em] sm:text-4xl lg:text-[2.8rem] ${inverse ? "text-white" : "text-[#081b2f]"}`}>{title}</h2>
      {description && <p className={`mt-5 text-base leading-8 ${inverse ? "text-white/68" : "text-[#607086]"}`}>{description}</p>}
    </div>
  );
}
