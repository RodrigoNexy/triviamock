import type { Categoria, Produto } from '../types/produto';
import type { IProdutoRepository } from './ports/IProdutoRepository';

export class ProdutoService {
  private readonly repository: IProdutoRepository;

  constructor(repository: IProdutoRepository) {
    this.repository = repository;
  }

  async getCategorias(): Promise<Categoria[]> {
    const produtos = await this.repository.getTodos();
    const grupos = [...new Set(produtos.map((p) => p.Grupo))].sort();
    return grupos.map((grupo) => ({
      grupo,
      label: grupo.charAt(0) + grupo.slice(1).toLowerCase(),
    }));
  }

  async getProdutosFiltrados(grupo: string, termoBusca: string): Promise<Produto[]> {
    const todos = await this.repository.getTodos();
    const porCategoria = this.filtrarPorCategoria(todos, grupo);
    return this.filtrarPorTermo(porCategoria, termoBusca);
  }

  private filtrarPorCategoria(produtos: Produto[], grupo: string): Produto[] {
    if (!grupo || grupo === 'Todas') return produtos;
    return produtos.filter((p) => p.Grupo === grupo);
  }

  private filtrarPorTermo(produtos: Produto[], termo: string): Produto[] {
    if (!termo.trim()) return produtos;
    const t = termo.trim().toLowerCase();
    return produtos.filter((p) => p.Descricao.toLowerCase().includes(t));
  }
}
