import { JsonProdutoRepository } from './repositories/JsonProdutoRepository';
import { ProdutoService } from './ProdutoService';
import type { IProdutoService } from './ports/IProdutoService';

export type { IProdutoRepository } from './ports/IProdutoRepository';
export type { IProdutoService } from './ports/IProdutoService';
export { JsonProdutoRepository } from './repositories/JsonProdutoRepository';
export { ProdutoService } from './ProdutoService';

const repository = new JsonProdutoRepository();
const produtoService = new ProdutoService(repository);

export function getDefaultProdutoService(): IProdutoService {
  return produtoService;
}
