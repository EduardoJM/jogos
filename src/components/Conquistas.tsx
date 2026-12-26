"use client";

import Image from "next/image";
import { useState } from "react";
import type { Conquista } from "@/lib/conquistas";

const INICIAIS = 12;

/** `data` já chega formatada, para não trazer a lista de jogos para o navegador. */
export function Conquistas({ conquistas }: { conquistas: Conquista[] }) {
  const [todas, setTodas] = useState(false);
  const visiveis = todas ? conquistas : conquistas.slice(0, INICIAIS);

  return (
    <section aria-labelledby="titulo-das-conquistas" className="mt-12">
      <h2 id="titulo-das-conquistas" className="text-xl font-semibold tracking-tight">
        Conquistas ({conquistas.length})
      </h2>

      <ul className="mt-6 grid gap-x-6 gap-y-5 sm:grid-cols-2">
        {visiveis.map((conquista, indice) => (
          <li key={indice} className="flex gap-3">
            <Image
              src={conquista.icone}
              alt=""
              width={64}
              height={64}
              className="size-12 shrink-0 rounded bg-zinc-200 dark:bg-zinc-800"
            />
            <div className="min-w-0 text-sm">
              <h3 className="font-medium">{conquista.nome}</h3>
              {conquista.descricao && (
                <p className="text-zinc-600 dark:text-zinc-400">{conquista.descricao}</p>
              )}
              {conquista.data && (
                <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">{conquista.data}</p>
              )}
            </div>
          </li>
        ))}
      </ul>

      {conquistas.length > INICIAIS && (
        <button
          type="button"
          aria-expanded={todas}
          onClick={() => setTodas(!todas)}
          className="mt-8 w-full cursor-pointer rounded border border-zinc-300 px-4 py-3 text-sm font-medium dark:border-zinc-700"
        >
          {todas ? "Mostrar menos" : `Ver todas as ${conquistas.length}`}
        </button>
      )}
    </section>
  );
}
