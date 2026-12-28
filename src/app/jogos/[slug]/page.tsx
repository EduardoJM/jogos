import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Capa } from "@/components/Capa";
import { Comentario } from "@/components/Comentario";
import { Conquistas } from "@/components/Conquistas";
import { abaDoJogo } from "@/lib/abas";
import { buscarJogo, listarJogos } from "@/lib/arquivos";
import { metadadosDoJogo } from "@/lib/compartilhamento";
import { conquistasDoJogo } from "@/lib/conquistas";
import { formatarData, formatarHoras, linkDoHowLongToBeat, rotuloStatus } from "@/lib/jogos";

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
  const jogo = buscarJogo(slug)?.jogo;
  return jogo ? { title: jogo.titulo, ...metadadosDoJogo(jogo) } : {};
}

export default async function PaginaDoJogo({ params }: PageProps<"/jogos/[slug]">) {
  const { slug } = await params;
  const arquivo = buscarJogo(slug);
  if (!arquivo) notFound();

  const { jogo, comentario } = arquivo;
  const aba = abaDoJogo(jogo);
  const conquistas = conquistasDoJogo(jogo).map((conquista) => ({
    ...conquista,
    data: conquista.data && formatarData(conquista.data),
  }));
  const detalhes = [
    ["Franquia", jogo.franquia],
    ["Plataforma", jogo.plataforma],
    ["Gênero", jogo.genero],
    ["Status", rotuloStatus[jogo.status]],
    ["Nota", jogo.nota !== undefined && `${jogo.nota}/10`],
    ["Tempo de jogo", jogo.horas !== undefined && formatarHoras(jogo.horas)],
    ["Concluído em", jogo.concluidoEm && formatarData(jogo.concluidoEm)],
  ].filter(([, valor]) => valor);

  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-16">
      <Link href={aba.caminho} className="text-sm text-zinc-600 hover:underline dark:text-zinc-400">
        ← {aba.titulo}
      </Link>
      <div className="mt-6 flex flex-col gap-8 sm:flex-row">
        <Capa jogo={jogo} className="w-48 self-start" alt={`Capa de ${jogo.titulo}`} loading="eager" />
        <div className="flex-1">
          <h1 className="text-3xl font-semibold tracking-tight">{jogo.titulo}</h1>
          <dl className="mt-8 grid grid-cols-2 gap-6">
            {detalhes.map(([rotulo, valor]) => (
              <div key={String(rotulo)}>
                <dt className="text-sm text-zinc-600 dark:text-zinc-400">{rotulo}</dt>
                <dd className="mt-1 font-medium">{valor}</dd>
              </div>
            ))}
          </dl>
          <a
            href={linkDoHowLongToBeat(jogo)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-block text-sm text-zinc-600 underline hover:text-foreground dark:text-zinc-400"
          >
            Ver duração no HowLongToBeat
            <span className="sr-only"> (abre em nova aba)</span>
            <span aria-hidden> ↗</span>
          </a>
        </div>
      </div>
      {comentario && <Comentario texto={comentario} />}
      {conquistas.length > 0 && <Conquistas conquistas={conquistas} />}
    </main>
  );
}
