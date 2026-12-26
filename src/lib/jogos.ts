export type Status = "platinado" | "zerado" | "continuo" | "jogando" | "abandonado" | "nao-iniciado";

export type Jogo = {
  /** Nome do arquivo em `content/jogos/`, sem o .md */
  slug: string;
  titulo: string;
  /** Id do jogo na Steam, usado por `npm run conquistas` */
  steamAppId?: number;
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

export function formatarHoras(horas: number): string {
  return `${horas.toLocaleString("pt-BR", { maximumFractionDigits: 1 })} horas`;
}

export function formatarData(data: string): string {
  // UTC evita que a data volte um dia no fuso do Brasil
  return new Date(data).toLocaleDateString("pt-BR", { timeZone: "UTC" });
}
