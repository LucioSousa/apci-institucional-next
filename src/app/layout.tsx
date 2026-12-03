import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: { default: "APCI | Comércio e Investimento", template: "%s | APCI" },
  description: "Agência de Promoção do Comércio e Investimento de São Tomé e Príncipe.",
  metadataBase: new URL("https://apci.st")
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt"><body><Header /><main>{children}</main><Footer /></body></html>;
}
