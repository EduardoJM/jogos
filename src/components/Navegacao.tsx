import Link from "next/link";
import { abas, jogosDaAba } from "@/lib/abas";

export function Navegacao({ atual }: { atual: string }) {
  const paginas = [
    ...abas.map((aba) => ({ ...aba, quantidade: jogosDaAba(aba).length })),
    { caminho: "/resumo", rotulo: "Resumo", quantidade: undefined },
  ];

  return (
    <nav
      aria-label="Páginas"
      className="mt-6 flex flex-wrap gap-x-2 border-b sm:gap-x-6 border-zinc-200 dark:border-zinc-800"
    >
      {paginas.map(({ caminho, rotulo, quantidade }) => (
        <Link
          key={caminho}
          href={caminho}
          aria-current={caminho === atual ? "page" : undefined}
          className="-mb-px whitespace-nowrap border-b-2 border-transparent pb-3 text-sm text-zinc-600 hover:text-foreground aria-[current=page]:border-foreground aria-[current=page]:font-medium aria-[current=page]:text-foreground dark:text-zinc-400"
        >
          {rotulo}
          {quantidade !== undefined && (
            <>
              {" "}
              <span className="block sm:inline">({quantidade})</span>
            </>
          )}
        </Link>
      ))}
    </nav>
  );
}
