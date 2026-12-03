import Link from "next/link";
import { Logo } from "./Logo";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-[#07192c] text-white">
      <div className="container-apci grid gap-12 py-16 lg:grid-cols-[1.2fr_.8fr_.8fr]">
        <div>
          <div className="inline-flex rounded-xl bg-white p-3"><Logo compact /></div>
          <p className="mt-6 max-w-md text-sm leading-7 text-white/55">Apoio às empresas, promoção internacional dos produtos nacionais e facilitação do investimento em São Tomé e Príncipe.</p>
        </div>
        <div>
          <h2 className="text-xs font-black uppercase tracking-[.18em] text-[#76b8ff]">Acesso rápido</h2>
          <div className="mt-5 grid gap-3 text-sm text-white/65">
            <Link href="/investir" className="hover:text-white">Investir em STP</Link>
            <Link href="/exportar" className="hover:text-white">Exportar</Link>
            <Link href="/setores" className="hover:text-white">Setores</Link>
            <Link href="/documentos" className="hover:text-white">Documentos</Link>
          </div>
        </div>
        <div>
          <h2 className="text-xs font-black uppercase tracking-[.18em] text-[#76b8ff]">Contactos</h2>
          <div className="mt-5 space-y-3 text-sm leading-6 text-white/65"><p>{site.address}</p><p>{site.postalBox}</p><p>{site.phone1}<br />{site.phone2}</p><p>{site.email}</p></div>
        </div>
      </div>
      <div className="border-t border-white/10"><div className="container-apci flex flex-col gap-3 py-6 text-xs text-white/40 sm:flex-row sm:justify-between"><span>© {new Date().getFullYear()} APCI — São Tomé e Príncipe</span><span>Privacidade · Acessibilidade · Cookies</span></div></div>
    </footer>
  );
}
