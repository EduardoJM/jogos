import { abaDoJogo, abaJogados } from "@/lib/abas";
import { listarJogos } from "@/lib/arquivos";
import { conquistasDoJogo } from "@/lib/conquistas";
import { rotuloStatus, type Jogo, type Status } from "@/lib/jogos";

export type Item = { nome: string; valor: number; href?: string };

type JogoComHoras = Jogo & { horas: number };

const MAXIMO_DE_JOGOS = 10;
const MAXIMO_DE_GRUPOS = 8;

/** Do maior para o menor; o que passa do limite vira "Outros", sempre no fim. */
function contarPor(jogos: Jogo[], campo: "genero" | "plataforma"): Item[] {
  const totais = new Map<string, number>();
  for (const jogo of jogos) totais.set(jogo[campo], (totais.get(jogo[campo]) ?? 0) + 1);

  const itens = [...totais]
    .map(([nome, valor]) => ({ nome, valor }))
    .sort((a, b) => b.valor - a.valor || a.nome.localeCompare(b.nome, "pt-BR"));
  if (itens.length <= MAXIMO_DE_GRUPOS) return itens;

  const outros = itens.slice(MAXIMO_DE_GRUPOS - 1);
  return [
    ...itens.slice(0, MAXIMO_DE_GRUPOS - 1),
    { nome: "Outros", valor: outros.reduce((total, item) => total + item.valor, 0) },
  ];
}

function contarPorStatus(jogos: Jogo[]): Item[] {
  return (Object.keys(rotuloStatus) as Status[])
    .map((status) => {
      const doStatus = jogos.filter((jogo) => jogo.status === status);
      const aba = doStatus[0] && abaDoJogo(doStatus[0]);
      return {
        nome: rotuloStatus[status],
        valor: doStatus.length,
        // As outras abas já têm um status só
        href: aba === abaJogados ? `/?status=${status}` : aba?.caminho,
      };
    })
    .filter((item) => item.valor > 0);
}

/** Todos os anos entre o primeiro e o último, inclusive os sem conquista. */
function contarConquistasPorAno(jogos: Jogo[]): Item[] {
  const anos = jogos
    .flatMap(conquistasDoJogo)
    .flatMap((conquista) => (conquista.data ? [Number(conquista.data.slice(0, 4))] : []));
  if (anos.length === 0) return [];

  const primeiro = Math.min(...anos);
  return Array.from({ length: Math.max(...anos) - primeiro + 1 }, (_, indice) => ({
    nome: String(primeiro + indice),
    valor: anos.filter((ano) => ano === primeiro + indice).length,
  }));
}

export function resumirJogos() {
  const jogos = listarJogos();
  const porHoras = jogos
    .filter((jogo): jogo is JogoComHoras => jogo.horas !== undefined && jogo.horas > 0)
    .sort((a, b) => b.horas - a.horas);
  // Um jogo com horas demais deixaria as barras dos outros do mesmo tamanho
  const [primeiro, segundo] = porHoras;
  const destaque = segundo && primeiro.horas > segundo.horas * 5 ? primeiro : undefined;

  return {
    jogos,
    platinados: jogos.filter((jogo) => jogo.status === "platinado").length,
    horas: porHoras.reduce((total, jogo) => total + jogo.horas, 0),
    semHoras: jogos.filter((jogo) => jogo.horas === undefined).length,
    conquistas: jogos.reduce((total, jogo) => total + conquistasDoJogo(jogo).length, 0),
    destaque,
    maisJogados: porHoras
      .filter((jogo) => jogo !== destaque)
      .slice(0, MAXIMO_DE_JOGOS)
      .map((jogo) => ({ nome: jogo.titulo, valor: jogo.horas, href: `/jogos/${jogo.slug}` })),
    porStatus: contarPorStatus(jogos),
    porGenero: contarPor(jogos, "genero"),
    porPlataforma: contarPor(jogos, "plataforma"),
    conquistasPorAno: contarConquistasPorAno(jogos),
  };
}
