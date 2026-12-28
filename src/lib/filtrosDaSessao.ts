// Só para o navegador: guarda os filtros de cada aba até ela ser fechada, para o link
// de voltar da página do jogo.

const chave = (caminho: string) => `filtros:${caminho}`;

export function guardarFiltros(caminho: string, query: string) {
  try {
    sessionStorage.setItem(chave(caminho), query);
  } catch {
    // Armazenamento bloqueado: o link de voltar abre a lista completa
  }
}

export function lerFiltros(caminho: string): string {
  try {
    return sessionStorage.getItem(chave(caminho)) ?? "";
  } catch {
    return "";
  }
}
