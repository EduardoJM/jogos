import Image from "next/image";
import type { Jogo } from "@/lib/jogos";

type Props = {
  jogo: Jogo;
  className: string;
  /** Texto alternativo; vazio quando o título já aparece ao lado */
  alt?: string;
  loading?: "lazy" | "eager";
};

export function Capa({ jogo, className, alt = "", loading }: Props) {
  const classes = `aspect-2/3 shrink-0 rounded bg-zinc-200 object-cover dark:bg-zinc-800 ${className}`;
  if (!jogo.capa) return <div className={classes} />;

  return (
    <Image
      src={jogo.capa}
      alt={alt}
      width={300}
      height={450}
      loading={loading}
      className={classes}
    />
  );
}
