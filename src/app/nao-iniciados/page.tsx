import type { Metadata } from "next";
import { PaginaDaAba } from "@/components/PaginaDaAba";
import { abaNaoIniciados } from "@/lib/abas";
import { metadadosDaAba } from "@/lib/compartilhamento";

export function generateMetadata(): Metadata {
  return { title: abaNaoIniciados.rotulo, ...metadadosDaAba(abaNaoIniciados) };
}

export default function NaoIniciados() {
  return <PaginaDaAba aba={abaNaoIniciados} />;
}
