import { createContext, useContext, type ReactNode } from 'react';
import type { IProdutoService } from '../services/ports/IProdutoService';

const ProdutoServiceContext = createContext<IProdutoService | null>(null);

export function ProdutoServiceProvider({
  service,
  children,
}: {
  service: IProdutoService;
  children: ReactNode;
}) {
  return (
    <ProdutoServiceContext.Provider value={service}>
      {children}
    </ProdutoServiceContext.Provider>
  );
}

export function useProdutoService(): IProdutoService {
  const ctx = useContext(ProdutoServiceContext);
  if (!ctx) throw new Error('useProdutoService deve ser usado dentro de ProdutoServiceProvider');
  return ctx;
}
