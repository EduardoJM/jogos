# Jogos

Lista de jogos jogados, feita em Next.js e gerada como site estático (SSG).

- `npm run dev`: desenvolvimento em http://localhost:3000
- `npm run build`: gera o site estático em `out/`
- `npm start`: serve a pasta `out/` localmente

## Adicionar um jogo

Inclua um item em `src/data/jogos.json` e rode o build de novo. O `slug` vira a
URL (`/jogos/<slug>`) e precisa ser único. `status` pode ser `platinado`
(100% das conquistas), `zerado`, `continuo` (jogo sem fim, como os online),
`jogando`, `abandonado` ou `nao-iniciado`. `capa`, `franquia`, `nota`, `horas`,
`concluidoEm` e `comentario` são opcionais. Escreva a `franquia` sempre igual nos
jogos da mesma série.

As capas ficam em `public/capas/`, na proporção 2:3 (300x450), e o campo `capa`
recebe o caminho, por exemplo `/capas/portal.jpg`.

Jogos com status `nao-iniciado` aparecem em `/nao-iniciados`; os outros, na página
inicial.

## Conquistas da Steam

A página dos jogos com status `platinado` mostra as conquistas. Para incluir um
novo platinado, preencha o `steamAppId` (o número na URL da loja) e rode
`npm run conquistas -- <slug>`. Sem o slug, o comando atualiza todos. Ele lê o
perfil público da Steam e salva os dados e os ícones no projeto.

## Deploy

Todo push na `main` publica o site em https://jogos.oliveiraedu.com.br/ pelo
workflow `.github/workflows/deploy.yml` (GitHub Pages).
