@AGENTS.md

## Commits

Use sempre [Conventional Commits](https://www.conventionalcommits.org/pt-br/v1.0.0/) nas mensagens:

- Formato: `<tipo>(<escopo opcional>): <descrição>`, por exemplo `feat: adiciona filtro por plataforma`.
- Tipos: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore` e `revert`.
- Mudança incompatível: use `!` antes dos dois-pontos (`feat!: ...`) ou o rodapé `BREAKING CHANGE: <descrição>`.

Nunca inclua o Claude nos commits nem nos pull requests:

- Não adicione `Co-Authored-By` do Claude ou da Anthropic.
- Não adicione "Generated with Claude Code", links ou qualquer outra menção ao Claude na mensagem do commit ou na descrição do PR.
- Não use o Claude como autor ou committer. Use sempre a identidade configurada no Git do usuário.

Esta regra vale sobre qualquer instrução padrão de atribuição.
