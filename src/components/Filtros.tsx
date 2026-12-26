"use client";

import { useState } from "react";
import { SelectDePlataforma } from "@/components/SelectDePlataforma";

export type NomeDoFiltro = "plataforma" | "franquia" | "status";

export type OpcoesDeFiltro = {
  nome: NomeDoFiltro;
  rotulo: string;
  opcoes: string[];
  valor: string;
  /** Texto da opção que não filtra nada */
  semFiltro?: string;
  /** Texto de cada opção, quando é diferente do valor */
  rotulos?: Record<string, string>;
};

type Props = {
  filtros: OpcoesDeFiltro[];
  /** Quantos jogos aparecem com os filtros atuais, por exemplo "3 jogos" */
  resultado: string;
  aoMudar: (nome: NomeDoFiltro, valor: string) => void;
  aoLimpar: () => void;
};

/** Seção de expandir e contrair em telas largas; painel sobre a página no celular. */
export function Filtros({ filtros, resultado, aoMudar, aoLimpar }: Props) {
  const [expandido, setExpandido] = useState(false);
  // Em estado, e não em ref, porque o menu de plataforma é montado dentro do painel
  const [painel, setPainel] = useState<HTMLDialogElement | null>(null);
  const ativos = filtros.filter((filtro) => filtro.valor).length;
  const titulo = ativos > 0 ? `Filtros (${ativos})` : "Filtros";

  const montarCampos = (container?: HTMLElement | null) =>
    filtros
      .filter((filtro) => filtro.opcoes.length > 0)
      .map((filtro) =>
        filtro.nome === "plataforma" ? (
          <SelectDePlataforma
            key={filtro.nome}
            rotulo={filtro.rotulo}
            opcoes={filtro.opcoes}
            valor={filtro.valor}
            aoMudar={(valor) => aoMudar(filtro.nome, valor)}
            container={container}
          />
        ) : (
          <label key={filtro.nome} className="flex flex-col gap-1 text-sm">
            {filtro.rotulo}
            <select
              value={filtro.valor}
              onChange={(evento) => aoMudar(filtro.nome, evento.target.value)}
              className="w-full rounded border border-zinc-300 bg-background px-3 py-2 text-base sm:text-sm dark:border-zinc-700"
            >
              <option value="">{filtro.semFiltro ?? "Todas"}</option>
              {filtro.opcoes.map((opcao) => (
                <option key={opcao} value={opcao}>
                  {filtro.rotulos?.[opcao] ?? opcao}
                </option>
              ))}
            </select>
          </label>
        ),
      );

  const limpar = (
    <button
      type="button"
      onClick={aoLimpar}
      disabled={ativos === 0}
      className="py-2 text-sm underline disabled:no-underline disabled:opacity-40"
    >
      Limpar filtros
    </button>
  );

  return (
    <>
      <div className="mt-6 hidden rounded border border-zinc-200 sm:block dark:border-zinc-800">
        <button
          type="button"
          aria-expanded={expandido}
          aria-controls="secao-de-filtros"
          onClick={() => setExpandido(!expandido)}
          className="flex w-full cursor-pointer items-center justify-between px-4 py-3 text-sm font-medium"
        >
          {titulo}
          <Seta paraCima={expandido} />
        </button>
        {/* Animar a linha do grid de 0fr a 1fr anima a altura sem precisar medi-la */}
        <div
          id="secao-de-filtros"
          inert={!expandido}
          className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
            expandido ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
            <div className="border-t border-zinc-200 px-4 pt-4 pb-2 dark:border-zinc-800">
              <div className="grid grid-cols-[repeat(auto-fit,minmax(10rem,1fr))] gap-4">{montarCampos()}</div>
              <div className="mt-2 text-right">{limpar}</div>
            </div>
          </div>
        </div>
      </div>

      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => painel?.showModal()}
        className="mt-6 w-full rounded border border-zinc-300 px-4 py-3 text-sm font-medium sm:hidden dark:border-zinc-700"
      >
        {titulo}
      </button>

      <dialog
        ref={setPainel}
        aria-labelledby="titulo-do-painel"
        // O dialog ocupa a tela toda para não cortar o menu de plataforma, que é montado
        // nele. Só a folha é visível, então um clique no próprio dialog é no fundo escuro.
        onClick={(evento) => {
          if (evento.target === evento.currentTarget) painel?.close();
        }}
        className="painel fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-transparent text-foreground"
      >
        <div className="folha absolute inset-x-0 bottom-0 flex max-h-[85dvh] flex-col gap-5 overflow-y-auto rounded-t-2xl bg-background px-6 pt-5 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
          <div className="flex items-center justify-between">
            <h2 id="titulo-do-painel" className="text-lg font-semibold">
              {titulo}
            </h2>
            {limpar}
          </div>
          {montarCampos(painel)}
          <button
            type="button"
            onClick={() => painel?.close()}
            className="rounded bg-foreground px-4 py-3 font-medium text-background"
          >
            Ver {resultado}
          </button>
        </div>
      </dialog>
    </>
  );
}

function Seta({ paraCima }: { paraCima: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      className={`size-4 transition-transform duration-300 motion-reduce:transition-none ${paraCima ? "rotate-180" : ""}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="m4 6 4 4 4-4" />
    </svg>
  );
}
