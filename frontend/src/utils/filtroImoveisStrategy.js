// frontend/src/utils/filtroImoveisStrategy.js

// Estratégias isoladas (cada função tem uma única responsabilidade - Alta Coesão)
const estrategiasOrdenacao = {
  padrao: (imoveis) => [...imoveis],

  menorPreco: (imoveis) =>
    [...imoveis].sort((a, b) => Number(a.preco || 0) - Number(b.preco || 0)),

  maiorPreco: (imoveis) =>
    [...imoveis].sort((a, b) => Number(b.preco || 0) - Number(a.preco || 0)),

  apenasAluguel: (imoveis) =>
    imoveis.filter((imovel) =>
      String(imovel.tipo || imovel.finalidade || '').toLowerCase().includes('alug')
    ),

  apenasVenda: (imoveis) =>
    imoveis.filter((imovel) =>
      String(imovel.tipo || imovel.finalidade || '').toLowerCase().includes('vend') ||
      String(imovel.tipo || imovel.finalidade || '').toLowerCase().includes('compr')
    ),
};

// Contexto que executa a estratégia escolhida sem depender de múltiplos if/else (Baixo Acoplamento)
export function aplicarEstrategiaImoveis(imoveis = [], criterio = 'padrao') {
  const estrategia = estrategiasOrdenacao[criterio] || estrategiasOrdenacao.padrao;
  return estrategia(imoveis);
}