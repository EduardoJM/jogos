import Link from "next/link";
import { listarJogos, rotuloStatus } from "@/lib/jogos";

export default function Home() {
  const jogos = listarJogos();
  const zerados = jogos.filter((jogo) => jogo.status === "zerado").length;
  const horas = jogos.reduce((total, jogo) => total + (jogo.horas ?? 0), 0);

  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Jogos jogados</h1>
      <p className="mt-2 text-zinc-600 dark:text-zinc-400">
        {jogos.length} jogos, {zerados} zerados, {horas} horas
      </p>

      {jogos.length === 0 ? (
        <p className="mt-10">
          Nenhum jogo ainda. Adicione o primeiro em <code>src/data/jogos.json</code>.
        </p>
      ) : (
        <ul className="mt-10 divide-y divide-zinc-200 border-y border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
          {jogos.map((jogo) => (
            <li key={jogo.slug}>
              <Link
                href={`/jogos/${jogo.slug}`}
                className="group flex items-center justify-between gap-4 py-4"
              >
                <div>
                  <h2 className="font-medium group-hover:underline">{jogo.titulo}</h2>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">
                    {jogo.plataforma} · {jogo.genero}
                  </p>
                </div>
                <div className="shrink-0 text-right text-sm">
                  <p>{rotuloStatus[jogo.status]}</p>
                  {jogo.nota !== undefined && (
                    <p className="text-zinc-600 dark:text-zinc-400">Nota {jogo.nota}/10</p>
                  )}
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
