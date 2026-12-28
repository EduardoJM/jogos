import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { cache } from "react";
import { parse } from "yaml";
import { rotuloStatus, type Jogo } from "@/lib/jogos";

// Só para o servidor: lê os jogos de `content/jogos/<slug>.md` durante o build.

const PASTA = path.join(process.cwd(), "content", "jogos");

type Arquivo = { jogo: Jogo; comentario: string };

const texto = (valor: unknown) => typeof valor === "string" && valor.trim() !== "";
const numero = (valor: unknown) => typeof valor === "number" && valor >= 0;

const campos: Record<
  Exclude<keyof Jogo, "slug">,
  { obrigatorio?: boolean; valido: (valor: unknown) => boolean; esperado: string }
> = {
  titulo: { obrigatorio: true, valido: texto, esperado: "um texto" },
  plataforma: { obrigatorio: true, valido: texto, esperado: "um texto" },
  genero: { obrigatorio: true, valido: texto, esperado: "um texto" },
  status: {
    obrigatorio: true,
    valido: (valor) => typeof valor === "string" && Object.hasOwn(rotuloStatus, valor),
    esperado: `um destes: ${Object.keys(rotuloStatus).join(", ")}`,
  },
  franquia: { valido: texto, esperado: "um texto" },
  capa: {
    valido: (valor) =>
      typeof valor === "string" &&
      valor.startsWith("/") &&
      existsSync(path.join(process.cwd(), "public", valor)),
    esperado: "o caminho de uma imagem que existe em public/, como /capas/portal.jpg",
  },
  steamAppId: { valido: Number.isInteger, esperado: "um número inteiro" },
  howLongToBeatId: { valido: Number.isInteger, esperado: "um número inteiro" },
  horas: { valido: numero, esperado: "um número, com ponto nos decimais" },
  nota: {
    valido: (valor) => numero(valor) && (valor as number) <= 10,
    esperado: "um número de 0 a 10",
  },
  concluidoEm: {
    valido: (valor) =>
      typeof valor === "string" &&
      /^\d{4}-\d{2}-\d{2}$/.test(valor) &&
      !Number.isNaN(Date.parse(valor)),
    esperado: "uma data no formato AAAA-MM-DD",
  },
};

function lerArquivo(nome: string): Arquivo {
  const erro = (mensagem: string) => new Error(`content/jogos/${nome}: ${mensagem}`);

  const conteudo = readFileSync(path.join(PASTA, nome), "utf8");
  const partes = conteudo.match(/^---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n([\s\S]*))?$/);
  if (!partes) throw erro("os dados do jogo precisam vir no topo, entre duas linhas ---");

  let dados: Record<string, unknown>;
  try {
    dados = parse(partes[1]) ?? {};
  } catch (causa) {
    throw erro(`os dados do topo não são um YAML válido. ${(causa as Error).message}`);
  }

  for (const campo of Object.keys(dados)) {
    if (!Object.hasOwn(campos, campo)) {
      throw erro(`o campo "${campo}" não existe. Use: ${Object.keys(campos).join(", ")}`);
    }
  }
  for (const [campo, { obrigatorio, valido, esperado }] of Object.entries(campos)) {
    // Um campo vazio (`nota:`) conta como ausente
    if (dados[campo] === null) delete dados[campo];
    if (dados[campo] === undefined) {
      if (obrigatorio) throw erro(`falta o campo "${campo}"`);
    } else if (!valido(dados[campo])) {
      throw erro(`"${campo}" deve ser ${esperado}`);
    }
  }

  return {
    jogo: { slug: nome.slice(0, -".md".length), ...dados } as Jogo,
    comentario: partes[2]?.trim() ?? "",
  };
}

const lerArquivos = cache((): Arquivo[] =>
  readdirSync(PASTA)
    .filter((nome) => nome.endsWith(".md"))
    .map(lerArquivo)
    .toSorted((a, b) => a.jogo.titulo.localeCompare(b.jogo.titulo, "pt-BR")),
);

export function listarJogos(): Jogo[] {
  return lerArquivos().map(({ jogo }) => jogo);
}

/** O comentário vem em Markdown e fica fora de `Jogo` para não ir junto na lista. */
export function buscarJogo(slug: string): Arquivo | undefined {
  return lerArquivos().find(({ jogo }) => jogo.slug === slug);
}
