import { ListaDeJogos } from "@/components/ListaDeJogos";
import { listarJogos } from "@/lib/jogos";

export default function Home() {
  const jogos = listarJogos();

  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Jogos jogados</h1>
      {jogos.length === 0 ? (
        <p className="mt-10">
          Nenhum jogo ainda. Adicione o primeiro em <code>src/data/jogos.json</code>.
        </p>
      ) : (
        <ListaDeJogos jogos={jogos} />
      )}
    </main>
  );
}
