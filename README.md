# APCI — Website Institucional (v0.2)

Redesign institucional da **Agência de Promoção do Comércio e Investimento de São Tomé e Príncipe**.

## Stack
- Next.js 16
- TypeScript
- React 19
- Tailwind CSS 4
- App Router
- Animações leves sem dependências externas (IntersectionObserver + CSS)

## O que mudou nesta versão
- Logótipo real fornecido pela APCI/utilizador integrado no header e footer.
- Paleta refeita a partir do azul do logótipo: azul institucional, azul profundo, navy, branco e azul-claro.
- Removida a mistura verde/dourado da primeira versão.
- Homepage redesenhada com hierarquia semelhante a portais de agências de investimento internacionais.
- Animações de entrada ao scroll, contadores, barras do hero, hover e marquee institucional.
- Respeita `prefers-reduced-motion` para acessibilidade.
- Conteúdo real básico da APCI: missão, contactos, setores, indicadores, ZED e notícias visíveis no portal atual.
- Novas rotas: Porquê STP, Importar e Setores.
- SEO inicial com sitemap e robots.

## Executar no Windows
```powershell
npm.cmd install
npm.cmd run dev
```
Depois abra: http://localhost:3000

## Build
```powershell
npm.cmd run build
npm.cmd start
```

## Observações
Os indicadores económicos e notícias devem ser geridos por CMS/backend e atualizados com ano e fonte. O formulário de contacto é apenas frontend nesta versão.
