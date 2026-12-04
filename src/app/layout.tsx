import type { Metadata } from "next";
import { Suspense } from "react";
import { Barlow_Condensed, Inter } from "next/font/google";
import { Toaster } from "sonner";
import { Header } from "@/components/Header";
import "./globals.css";

// Fontes do Guia de Estilo:
// Barlow Condensed para títulos e números, Inter para todo o resto.
const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Bola Cheia",
  description: "Sistema de cadastro e gerenciamento de jogadores de futebol",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${barlowCondensed.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {/* O Header lê a URL atual (usePathname); o Suspense evita erro
            nas páginas dinâmicas, como /jogadores/[id] */}
        <Suspense fallback={null}>
          <Header />
        </Suspense>
        {/* pb-20 no celular: espaço para a barra de abas que fica presa embaixo */}
        <div className="flex-1 pb-20 md:pb-0">{children}</div>

        {/* Mostra as notificações (toast.success / toast.error) em qualquer tela */}
        <Toaster theme="dark" position="top-right" richColors />
      </body>
    </html>
  );
}
