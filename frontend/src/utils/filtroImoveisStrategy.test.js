import { describe, it, expect } from 'vitest';
import { aplicarEstrategiaImoveis } from './filtroImoveisStrategy';

describe('Padrão Strategy - filtroImoveisStrategy', () => {
  const listaMock = [
    { id: 1, titulo: 'Casa Ponta Negra', finalidade: 'venda', preco: 1250000 },
    { id: 2, titulo: 'Apto Via Costeira', finalidade: 'aluguel', preco: 4200 },
    { id: 3, titulo: 'Kitnet Lagoa Nova', finalidade: 'aluguel', preco: 1500 },
  ];

  it('deve ordenar imóveis pelo menor preço sem alterar o array original', () => {
    const resultado = aplicarEstrategiaImoveis(listaMock, 'menorPreco');
    expect(resultado.map((i) => i.id)).toEqual([3, 2, 1]);
    expect(listaMock[0].id).toBe(1);
  });

  it('deve filtrar apenas imóveis para aluguel', () => {
    const resultado = aplicarEstrategiaImoveis(listaMock, 'apenasAluguel');
    expect(resultado).toHaveLength(2);
    expect(resultado.every((i) => i.finalidade === 'aluguel')).toBe(true);
  });

  it('deve retornar a lista padrão caso receba um critério inexistente', () => {
    const resultado = aplicarEstrategiaImoveis(listaMock, 'criterioInvalido');
    expect(resultado).toHaveLength(3);
  });
});