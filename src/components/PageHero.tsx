import { Reveal } from "./Reveal";

export function PageHero({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <section className="relative overflow-hidden border-b border-[#dce8f4] bg-[#f4f9ff] page-grid">
      <div className="absolute -right-24 -top-28 h-80 w-80 rounded-full bg-[#0875e7]/10 blur-3xl" />
      <div className="container-apci relative py-20 md:py-24">
        <Reveal>
          <div className="flex items-center gap-3 text-xs font-black uppercase tracking-[.2em] text-[#0875e7]"><span className="h-px w-8 bg-[#0875e7]" />{eyebrow}</div>
          <h1 className="mt-6 max-w-4xl text-4xl font-black leading-[1.02] tracking-[-.05em] text-[#081b2f] sm:text-5xl md:text-6xl">{title}</h1>
          <p className="mt-6 max-w-3xl text-base leading-8 text-[#607086] md:text-lg">{description}</p>
        </Reveal>
      </div>
    </section>
  );
}
