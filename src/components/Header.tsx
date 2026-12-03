"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Logo } from "./Logo";
import { mainNav, site } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-white/96 backdrop-blur-xl">
      <div className="hidden bg-[#081b2f] text-white lg:block">
        <div className="container-apci flex h-9 items-center justify-between text-[11px] font-semibold tracking-wide text-white/70">
          <div className="flex items-center gap-5">
            
          </div>
          <div className="flex items-center gap-4"><span>São Tomé e Príncipe</span><span className="text-white/25">|</span><button className="font-black text-white">PT</button><button>EN</button></div>
        </div>
      </div>
      <div className="border-b border-[#e4edf6] bg-white">
        <div className="container-apci flex h-[84px] items-center justify-between gap-5">
          <Logo />
          <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Navegação principal">
            {mainNav.map(item => {
              const active = item.href === "/" ? path === "/" : path.startsWith(item.href);
              return <Link key={item.href} href={item.href} className={`relative rounded-lg px-3 py-3 text-[13px] font-bold transition ${active ? "text-[#0875e7]" : "text-[#24384f] hover:text-[#0875e7]"}`}>{item.label}{active && <span className="absolute inset-x-3 -bottom-[1px] h-0.5 rounded-full bg-[#0875e7]" />}</Link>;
            })}
          </nav>
          <div className="hidden xl:flex">
            <Link href="/contacto" className="group rounded-xl bg-[#0875e7] px-5 py-3 text-sm font-black text-white transition hover:bg-[#0064cc]">Contactar <span className="ml-1 inline-block transition group-hover:translate-x-1">→</span></Link>
          </div>
          <button type="button" onClick={() => setOpen(v => !v)} className="grid h-11 w-11 place-items-center rounded-xl border border-[#dbe7f3] text-xl text-[#081b2f] xl:hidden" aria-expanded={open} aria-label="Abrir menu">{open ? "×" : "☰"}</button>
        </div>
      </div>
      {open && <div className="border-b border-[#dbe7f3] bg-white shadow-lg xl:hidden"><nav className="container-apci grid gap-1 py-4">{mainNav.map(item => <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="rounded-xl px-4 py-3.5 text-sm font-bold text-[#24384f] hover:bg-[#ecf5ff] hover:text-[#0875e7]">{item.label}</Link>)}<Link href="/contacto" onClick={() => setOpen(false)} className="mt-2 rounded-xl bg-[#0875e7] px-4 py-3.5 text-center text-sm font-black text-white">Contactar a APCI</Link></nav></div>}
    </header>
  );
}
