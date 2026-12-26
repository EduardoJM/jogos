import { listarJogos } from "@/lib/arquivos";
import type { Jogo } from "@/lib/jogos";

export type Aba = {
  caminho: string;
  rotulo: string;
  titulo: string;
  contem: (jogo: Jogo) => boolean;
};

export const abaJogados: Aba = {
  caminho: "/",
  rotulo: "Jogados",
  titulo: "Jogos jogados",
  contem: (jogo) => jogo.status !== "nao-iniciado",
};

export const abaNaoIniciados: Aba = {
  caminho: "/nao-iniciados",
  rotulo: "Não iniciados",
  titulo: "Jogos não iniciados",
  contem: (jogo) => jogo.status === "nao-iniciado",
};

export const abas = [abaJogados, abaNaoIniciados];

export function jogosDaAba(aba: Aba): Jogo[] {
  return listarJogos().filter(aba.contem);
}

export function abaDoJogo(jogo: Jogo): Aba {
  return abaNaoIniciados.contem(jogo) ? abaNaoIniciados : abaJogados;
}
