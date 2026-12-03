import Image from "next/image";
import Link from "next/link";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="flex shrink-0 items-center" aria-label="APCI - Página inicial">
      <Image
        src="/apci-logo.png"
        alt="APCI — Agência de Promoção do Comércio e Investimento"
        width={366}
        height={139}
        priority
        className={compact ? "h-11 w-auto" : "h-12 w-auto sm:h-14"}
      />
    </Link>
  );
}
