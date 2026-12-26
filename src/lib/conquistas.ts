import dados from "@/data/conquistas.json";
import type { Jogo } from "@/lib/jogos";

export type Conquista = {
  nome: string;
  descricao?: string;
  icone: string;
  /** AAAA-MM-DD */
  data?: string;
};

export type ResumoDeConquistas = {
  total: number;
  /** Das conquistas mais recentes */
  icones: string[];
};

/**
 * Só os platinados mostram conquistas. Vêm da mais recente para a mais antiga e são
 * geradas por `npm run conquistas`.
 */
export function conquistasDoJogo(jogo: Jogo): Conquista[] {
  if (jogo.status !== "platinado") return [];
  return (dados as Record<string, Conquista[]>)[jogo.slug] ?? [];
}

/** Por slug, só dos jogos que têm conquistas. */
export function resumirConquistas(jogos: Jogo[]): Record<string, ResumoDeConquistas> {
  return Object.fromEntries(
    jogos
      .map((jogo) => [jogo.slug, conquistasDoJogo(jogo)] as const)
      .filter(([, conquistas]) => conquistas.length > 0)
      .map(([slug, conquistas]) => {
        // Alguns jogos repetem o ícone em conquistas diferentes
        const icones = [...new Set(conquistas.map((conquista) => conquista.icone))];
        return [slug, { total: conquistas.length, icones: icones.slice(0, 5) }];
      }),
  );
}
