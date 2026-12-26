"use client";

import * as Select from "@radix-ui/react-select";
import { useId } from "react";
import { FaCheck, FaChevronDown } from "react-icons/fa6";
import { IconeDaPlataforma } from "@/components/IconeDaPlataforma";

// O Radix não aceita item com valor vazio
const TODAS = "todas";

type Props = {
  rotulo: string;
  opcoes: string[];
  valor: string;
  aoMudar: (valor: string) => void;
  /** Onde o menu é montado. Dentro de um dialog modal, precisa ser o próprio dialog. */
  container?: HTMLElement | null;
};

export function SelectDePlataforma({ rotulo, opcoes, valor, aoMudar, container }: Props) {
  const idDoRotulo = useId();

  return (
    <div className="flex flex-col gap-1 text-sm">
      <span id={idDoRotulo}>{rotulo}</span>
      <Select.Root
        value={valor || TODAS}
        onValueChange={(novo) => aoMudar(novo === TODAS ? "" : novo)}
      >
        <Select.Trigger
          aria-labelledby={idDoRotulo}
          className="flex w-full cursor-pointer items-center justify-between gap-2 rounded border border-zinc-300 bg-background px-3 py-2 text-base sm:text-sm dark:border-zinc-700"
        >
          <Select.Value>
            <Opcao plataforma={valor} />
          </Select.Value>
          <Select.Icon>
            <FaChevronDown aria-hidden="true" className="size-3" />
          </Select.Icon>
        </Select.Trigger>
        <Select.Portal container={container}>
          <Select.Content
            position="popper"
            sideOffset={4}
            className="z-10 max-h-(--radix-select-content-available-height) w-(--radix-select-trigger-width) overflow-hidden rounded border border-zinc-300 bg-background text-foreground shadow-lg dark:border-zinc-700"
          >
            <Select.Viewport className="p-1">
              {[TODAS, ...opcoes].map((opcao) => (
                <Select.Item
                  key={opcao}
                  value={opcao}
                  className="flex cursor-pointer items-center justify-between gap-2 rounded px-2 py-2 text-base outline-none select-none data-highlighted:bg-zinc-100 sm:text-sm dark:data-highlighted:bg-zinc-800"
                >
                  <Select.ItemText>
                    <Opcao plataforma={opcao === TODAS ? "" : opcao} />
                  </Select.ItemText>
                  <Select.ItemIndicator>
                    <FaCheck aria-hidden="true" className="size-3" />
                  </Select.ItemIndicator>
                </Select.Item>
              ))}
            </Select.Viewport>
          </Select.Content>
        </Select.Portal>
      </Select.Root>
    </div>
  );
}

function Opcao({ plataforma }: { plataforma: string }) {
  if (!plataforma) return "Todas";

  return (
    <span className="flex items-center gap-2">
      <IconeDaPlataforma plataforma={plataforma} />
      {plataforma}
    </span>
  );
}
