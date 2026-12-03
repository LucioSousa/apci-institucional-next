import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";

const docs=[
  ["Trabalho","Lei n.º 6/2019 — Código do Trabalho"],
  ["Estrangeiros","Decreto-Lei n.º 05/2008 — Regime Jurídico dos Cidadãos Estrangeiros"],
  ["Fiscalidade","Formulário para pedido do reembolso do IVA"],
  ["Aduaneiro","Decreto-Lei n.º 12/2009 — Pauta Aduaneira"],
  ["Investimento","Invest in Tourism & Integrated Complex"],
  ["Investimento","Invest in Agriculture & Fisheries"]
];
export const metadata={title:"Documentos"};
export default function Docs(){return <><PageHero eyebrow="Centro documental" title="Legislação, guias e recursos num só lugar" description="Uma biblioteca institucional com pesquisa clara e categorias simples, preparada para substituir a navegação fragmentada do portal atual."/><section className="section-pad bg-white"><div className="container-apci"><div className="mb-8 flex flex-col gap-3 rounded-[24px] border border-[#dbe7f3] bg-[#f8fbff] p-5 md:flex-row"><input className="min-w-0 flex-1 rounded-xl border border-[#dbe7f3] bg-white px-4 py-3 text-sm outline-none focus:border-[#0875e7]" placeholder="Pesquisar documentos..."/><select className="rounded-xl border border-[#dbe7f3] bg-white px-4 py-3 text-sm outline-none"><option>Todas as categorias</option><option>Investimento</option><option>Fiscalidade</option><option>Trabalho</option></select><button className="rounded-xl bg-[#0875e7] px-5 py-3 text-sm font-black text-white">Pesquisar</button></div><div className="grid gap-3">{docs.map((d,i)=><Reveal key={d[1]} delay={i*50}><div className="grid gap-4 rounded-[20px] border border-[#dbe7f3] px-5 py-5 md:grid-cols-[140px_1fr_auto] md:items-center"><span className="text-[10px] font-black uppercase tracking-[.16em] text-[#0875e7]">{d[0]}</span><div className="font-bold text-[#24384f]">{d[1]}</div><a href="https://apci.st/index.php/documentos/all" target="_blank" rel="noreferrer" className="text-sm font-black text-[#0875e7]">Ver fonte ↗</a></div></Reveal>)}</div></div></section></>}
