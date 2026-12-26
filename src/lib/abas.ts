import { listarJogos } from "@/lib/arquivos";
import type { Jogo, Status } from "@/lib/jogos";

/** O que o resumo da lista mostra além da quantidade de jogos */
export type Total = "platinados" | "horas";

export type Aba = {
  caminho: string;
  rotulo: string;
  titulo: string;
  totais: Total[];
  /** Status que só aparece nesta aba; sem ele, a aba recebe todos os outros */
  status?: Status;
};

export const abaJogados: Aba = {
  caminho: "/",
  rotulo: "Jogados",
  titulo: "Jogos jogados",
  totais: ["platinados", "horas"],
};

export const abaNaoIniciados: Aba = {
  caminho: "/nao-iniciados",
  rotulo: "Não iniciados",
  titulo: "Jogos não iniciados",
  totais: [],
  status: "nao-iniciado",
};

export const abaAbandonados: Aba = {
  caminho: "/abandonados",
  rotulo: "Abandonados",
  titulo: "Jogos abandonados",
  totais: ["horas"],
  status: "abandonado",
};

export const abas = [abaJogados, abaNaoIniciados, abaAbandonados];

export function abaDoJogo(jogo: Jogo): Aba {
  return abas.find((aba) => aba.status === jogo.status) ?? abaJogados;
}

export function jogosDaAba(aba: Aba): Jogo[] {
  return listarJogos().filter((jogo) => abaDoJogo(jogo) === aba);
}
