import type { Produto } from '../../types/produto';

export interface IProdutoRepository {
  getTodos(): Promise<Produto[]>;
}
