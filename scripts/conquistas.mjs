// Lê na Steam as conquistas dos jogos platinados e salva no projeto:
//   src/data/conquistas.json e public/conquistas/<slug>/
// Uso: npm run conquistas            (todos os platinados com steamAppId)
//      npm run conquistas -- portal  (só os slugs informados)
import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { parse } from "yaml";

const PERFIL = "76561198146153328";
const ICONES = "https://shared.fastly.steamstatic.com/community_assets/images/apps";
const JOGOS = new URL("../content/jogos/", import.meta.url);
const ARQUIVO = new URL("../src/data/conquistas.json", import.meta.url);
const PASTA = new URL("../public/conquistas/", import.meta.url);

async function buscar(url) {
  const resposta = await fetch(url, { signal: AbortSignal.timeout(30_000) });
  if (!resposta.ok) throw new Error(`${resposta.status} em ${url}`);
  return resposta;
}

/** A página traz os dados em JSON, dentro de <script id="valve-ssr-data">. */
async function lerPagina(appId) {
  const url = `https://steamcommunity.com/profiles/${PERFIL}/achievements/${appId}?l=brazilian`;
  const html = await (await buscar(url)).text();
  const json = html.match(/<script[^>]*id="valve-ssr-data"[^>]*>(.*?)<\/script>/s)?.[1];
  if (!json) throw new Error("a página da Steam mudou de formato");

  const consultas = JSON.parse(JSON.parse(json).renderContext.queryData).queries;
  const dados = consultas
    .filter(({ queryKey }) => queryKey[0] === "achievements" && queryKey[1] === appId)
    .map(({ state }) => state.data);
  const lista = dados.find((item) => item?.groups?.[0]?.achievements)?.groups;
  const desbloqueios = dados.find((item) => item?.achievements && !Array.isArray(item.groups));
  if (!lista || !desbloqueios) throw new Error("não encontrei as conquistas na página");

  return lista
    .flatMap((grupo) => grupo.achievements)
    .filter((conquista) => !conquista.archived)
    .map((conquista) => ({
      ...conquista,
      momento: desbloqueios.achievements[conquista.internal_key]?.unlock_time ?? 0,
    }));
}

const emData = (segundos) =>
  new Date(segundos * 1000).toLocaleDateString("sv-SE", { timeZone: "America/Sao_Paulo" });

async function baixarIcones(appId, slug, conquistas) {
  const nomes = [...new Set(conquistas.map((conquista) => conquista.icon_achieved))];
  const icones = [];
  for (let i = 0; i < nomes.length; i += 8) {
    await Promise.all(
      nomes.slice(i, i + 8).map(async (nome) => {
        if (!/^[\w-]+\.\w+$/.test(nome)) throw new Error(`ícone com nome inesperado: ${nome}`);
        const icone = await buscar(`${ICONES}/${appId}/${nome}`);
        icones.push([nome, Buffer.from(await icone.arrayBuffer())]);
      }),
    );
  }

  // Só troca a pasta depois de baixar tudo, para uma falha não apagar os ícones atuais
  const pasta = new URL(`${slug}/`, PASTA);
  await rm(pasta, { recursive: true, force: true });
  await mkdir(pasta, { recursive: true });
  for (const [nome, icone] of icones) await writeFile(new URL(nome, pasta), icone);
}

/** Os dados ficam no topo de cada arquivo, entre duas linhas ---. */
async function lerJogo(nome) {
  const topo = (await readFile(new URL(nome, JOGOS), "utf8")).match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!topo) throw new Error(`content/jogos/${nome}: faltam os dados no topo`);
  return { slug: nome.slice(0, -3), ...parse(topo[1]) };
}

const nomes = (await readdir(JOGOS)).filter((nome) => nome.endsWith(".md"));
const jogos = await Promise.all(nomes.map(lerJogo));
const salvas = JSON.parse(await readFile(ARQUIVO, "utf8").catch(() => "{}"));
const pedidos = process.argv.slice(2);

for (const pedido of pedidos) {
  const jogo = jogos.find(({ slug }) => slug === pedido);
  const problema =
    (!jogo && `não existe content/jogos/${pedido}.md`) ||
    (jogo.status !== "platinado" && "o jogo não está como platinado") ||
    (!jogo.steamAppId && "falta o steamAppId");
  if (!problema) continue;
  console.error(`${pedido}: ${problema}`);
  process.exitCode = 1;
}

for (const { slug, steamAppId, status } of jogos) {
  if (!steamAppId || status !== "platinado") continue;
  if (pedidos.length > 0 && !pedidos.includes(slug)) continue;

  try {
    const conquistas = await lerPagina(steamAppId);
    await baixarIcones(steamAppId, slug, conquistas);
    salvas[slug] = conquistas
      .sort((a, b) => b.momento - a.momento)
      .map(({ name, description, icon_achieved, momento }) => ({
        nome: name,
        descricao: description || undefined,
        icone: `/conquistas/${slug}/${icon_achieved}`,
        data: momento ? emData(momento) : undefined,
      }));
    console.log(`${slug}: ${conquistas.length} conquistas`);
  } catch (erro) {
    // Mantém o que já estava salvo desse jogo
    console.error(`${slug}: ${erro.message}`);
    process.exitCode = 1;
  }
}

await writeFile(ARQUIVO, `${JSON.stringify(salvas, null, 2)}\n`);
