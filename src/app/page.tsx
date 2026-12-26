import type { Metadata } from "next";
import { PaginaDaAba } from "@/components/PaginaDaAba";
import { abaJogados } from "@/lib/abas";
import { metadadosDaAba } from "@/lib/compartilhamento";

export function generateMetadata(): Metadata {
  return metadadosDaAba(abaJogados);
}

export default function Jogados() {
  return <PaginaDaAba aba={abaJogados} />;
}
