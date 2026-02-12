import type { Categoria, Produto } from '../../types/produto';

export interface IProdutoService {
  getCategorias(): Promise<Categoria[]>;
  getProdutosFiltrados(grupo: string, termoBusca: string): Promise<Produto[]>;
}
