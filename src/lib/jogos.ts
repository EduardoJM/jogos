export type Status = "platinado" | "zerado" | "continuo" | "jogando" | "abandonado" | "nao-iniciado";

export type Jogo = {
  /** Nome do arquivo em `content/jogos/`, sem o .md */
  slug: string;
  titulo: string;
  /** Id do jogo na Steam, usado por `npm run conquistas` */
  steamAppId?: number;
  /** Número na URL do jogo no HowLongToBeat; sem ele, o link abre a busca pelo título */
  howLongToBeatId?: number;
  /** Caminho em `public/`, na proporção 2:3 */
  capa?: string;
  franquia?: string;
  plataforma: string;
  genero: string;
  status: Status;
  /** De 0 a 10 */
  nota?: number;
  horas?: number;
  /** AAAA-MM-DD */
  concluidoEm?: string;
};

export const rotuloStatus: Record<Status, string> = {
  platinado: "Platinado",
  zerado: "Zerado",
  continuo: "Jogo contínuo",
  jogando: "Jogando",
  abandonado: "Abandonado",
  "nao-iniciado": "Não iniciado",
};

export function contar(quantidade: number, singular: string, plural: string): string {
  return `${quantidade} ${quantidade === 1 ? singular : plural}`;
}

/** O que o resumo de uma lista mostra além da quantidade de jogos */
export type Total = "platinados" | "horas";

/** Por exemplo "30 jogos, 11 platinados, 3.084,7 horas". */
export function resumirTotais(jogos: Jogo[], totais: Total[]): string {
  const platinados = jogos.filter((jogo) => jogo.status === "platinado").length;
  const horas = jogos.reduce((total, jogo) => total + (jogo.horas ?? 0), 0);

  return [
    contar(jogos.length, "jogo", "jogos"),
    totais.includes("platinados") && contar(platinados, "platinado", "platinados"),
    totais.includes("horas") && formatarHoras(horas),
  ]
    .filter(Boolean)
    .join(", ");
}

export function linkDoHowLongToBeat({ titulo, howLongToBeatId }: Jogo): string {
  return howLongToBeatId === undefined
    ? `https://howlongtobeat.com/?q=${encodeURIComponent(titulo)}`
    : `https://howlongtobeat.com/game/${howLongToBeatId}`;
}

export function formatarHoras(horas: number): string {
  return `${horas.toLocaleString("pt-BR", { maximumFractionDigits: 1 })} horas`;
}

export function formatarData(data: string): string {
  // UTC evita que a data volte um dia no fuso do Brasil
  return new Date(data).toLocaleDateString("pt-BR", { timeZone: "UTC" });
}
