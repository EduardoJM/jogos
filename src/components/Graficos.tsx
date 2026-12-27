import Link from "next/link";
import type { Item } from "@/lib/resumo";

const formatar = (valor: number) => valor.toLocaleString("pt-BR", { maximumFractionDigits: 1 });
const maiorValor = (itens: Item[]) => Math.max(1, ...itens.map((item) => item.valor));

/** Barras horizontais, com o valor na ponta de cada uma. */
export function Barras({ itens }: { itens: Item[] }) {
  const maior = maiorValor(itens);

  return (
    <ul className="space-y-3">
      {itens.map((item) => (
        <li key={item.href ?? item.nome} className="text-sm">
          {item.href ? (
            <Link href={item.href} className="hover:underline">
              {item.nome}
            </Link>
          ) : (
            item.nome
          )}
          {/* A folga à direita é o espaço do valor quando a barra ocupa tudo */}
          <div className="mt-1 flex items-center gap-2 pr-12">
            <div
              className="h-3 min-w-0.5 rounded-r bg-amber-600"
              style={{ width: `${(item.valor / maior) * 100}%` }}
            />
            <span className="-mr-12 tabular-nums text-zinc-600 dark:text-zinc-400">
              {formatar(item.valor)}
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Colunas em ordem de tempo, com o valor em cima de cada uma. */
export function Colunas({ itens }: { itens: Item[] }) {
  const maior = maiorValor(itens);

  return (
    <ol className="flex gap-0.5">
      {itens.map((item) => (
        <li key={item.nome} className="flex min-w-0 flex-1 flex-col-reverse items-center text-xs">
          <span className="w-full border-t border-zinc-200 pt-2 text-center tabular-nums text-zinc-600 dark:border-zinc-800 dark:text-zinc-400">
            <span className="hidden sm:inline">{item.nome}</span>
            <span aria-hidden className="sm:hidden">
              {`’${item.nome.slice(2)}`}
            </span>
            <span className="sr-only sm:hidden">{item.nome}</span>
          </span>
          <div className="flex h-44 w-full flex-col items-center justify-end">
            <span className="mb-1 tabular-nums">{formatar(item.valor)}</span>
            {item.valor > 0 && (
              <div
                className="min-h-0.5 w-full max-w-6 rounded-t bg-amber-600"
                style={{ height: `${(item.valor / maior) * 150}px` }}
              />
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
