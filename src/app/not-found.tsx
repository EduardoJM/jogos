import type { Metadata } from "next";
import Link from "next/link";
import { abaJogados } from "@/lib/abas";

export const metadata: Metadata = { title: "Página não encontrada" };

export default function NaoEncontrada() {
  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Página não encontrada</h1>
      <p className="mt-6 text-zinc-600 dark:text-zinc-400">
        O endereço pode estar errado, ou a página mudou de lugar.
      </p>
      <Link href={abaJogados.caminho} className="mt-8 inline-block underline">
        Ver os {abaJogados.titulo.toLowerCase()}
      </Link>
    </main>
  );
}
