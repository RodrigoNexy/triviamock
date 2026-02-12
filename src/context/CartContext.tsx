import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { ItemCarrinho, Produto } from '../types/produto';

interface CartContextValue {
  itens: ItemCarrinho[];
  total: number;
  quantidadeItens: number;
  adicionar: (produto: Produto, quantidade?: number) => void;
  remover: (produtoId: string) => void;
  alterarQuantidade: (produtoId: string, delta: number) => void;
  limpar: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [itens, setItens] = useState<ItemCarrinho[]>([]);

  const adicionar = useCallback((produto: Produto, quantidade = 1) => {
    setItens((prev) => {
      const idx = prev.findIndex((i) => i.produto.id === produto.id);
      const novaQty = idx >= 0 ? prev[idx].quantidade + quantidade : quantidade;
      if (novaQty <= 0) {
        return prev.filter((i) => i.produto.id !== produto.id);
      }
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantidade: novaQty };
        return next;
      }
      return [...prev, { produto, quantidade }];
    });
  }, []);

  const remover = useCallback((produtoId: string) => {
    setItens((prev) => prev.filter((i) => i.produto.id !== produtoId));
  }, []);

  const alterarQuantidade = useCallback((produtoId: string, delta: number) => {
    setItens((prev) => {
      const idx = prev.findIndex((i) => i.produto.id === produtoId);
      if (idx < 0) return prev;
      const novaQty = prev[idx].quantidade + delta;
      if (novaQty <= 0) return prev.filter((i) => i.produto.id !== produtoId);
      const next = [...prev];
      next[idx] = { ...next[idx], quantidade: novaQty };
      return next;
    });
  }, []);

  const limpar = useCallback(() => setItens([]), []);

  const total = useMemo(
    () => itens.reduce((acc, i) => acc + i.produto.valor * i.quantidade, 0),
    [itens]
  );

  const quantidadeItens = useMemo(
    () => itens.reduce((acc, i) => acc + i.quantidade, 0),
    [itens]
  );

  const value: CartContextValue = useMemo(
    () => ({
      itens,
      total,
      quantidadeItens,
      adicionar,
      remover,
      alterarQuantidade,
      limpar,
    }),
    [itens, total, quantidadeItens, adicionar, remover, alterarQuantidade, limpar]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart deve ser usado dentro de CartProvider');
  return ctx;
}
