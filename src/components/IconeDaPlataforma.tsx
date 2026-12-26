import { FaDesktop, FaGamepad, FaPlaystation, FaXbox } from "react-icons/fa6";

/** Vale o começo do nome: "PlayStation" cobre "PlayStation 2", "PlayStation 5" etc. */
const icones = [
  { prefixo: "PC", Icone: FaDesktop },
  { prefixo: "PlayStation", Icone: FaPlaystation },
  { prefixo: "Xbox", Icone: FaXbox },
];

export function IconeDaPlataforma({ plataforma }: { plataforma: string }) {
  const Icone = icones.find(({ prefixo }) => plataforma.startsWith(prefixo))?.Icone ?? FaGamepad;
  return <Icone aria-hidden="true" className="size-5 shrink-0" />;
}
