"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { Capa } from "@/components/Capa";
import { Filtros, type NomeDoFiltro } from "@/components/Filtros";
import { ResumoDasConquistas } from "@/components/ResumoDasConquistas";
import type { Total } from "@/lib/abas";
import type { ResumoDeConquistas } from "@/lib/conquistas";
import { formatarHoras, rotuloStatus, type Jogo, type Status } from "@/lib/jogos";

function contar(quantidade: number, singular: string, plural: string) {
  return `${quantidade} ${quantidade === 1 ? singular : plural}`;
}

function valoresUnicos(valores: (string | undefined)[]) {
  return [...new Set(valores.filter((valor) => valor !== undefined))].sort((a, b) =>
    a.localeCompare(b, "pt-BR"),
  );
}

function atualizarUrl(alterar: (params: URLSearchParams) => void) {
  const params = new URLSearchParams(window.location.search);
  alterar(params);

  const query = params.toString();
  // replaceState: cada troca de filtro não vira um passo a mais no botão Voltar
  window.history.replaceState(null, "", query ? `?${query}` : window.location.pathname);
}

function mudarFiltro(nome: NomeDoFiltro, valor: string) {
  atualizarUrl((params) => (valor ? params.set(nome, valor) : params.delete(nome)));
}

function limparFiltros() {
  atualizarUrl((params) => {
    params.delete("plataforma");
    params.delete("franquia");
    params.delete("status");
  });
}

type ListaDeJogosProps = {
  jogos: Jogo[];
  /** Por slug; vem do servidor para não trazer todas as conquistas para o navegador */
  conquistas: Record<string, ResumoDeConquistas>;
  totais: Total[];
};

export function ListaDeJogos(props: ListaDeJogosProps) {
  // No build não há query params: o fallback põe a lista completa no HTML estático
  return (
    <Suspense fallback={<Lista {...props} />}>
      <ListaComFiltrosDaUrl {...props} />
    </Suspense>
  );
}

function ListaComFiltrosDaUrl(props: ListaDeJogosProps) {
  const params = useSearchParams();

  return (
    <Lista
      {...props}
      plataformaDaUrl={params.get("plataforma")}
      franquiaDaUrl={params.get("franquia")}
      statusDaUrl={params.get("status")}
    />
  );
}

type ListaProps = ListaDeJogosProps & {
  plataformaDaUrl?: string | null;
  franquiaDaUrl?: string | null;
  statusDaUrl?: string | null;
};

function Lista({
  jogos,
  conquistas,
  totais,
  plataformaDaUrl,
  franquiaDaUrl,
  statusDaUrl,
}: ListaProps) {
  const plataformas = valoresUnicos(jogos.map((jogo) => jogo.plataforma));
  const franquias = valoresUnicos(jogos.map((jogo) => jogo.franquia));
  const statusNaLista = (Object.keys(rotuloStatus) as Status[]).filter((nome) =>
    jogos.some((jogo) => jogo.status === nome),
  );
  // Nas abas de um status só, não há o que filtrar
  const opcoesDeStatus = statusNaLista.length > 1 ? statusNaLista : [];
  // Valores que não existem na lista são ignorados
  const plataforma = plataformas.find((nome) => nome === plataformaDaUrl) ?? "";
  const franquia = franquias.find((nome) => nome === franquiaDaUrl) ?? "";
  const status = opcoesDeStatus.find((nome) => nome === statusDaUrl) ?? "";

  const visiveis = jogos.filter(
    (jogo) =>
      (!plataforma || jogo.plataforma === plataforma) &&
      (!franquia || jogo.franquia === franquia) &&
      (!status || jogo.status === status),
  );
  const quantidade = contar(visiveis.length, "jogo", "jogos");
  const platinados = visiveis.filter((jogo) => jogo.status === "platinado").length;
  const horas = visiveis.reduce((total, jogo) => total + (jogo.horas ?? 0), 0);

  return (
    <>
      <p aria-live="polite" className="mt-6 text-zinc-600 dark:text-zinc-400">
        {quantidade}
        {totais.includes("platinados") && `, ${contar(platinados, "platinado", "platinados")}`}
        {totais.includes("horas") && `, ${formatarHoras(horas)}`}
      </p>

      <Filtros
        filtros={[
          { nome: "plataforma", rotulo: "Plataforma", opcoes: plataformas, valor: plataforma },
          { nome: "franquia", rotulo: "Franquia", opcoes: franquias, valor: franquia },
          {
            nome: "status",
            rotulo: "Status",
            opcoes: opcoesDeStatus,
            valor: status,
            semFiltro: "Todos",
            rotulos: rotuloStatus,
          },
        ]}
        resultado={quantidade}
        aoMudar={mudarFiltro}
        aoLimpar={limparFiltros}
      />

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
                {conquistas[jogo.slug] && <ResumoDasConquistas {...conquistas[jogo.slug]} />}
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
