"use client";

import Link from "next/link";
import { useState } from "react";
import { Capa } from "@/components/Capa";
import { formatarHoras, rotuloStatus, type Jogo } from "@/lib/jogos";

function contar(quantidade: number, singular: string, plural: string) {
  return `${quantidade} ${quantidade === 1 ? singular : plural}`;
}

export function ListaDeJogos({ jogos }: { jogos: Jogo[] }) {
  const [franquia, setFranquia] = useState("");

  const franquias = [...new Set(jogos.flatMap((jogo) => jogo.franquia ?? []))].sort((a, b) =>
    a.localeCompare(b, "pt-BR"),
  );
  const visiveis = franquia ? jogos.filter((jogo) => jogo.franquia === franquia) : jogos;
  const platinados = visiveis.filter((jogo) => jogo.status === "platinado").length;
  const horas = visiveis.reduce((total, jogo) => total + (jogo.horas ?? 0), 0);

  return (
    <>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-4">
        <p aria-live="polite" className="text-zinc-600 dark:text-zinc-400">
          {contar(visiveis.length, "jogo", "jogos")},{" "}
          {contar(platinados, "platinado", "platinados")}, {formatarHoras(horas)}
        </p>
        {franquias.length > 0 && (
          <label className="flex items-center gap-2 text-sm">
            Franquia
            <select
              value={franquia}
              onChange={(evento) => setFranquia(evento.target.value)}
              className="rounded border border-zinc-300 bg-background px-3 py-2 dark:border-zinc-700"
            >
              <option value="">Todas</option>
              {franquias.map((nome) => (
                <option key={nome} value={nome}>
                  {nome}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>

      <ul className="mt-8 divide-y divide-zinc-200 border-y border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
        {visiveis.map((jogo) => (
          <li key={jogo.slug}>
            <Link href={`/jogos/${jogo.slug}`} className="group flex items-center gap-4 py-4">
              <Capa jogo={jogo} className="w-16" />
              <div className="min-w-0 flex-1">
                <h2 className="font-medium group-hover:underline">{jogo.titulo}</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  {jogo.plataforma} · {jogo.genero}
                </p>
              </div>
              <div className="shrink-0 text-right text-sm">
                <p>{rotuloStatus[jogo.status]}</p>
                {jogo.nota !== undefined && (
                  <p className="text-zinc-600 dark:text-zinc-400">Nota {jogo.nota}/10</p>
                )}
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
