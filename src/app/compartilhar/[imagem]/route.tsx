import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import type { ReactElement } from "react";
import sharp from "sharp";
import { abas, jogosDaAba } from "@/lib/abas";
import { listarJogos } from "@/lib/arquivos";
import {
  IMAGEM_DO_RESUMO,
  imagemDaAba,
  imagemDoJogo,
  NOME_DO_SITE,
  numerosDoJogo,
  TAMANHO_DA_IMAGEM,
} from "@/lib/compartilhamento";
import { resumirTotais, rotuloStatus, type Jogo, type Total } from "@/lib/jogos";

// Gera no build as imagens de compartilhamento. É uma rota, e não `opengraph-image.tsx`,
// para o arquivo sair com .jpg: o GitHub Pages define o tipo da imagem pela extensão.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return [
    ...abas.map(imagemDaAba),
    IMAGEM_DO_RESUMO,
    ...listarJogos().map(imagemDoJogo),
  ].map((imagem) => ({ imagem }));
}

export async function GET(
  _requisicao: Request,
  { params }: RouteContext<"/compartilhar/[imagem]">,
) {
  const { imagem } = await params;
  const aba = abas.find((item) => imagemDaAba(item) === imagem);
  const jogo = listarJogos().find((item) => imagemDoJogo(item) === imagem);

  if (aba) return gerarJpeg(await ImagemDaLista(aba.titulo, jogosDaAba(aba), aba.totais));
  if (imagem === IMAGEM_DO_RESUMO) {
    return gerarJpeg(
      await ImagemDaLista("Resumo dos jogos", listarJogos(), ["platinados", "horas"]),
    );
  }
  if (jogo) return gerarJpeg(await ImagemDoJogo(jogo));
  return new Response(null, { status: 404 });
}

/** O PNG do ImageResponse passa de 600 KB com várias capas, e o WhatsApp o ignoraria. */
async function gerarJpeg(elemento: ReactElement) {
  const png = await new ImageResponse(elemento, TAMANHO_DA_IMAGEM).arrayBuffer();
  const jpeg = await sharp(png).jpeg({ quality: 85, mozjpeg: true }).toBuffer();
  return new Response(new Uint8Array(jpeg), { headers: { "Content-Type": "image/jpeg" } });
}

const CINZA = "#a1a1aa";

const fundo = {
  display: "flex",
  width: "100%",
  height: "100%",
  padding: 56,
  background: "#0a0a0a",
  color: "#ededed",
} as const;

async function lerCapa(jogo: Jogo) {
  if (!jogo.capa) return undefined;
  const dados = await readFile(path.join(process.cwd(), "public", jogo.capa));
  const tipo = jogo.capa.endsWith(".png") ? "png" : "jpeg";
  return `data:image/${tipo};base64,${dados.toString("base64")}`;
}

/* eslint-disable @next/next/no-img-element, jsx-a11y/alt-text -- viram pixels da imagem */

async function ImagemDoJogo(jogo: Jogo) {
  const capa = await lerCapa(jogo);

  return (
    <div style={{ ...fundo, gap: 56 }}>
      {capa && <img src={capa} width={345} height={518} style={{ borderRadius: 12 }} />}
      <div style={{ display: "flex", flex: 1, flexDirection: "column" }}>
        <div style={{ display: "flex", fontSize: 28, color: CINZA }}>{NOME_DO_SITE}</div>
        <div
          style={{
            display: "flex",
            marginTop: 40,
            fontSize: jogo.titulo.length > 30 ? 56 : 72,
            lineHeight: 1.1,
            letterSpacing: "-0.03em",
          }}
        >
          {jogo.titulo}
        </div>
        <div style={{ display: "flex", marginTop: 24, fontSize: 32, color: CINZA }}>
          {`${jogo.plataforma} · ${jogo.genero}`}
        </div>
        <div style={{ display: "flex", flexDirection: "column", marginTop: "auto" }}>
          <div style={{ display: "flex", fontSize: 40 }}>{rotuloStatus[jogo.status]}</div>
          <div style={{ display: "flex", marginTop: 8, fontSize: 32, color: CINZA }}>
            {numerosDoJogo(jogo).join(" · ")}
          </div>
        </div>
      </div>
    </div>
  );
}

async function ImagemDaLista(titulo: string, jogos: Jogo[], totais: Total[]) {
  // Os mais jogados primeiro
  const comCapa = jogos
    .filter((jogo) => jogo.capa)
    .toSorted((a, b) => (b.horas ?? 0) - (a.horas ?? 0));
  const capas = await Promise.all(comCapa.slice(0, 5).map(lerCapa));

  return (
    <div style={{ ...fundo, flexDirection: "column", justifyContent: "space-between" }}>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", fontSize: 80, letterSpacing: "-0.03em" }}>{titulo}</div>
        <div style={{ display: "flex", marginTop: 12, fontSize: 34, color: CINZA }}>
          {resumirTotais(jogos, totais)}
        </div>
      </div>
      <div style={{ display: "flex", gap: 22 }}>
        {capas.map((capa, indice) => (
          <img key={indice} src={capa} width={200} height={300} style={{ borderRadius: 10 }} />
        ))}
      </div>
    </div>
  );
}
