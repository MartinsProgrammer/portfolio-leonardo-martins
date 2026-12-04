import type { ReactNode } from "react";
import { Geist, Sora } from "next/font/google";
import { htmlLanguage, type Locale } from "@/lib/portfolio";
import "./portfolio.css";

const sora = Sora({ subsets: ["latin"], variable: "--sora" });
const geist = Geist({ subsets: ["latin"], variable: "--geist" });

export function Document({ locale, children }: { locale: Locale; children: ReactNode }) {
  return <html lang={htmlLanguage[locale]} className={`${sora.variable} ${geist.variable}`}><body>{children}</body></html>;
}
