import { useEffect, useState, useMemo } from 'react';
import type { Categoria, Produto } from '../types/produto';
import { useProdutoService } from '../context/ProdutoServiceContext';

const LIMITE_TODAS = 9;

export function useMenuPageData() {
  const service = useProdutoService();
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [categoriaSelecionada, setCategoriaSelecionada] = useState('');
  const [busca, setBusca] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    service
      .getCategorias()
      .then(setCategorias)
      .catch((e) => setError(e instanceof Error ? e.message : 'Erro ao carregar categorias'));
  }, [service]);

  useEffect(() => {
    setLoading(true);
    service
      .getProdutosFiltrados(categoriaSelecionada, busca)
      .then((list) => {
        setProdutos(list);
        setError(null);
      })
      .catch((e) => setError(e instanceof Error ? e.message : 'Erro ao carregar produtos'))
      .finally(() => setLoading(false));
  }, [service, categoriaSelecionada, busca]);

  const produtosExibidos = useMemo(() => {
    if (categoriaSelecionada) return produtos;
    return produtos.slice(0, LIMITE_TODAS);
  }, [produtos, categoriaSelecionada]);

  const tituloCategoria = useMemo(() => {
    if (!categoriaSelecionada) return 'Todos os produtos';
    const cat = categorias.find((c) => c.grupo === categoriaSelecionada);
    return cat ? `Categoria: ${cat.label}` : categoriaSelecionada;
  }, [categoriaSelecionada, categorias]);

  return {
    categorias,
    produtosExibidos,
    loading,
    error,
    tituloCategoria,
    categoriaSelecionada,
    setCategoriaSelecionada,
    busca,
    setBusca,
  };
}
