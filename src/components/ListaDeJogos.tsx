"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { Capa } from "@/components/Capa";
import { formatarHoras, rotuloStatus, type Jogo } from "@/lib/jogos";

function contar(quantidade: number, singular: string, plural: string) {
  return `${quantidade} ${quantidade === 1 ? singular : plural}`;
}

function valoresUnicos(valores: (string | undefined)[]) {
  return [...new Set(valores.filter((valor) => valor !== undefined))].sort((a, b) =>
    a.localeCompare(b, "pt-BR"),
  );
}

type FiltroProps = {
  rotulo: string;
  opcoes: string[];
  valor: string;
  aoMudar: (valor: string) => void;
};

function Filtro({ rotulo, opcoes, valor, aoMudar }: FiltroProps) {
  if (opcoes.length === 0) return null;

  return (
    <label className="flex items-center gap-2 text-sm">
      {rotulo}
      <select
        value={valor}
        onChange={(evento) => aoMudar(evento.target.value)}
        className="rounded border border-zinc-300 bg-background px-3 py-2 dark:border-zinc-700"
      >
        <option value="">Todas</option>
        {opcoes.map((opcao) => (
          <option key={opcao} value={opcao}>
            {opcao}
          </option>
        ))}
      </select>
    </label>
  );
}

function mudarFiltro(nome: "plataforma" | "franquia", valor: string) {
  const params = new URLSearchParams(window.location.search);
  if (valor) params.set(nome, valor);
  else params.delete(nome);

  const query = params.toString();
  // replaceState: cada troca de filtro não vira um passo a mais no botão Voltar
  window.history.replaceState(null, "", query ? `?${query}` : window.location.pathname);
}

export function ListaDeJogos({ jogos }: { jogos: Jogo[] }) {
  // No build não há query params: o fallback põe a lista completa no HTML estático
  return (
    <Suspense fallback={<Lista jogos={jogos} />}>
      <ListaComFiltrosDaUrl jogos={jogos} />
    </Suspense>
  );
}

function ListaComFiltrosDaUrl({ jogos }: { jogos: Jogo[] }) {
  const params = useSearchParams();

  return (
    <Lista
      jogos={jogos}
      plataformaDaUrl={params.get("plataforma")}
      franquiaDaUrl={params.get("franquia")}
    />
  );
}

type ListaProps = {
  jogos: Jogo[];
  plataformaDaUrl?: string | null;
  franquiaDaUrl?: string | null;
};

function Lista({ jogos, plataformaDaUrl, franquiaDaUrl }: ListaProps) {
  const plataformas = valoresUnicos(jogos.map((jogo) => jogo.plataforma));
  const franquias = valoresUnicos(jogos.map((jogo) => jogo.franquia));
  // Valores que não existem na lista são ignorados
  const plataforma = plataformas.find((nome) => nome === plataformaDaUrl) ?? "";
  const franquia = franquias.find((nome) => nome === franquiaDaUrl) ?? "";

  const visiveis = jogos.filter(
    (jogo) =>
      (!plataforma || jogo.plataforma === plataforma) && (!franquia || jogo.franquia === franquia),
  );
  const platinados = visiveis.filter((jogo) => jogo.status === "platinado").length;
  const horas = visiveis.reduce((total, jogo) => total + (jogo.horas ?? 0), 0);

  return (
    <>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-4">
        <p aria-live="polite" className="text-zinc-600 dark:text-zinc-400">
          {contar(visiveis.length, "jogo", "jogos")},{" "}
          {contar(platinados, "platinado", "platinados")}, {formatarHoras(horas)}
        </p>
        <div className="flex flex-wrap gap-4">
          <Filtro
            rotulo="Plataforma"
            opcoes={plataformas}
            valor={plataforma}
            aoMudar={(valor) => mudarFiltro("plataforma", valor)}
          />
          <Filtro
            rotulo="Franquia"
            opcoes={franquias}
            valor={franquia}
            aoMudar={(valor) => mudarFiltro("franquia", valor)}
          />
        </div>
      </div>

      {visiveis.length === 0 && <p className="mt-8">Nenhum jogo com esses filtros.</p>}

      <ul className="mt-8 divide-y divide-zinc-200 border-y empty:hidden border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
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
