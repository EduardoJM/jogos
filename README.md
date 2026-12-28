# Jogos

Lista de jogos jogados, feita em Next.js e gerada como site estático (SSG).

- `npm run dev`: desenvolvimento em http://localhost:3000
- `npm run build`: gera o site estático em `out/`
- `npm start`: serve a pasta `out/` localmente

## Adicionar um jogo

Crie um arquivo em `content/jogos/`, com os dados no topo e, se quiser, um
comentário em Markdown embaixo:

```markdown
---
titulo: Portal
capa: /capas/portal.jpg
franquia: Portal
plataforma: PC
genero: Puzzle
status: zerado
horas: 16.7
---

Curto e **genial**.
```

O nome do arquivo vira a URL: `portal.md` abre em `/jogos/portal/`. `titulo`,
`plataforma`, `genero` e `status` são obrigatórios. `capa`, `franquia`, `nota`
(0 a 10), `horas`, `concluidoEm` (AAAA-MM-DD), `steamAppId` e `howLongToBeatId` são
opcionais. Se algum dado estiver errado, o build para e diz em qual arquivo.

`howLongToBeatId` é o número na URL do jogo no HowLongToBeat (em
`howlongtobeat.com/game/7230`, é `7230`). Sem ele, o link da página do jogo abre a
busca pelo título.

`status` pode ser `platinado` (100% das conquistas), `zerado`, `continuo` (jogo sem
fim, como os online), `jogando`, `abandonado` ou `nao-iniciado`. Escreva a
`franquia` e a `plataforma` sempre iguais nos jogos do mesmo grupo. Se um texto
tiver dois-pontos seguidos de espaço, coloque-o entre aspas.

As capas ficam em `public/capas/`, na proporção 2:3 (300x450), e o campo `capa`
recebe o caminho, por exemplo `/capas/portal.jpg`.

Jogos com status `nao-iniciado` aparecem em `/nao-iniciados`, e os `abandonado`, em
`/abandonados`; os outros, na página inicial.

## Resumo

A página `/resumo` mostra totais e gráficos por status, gênero, plataforma, horas e
conquistas. Tudo é calculado no build a partir dos jogos, sem nenhum passo manual.

## Compartilhamento

Cada página tem título, descrição e imagem próprios para redes sociais e mensagens.
As imagens saem em `/compartilhar/` e são geradas no build a partir dos dados e da
capa de cada jogo, sem nenhum passo manual.

## Conquistas da Steam

A página dos jogos com status `platinado` mostra as conquistas. Para incluir um
novo platinado, preencha o `steamAppId` (o número na URL da loja) e rode
`npm run conquistas -- <slug>`. Sem o slug, o comando atualiza todos. Ele lê o
perfil público da Steam e salva os dados e os ícones no projeto.

## Deploy

Todo push na `main` publica o site em https://jogos.oliveiraedu.com.br/ pelo
workflow `.github/workflows/deploy.yml` (GitHub Pages).
