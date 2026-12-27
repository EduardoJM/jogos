import type { Metadata } from "next";
import { jogosDaAba, type Aba } from "@/lib/abas";
import { listarJogos } from "@/lib/arquivos";
import { conquistasDoJogo } from "@/lib/conquistas";
import { contar, formatarHoras, resumirTotais, rotuloStatus, type Jogo } from "@/lib/jogos";

export const NOME_DO_SITE = "Jogos jogados";
export const ENDERECO_DO_SITE = "https://jogos.oliveiraedu.com.br";
export const TAMANHO_DA_IMAGEM = { width: 1200, height: 630 };

/** Nome do arquivo em `/compartilhar/`, gerado por `app/compartilhar/[imagem]/route.tsx`. */
export const imagemDoJogo = (jogo: Jogo) => `${jogo.slug}.jpg`;
export const imagemDaAba = (aba: Aba) =>
  `aba-${aba.caminho === "/" ? "jogados" : aba.caminho.slice(1)}.jpg`;

export const IMAGEM_DO_RESUMO = "aba-resumo.jpg";

/** Horas e conquistas, quando o jogo tem. */
export function numerosDoJogo(jogo: Jogo): string[] {
  const conquistas = conquistasDoJogo(jogo).length;
  return [
    jogo.horas !== undefined && formatarHoras(jogo.horas),
    conquistas > 0 && contar(conquistas, "conquista", "conquistas"),
  ].filter((texto) => texto !== false);
}

type Pagina = { titulo: string; descricao: string; caminho: string; imagem: string; alt: string };

// O Next não junta `openGraph` do layout com o da página, então cada página leva tudo
function criarMetadados({ titulo, descricao, caminho, imagem, alt }: Pagina): Metadata {
  const images = [{ url: `/compartilhar/${imagem}`, alt, ...TAMANHO_DA_IMAGEM }];

  return {
    description: descricao,
    alternates: { canonical: caminho },
    openGraph: {
      type: "website",
      locale: "pt_BR",
      siteName: NOME_DO_SITE,
      url: caminho,
      title: titulo,
      description: descricao,
      images,
    },
    twitter: { card: "summary_large_image", title: titulo, description: descricao, images },
  };
}

export function metadadosDaAba(aba: Aba): Metadata {
  return criarMetadados({
    titulo: aba.titulo,
    descricao: `Minha lista de ${aba.titulo.toLowerCase()}: ${resumirTotais(jogosDaAba(aba), aba.totais)}`,
    caminho: aba.caminho,
    imagem: imagemDaAba(aba),
    alt: `${aba.titulo}, com as capas de alguns deles`,
  });
}

export function metadadosDoResumo(): Metadata {
  return criarMetadados({
    titulo: "Resumo dos jogos",
    descricao: `Meus jogos em números: ${resumirTotais(listarJogos(), ["platinados", "horas"])}`,
    caminho: "/resumo",
    imagem: IMAGEM_DO_RESUMO,
    alt: "Resumo dos jogos, com as capas dos mais jogados",
  });
}

export function metadadosDoJogo(jogo: Jogo): Metadata {
  return criarMetadados({
    titulo: jogo.titulo,
    descricao: [
      rotuloStatus[jogo.status],
      jogo.plataforma,
      jogo.genero,
      ...numerosDoJogo(jogo),
    ].join(" · "),
    caminho: `/jogos/${jogo.slug}`,
    imagem: imagemDoJogo(jogo),
    alt: `Capa de ${jogo.titulo}, com status e plataforma`,
  });
}
