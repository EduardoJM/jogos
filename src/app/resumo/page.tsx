import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Barras, Colunas } from "@/components/Graficos";
import { Navegacao } from "@/components/Navegacao";
import { metadadosDoResumo } from "@/lib/compartilhamento";
import { contar, formatarHoras } from "@/lib/jogos";
import { resumirJogos } from "@/lib/resumo";

export function generateMetadata(): Metadata {
  return { title: "Resumo", ...metadadosDoResumo() };
}

export default function Resumo() {
  const resumo = resumirJogos();
  const { destaque } = resumo;
  const numeros = [
    ["Jogos", resumo.jogos.length],
    ["Platinados", resumo.platinados],
    ["Horas", Math.round(resumo.horas)],
    ["Conquistas", resumo.conquistas],
  ] as const;

  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Resumo dos jogos</h1>
      <Navegacao atual="/resumo" />

      <dl className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-4">
        {numeros.map(([rotulo, valor]) => (
          <div key={rotulo}>
            <dt className="text-sm text-zinc-600 dark:text-zinc-400">{rotulo}</dt>
            <dd className="mt-1 text-3xl font-semibold tracking-tight">
              {valor.toLocaleString("pt-BR")}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-12 grid gap-12 sm:grid-cols-2">
        <Secao titulo="Jogos por status">
          <Barras itens={resumo.porStatus} />
        </Secao>
        <Secao titulo="Jogos por gênero">
          <Barras itens={resumo.porGenero} />
        </Secao>

        {resumo.maisJogados.length > 0 && (
          <Secao
            titulo="Horas nos mais jogados"
            larga
            nota={
              <>
                {destaque && (
                  <>
                    <Link href={`/jogos/${destaque.slug}`} className="text-foreground underline">
                      {destaque.titulo}
                    </Link>{" "}
                    fica fora do gráfico por ter muito mais que os outros:{" "}
                    {formatarHoras(destaque.horas)},{" "}
                    {Math.round((destaque.horas / resumo.horas) * 100)}% do total.{" "}
                  </>
                )}
                {resumo.semHoras > 0 &&
                  `${contar(resumo.semHoras, "jogo não tem", "jogos não têm")} horas registradas.`}
              </>
            }
          >
            <Barras itens={resumo.maisJogados} />
          </Secao>
        )}

        {resumo.conquistasPorAno.length > 0 && (
          <Secao titulo="Conquistas por ano" larga nota="Só dos jogos platinados.">
            <Colunas itens={resumo.conquistasPorAno} />
          </Secao>
        )}

        <Secao titulo="Jogos por plataforma" larga>
          <Barras itens={resumo.porPlataforma} />
        </Secao>
      </div>
    </main>
  );
}

type SecaoProps = { titulo: string; nota?: ReactNode; larga?: boolean; children: ReactNode };

function Secao({ titulo, nota, larga, children }: SecaoProps) {
  return (
    <section className={larga ? "sm:col-span-2" : undefined}>
      <h2 className="text-lg font-semibold tracking-tight">{titulo}</h2>
      {nota && <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{nota}</p>}
      <div className="mt-5">{children}</div>
    </section>
  );
}
