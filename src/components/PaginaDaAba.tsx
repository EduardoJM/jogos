import Link from "next/link";
import { ListaDeJogos } from "@/components/ListaDeJogos";
import { abaNaoIniciados, abas, jogosDaAba, type Aba } from "@/lib/abas";
import { resumirConquistas } from "@/lib/conquistas";

export function PaginaDaAba({ aba }: { aba: Aba }) {
  const jogos = jogosDaAba(aba);

  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">{aba.titulo}</h1>

      <nav
        aria-label="Listas de jogos"
        className="mt-6 flex gap-6 border-b border-zinc-200 dark:border-zinc-800"
      >
        {abas.map((item) => (
          <Link
            key={item.caminho}
            href={item.caminho}
            aria-current={item === aba ? "page" : undefined}
            className="-mb-px border-b-2 border-transparent pb-3 text-sm text-zinc-600 hover:text-foreground aria-[current=page]:border-foreground aria-[current=page]:font-medium aria-[current=page]:text-foreground dark:text-zinc-400"
          >
            {item.rotulo} ({jogosDaAba(item).length})
          </Link>
        ))}
      </nav>

      {jogos.length === 0 ? (
        <p className="mt-6">Nenhum jogo nesta lista.</p>
      ) : (
        <ListaDeJogos
          jogos={jogos}
          conquistas={resumirConquistas(jogos)}
          soQuantidade={aba === abaNaoIniciados}
        />
      )}
    </main>
  );
}
