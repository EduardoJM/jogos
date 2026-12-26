import type { Metadata } from "next";
import { PaginaDaAba } from "@/components/PaginaDaAba";
import { abaAbandonados } from "@/lib/abas";

export const metadata: Metadata = { title: abaAbandonados.rotulo };

export default function Abandonados() {
  return <PaginaDaAba aba={abaAbandonados} />;
}
