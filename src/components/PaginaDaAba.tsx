import { ListaDeJogos } from "@/components/ListaDeJogos";
import { Navegacao } from "@/components/Navegacao";
import { jogosDaAba, type Aba } from "@/lib/abas";
import { resumirConquistas } from "@/lib/conquistas";

export function PaginaDaAba({ aba }: { aba: Aba }) {
  const jogos = jogosDaAba(aba);

  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">{aba.titulo}</h1>

      <Navegacao atual={aba.caminho} />

      {jogos.length === 0 ? (
        <p className="mt-6">Nenhum jogo nesta lista.</p>
      ) : (
        <ListaDeJogos
          caminho={aba.caminho}
          jogos={jogos}
          conquistas={resumirConquistas(jogos)}
          totais={aba.totais}
        />
      )}
    </main>
  );
}
