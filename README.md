# Jogos

Lista de jogos jogados, feita em Next.js e gerada como site estático (SSG).

- `npm run dev`: desenvolvimento em http://localhost:3000
- `npm run build`: gera o site estático em `out/`
- `npm start`: serve a pasta `out/` localmente

## Adicionar um jogo

Inclua um item em `src/data/jogos.json` e rode o build de novo. O `slug` vira a
URL (`/jogos/<slug>`) e precisa ser único. `status` pode ser `zerado`, `jogando`
ou `abandonado`. `nota`, `horas`, `concluidoEm` e `comentario` são opcionais.
