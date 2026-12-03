import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  const base="https://apci.st";
  return ["","/sobre","/por-que-stp","/investir","/setores","/exportar","/importar","/documentos","/noticias","/contacto"].map(path=>({url:`${base}${path}`,lastModified:new Date()}));
}
