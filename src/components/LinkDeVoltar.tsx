"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { lerFiltros } from "@/lib/filtrosDaSessao";

// Os filtros não mudam enquanto a página do jogo está aberta
const semMudancas = () => () => {};

/** Volta para a lista com os últimos filtros usados nela. */
export function LinkDeVoltar({ caminho, titulo }: { caminho: string; titulo: string }) {
  const query = useSyncExternalStore(
    semMudancas,
    () => lerFiltros(caminho),
    () => "",
  );

  return (
    <Link
      href={query ? `${caminho}?${query}` : caminho}
      className="text-sm text-zinc-600 hover:underline dark:text-zinc-400"
    >
      ← {titulo}
    </Link>
  );
}
