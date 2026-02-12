export interface ProdutoRaw {
  SuperGrupo: string;
  Grupo: string;
  CodigoInterno: number;
  CodigoBarras: number | null;
  Descricao: string;
  valor: number;
  imagem?: string;
}

export interface Produto extends ProdutoRaw {
  id: string;
}

export interface ItemCarrinho {
  produto: Produto;
  quantidade: number;
}

export interface Categoria {
  grupo: string;
  label: string;
}
