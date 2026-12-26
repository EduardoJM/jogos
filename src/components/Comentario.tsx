import Markdown from "react-markdown";

/** HTML dentro do Markdown não é interpretado. */
export function Comentario({ texto }: { texto: string }) {
  return (
    <section aria-labelledby="titulo-do-comentario" className="mt-12">
      <h2 id="titulo-do-comentario" className="text-xl font-semibold tracking-tight">
        Comentário
      </h2>
      <div className="mt-4 space-y-4 leading-7 [&_a]:underline [&_blockquote]:border-l-2 [&_blockquote]:border-zinc-300 [&_blockquote]:pl-4 dark:[&_blockquote]:border-zinc-700 [&_h3]:pt-2 [&_h3]:font-semibold [&_ol]:list-decimal [&_ol]:pl-6 [&_ul]:list-disc [&_ul]:pl-6">
        <Markdown components={{ h1: "h3", h2: "h3" }}>{texto}</Markdown>
      </div>
    </section>
  );
}
