import type { Metadata } from "next";
import { PaginaDaAba } from "@/components/PaginaDaAba";
import { abaNaoIniciados } from "@/lib/abas";

export const metadata: Metadata = { title: abaNaoIniciados.rotulo };

export default function NaoIniciados() {
  return <PaginaDaAba aba={abaNaoIniciados} />;
}
