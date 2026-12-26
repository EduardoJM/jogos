import type { Metadata } from "next";
import { PaginaDaAba } from "@/components/PaginaDaAba";
import { abaAbandonados } from "@/lib/abas";
import { metadadosDaAba } from "@/lib/compartilhamento";

export function generateMetadata(): Metadata {
  return { title: abaAbandonados.rotulo, ...metadadosDaAba(abaAbandonados) };
}

export default function Abandonados() {
  return <PaginaDaAba aba={abaAbandonados} />;
}
