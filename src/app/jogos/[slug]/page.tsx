import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { buscarJogo, formatarData, listarJogos, rotuloStatus } from "@/lib/jogos";

export function generateStaticParams() {
  const jogos = listarJogos();
  // O build falha se a lista de params for vazia; o placeholder cai no notFound()
  if (jogos.length === 0) return [{ slug: "__placeholder__" }];
  return jogos.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/jogos/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return { title: buscarJogo(slug)?.titulo };
}

export default async function PaginaDoJogo({ params }: PageProps<"/jogos/[slug]">) {
  const { slug } = await params;
  const jogo = buscarJogo(slug);
  if (!jogo) notFound();

  const detalhes = [
    ["Plataforma", jogo.plataforma],
    ["Gênero", jogo.genero],
    ["Status", rotuloStatus[jogo.status]],
    ["Nota", jogo.nota !== undefined && `${jogo.nota}/10`],
    ["Tempo de jogo", jogo.horas !== undefined && `${jogo.horas} horas`],
    ["Concluído em", jogo.concluidoEm && formatarData(jogo.concluidoEm)],
  ].filter(([, valor]) => valor);

  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-16">
      <Link href="/" className="text-sm text-zinc-600 hover:underline dark:text-zinc-400">
        ← Todos os jogos
      </Link>
      <h1 className="mt-6 text-3xl font-semibold tracking-tight">{jogo.titulo}</h1>
      <dl className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-3">
        {detalhes.map(([rotulo, valor]) => (
          <div key={String(rotulo)}>
            <dt className="text-sm text-zinc-600 dark:text-zinc-400">{rotulo}</dt>
            <dd className="mt-1 font-medium">{valor}</dd>
          </div>
        ))}
      </dl>
      {jogo.comentario && <p className="mt-8 leading-7">{jogo.comentario}</p>}
    </main>
  );
}
