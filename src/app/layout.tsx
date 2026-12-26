import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ENDERECO_DO_SITE, NOME_DO_SITE } from "@/lib/compartilhamento";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(ENDERECO_DO_SITE),
  title: { default: NOME_DO_SITE, template: `%s · ${NOME_DO_SITE}` },
  description: "Minha lista de jogos jogados",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
