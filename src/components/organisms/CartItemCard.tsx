import { X } from 'lucide-react';
import type { ItemCarrinho } from '../../types/produto';
import { useCart } from '../../context/CartContext';
import { IconBebida, getTipoPorGrupo } from '../atoms/IconBebida';
import { QuantitySelector } from '../molecules/QuantitySelector';

interface CartItemCardProps {
  item: ItemCarrinho;
}

function formatPreco(valor: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(valor);
}

export function CartItemCard({ item }: CartItemCardProps) {
  const { alterarQuantidade, remover } = useCart();
  const { produto, quantidade } = item;
  const tipo = getTipoPorGrupo(produto.Grupo);

  return (
    <div className="bg-white rounded-2xl shadow-md border border-slate-100 p-4 flex gap-4">
      <div className="w-28 h-28 shrink-0 rounded-xl overflow-hidden bg-slate-100">
        {produto.imagem ? (
          <img
            src={produto.imagem}
            alt={produto.Descricao}
            className="w-full h-full object-cover"
          />
        ) : (
          <IconBebida tipo={tipo} className="w-full h-full" />
        )}
      </div>
      <div className="flex-1 min-w-0 flex flex-col">
        <div className="flex justify-between items-start gap-2">
          <h3 className="font-bold text-slate-900 text-lg leading-tight">
            {produto.Descricao}
          </h3>
          <button
            type="button"
            onClick={() => remover(produto.id)}
            className="shrink-0 w-8 h-8 flex items-center justify-center rounded-lg text-slate-800 hover:bg-slate-100 touch-manipulation"
            aria-label={`Remover ${produto.Descricao} do carrinho`}
          >
            <X className="w-5 h-5" strokeWidth={2.5} />
          </button>
        </div>
        <div className="text-slate-500 text-sm mt-1 flex flex-col">
          <span>Preço Un.</span>
          <span className="text-green-600 font-bold">{formatPreco(produto.valor)}</span>
        </div>
        <div className="mt-2 flex justify-end">
          <QuantitySelector
            value={quantidade}
            onChange={(qty) => alterarQuantidade(produto.id, qty - quantidade)}
            min={1}
            max={99}
            size="md"
            variant="cart"
          />
        </div>
      </div>
    </div>
  );
}
