import Image from "next/image";
import type { ResumoDeConquistas } from "@/lib/conquistas";

export function ResumoDasConquistas({ total, icones }: ResumoDeConquistas) {
  return (
    <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1">
      <div className="flex gap-1">
        {icones.map((icone) => (
          <Image
            key={icone}
            src={icone}
            alt=""
            width={64}
            height={64}
            className="size-6 rounded-sm bg-zinc-200 dark:bg-zinc-800"
          />
        ))}
      </div>
      <p className="text-xs text-zinc-600 dark:text-zinc-400">
        {total} {total === 1 ? "conquista" : "conquistas"}
      </p>
    </div>
  );
}
