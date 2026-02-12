import type { Produto, ProdutoRaw } from '../../types/produto';
import type { IProdutoRepository } from '../ports/IProdutoRepository';

const PRODUTOS_URL = '/produtos.json';

function toId(raw: ProdutoRaw): string {
  return `prod-${raw.CodigoInterno}`;
}

function toProduto(raw: ProdutoRaw): Produto {
  return {
    ...raw,
    id: toId(raw),
  };
}

export class JsonProdutoRepository implements IProdutoRepository {
  private cache: Produto[] | null = null;

  async getTodos(): Promise<Produto[]> {
    if (this.cache) return this.cache;
    const res = await fetch(PRODUTOS_URL);
    if (!res.ok) throw new Error('Falha ao carregar produtos');
    const raw: ProdutoRaw[] = await res.json();
    this.cache = raw.map(toProduto);
    return this.cache;
  }
}
