import { useState } from 'react';
import type { Produto } from '../../types/produto';
import { useCart } from '../../context/CartContext';
import { IconBebida, getTipoPorGrupo } from '../atoms/IconBebida';
import { QuantitySelector } from '../molecules/QuantitySelector';
import { Button } from '../atoms/Button';

interface ProductCardProps {
  produto: Produto;
}

function formatPreco(valor: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(valor);
}

export function ProductCard({ produto }: ProductCardProps) {
  const [quantidade, setQuantidade] = useState(1);
  const { adicionar } = useCart();
  const tipo = getTipoPorGrupo(produto.Grupo);

  const handleAdicionar = () => {
    adicionar(produto, quantidade);
  };

  return (
    <article className="bg-white rounded-[5px] p-2.5 min-h-[400px] mt-2.5 mx-[5px] flex flex-col items-center justify-between overflow-hidden shadow-[0_2px_2px_rgba(0,0,0,0.8)]">
      <div className="w-full aspect-square bg-white flex items-center justify-center shrink-0">
        {produto.imagem ? (
          <img
            src={produto.imagem}
            alt={produto.Descricao}
            className="w-full h-full object-contain"
          />
        ) : (
          <IconBebida tipo={tipo} className="w-full h-full text-slate-300" />
        )}
      </div>
      <div className="p-2.5 flex flex-col gap-2 flex-1 w-full text-center shrink-0">
        <h3 className="font-bold text-slate-900 text-base leading-tight line-clamp-2">
          {produto.Descricao}
        </h3>
        <p className="text-slate-500 text-sm">{formatPreco(produto.valor)}</p>
        <div className="flex items-center justify-center gap-2">
          <QuantitySelector
            value={quantidade}
            onChange={setQuantidade}
            min={1}
            max={99}
            size="lg"
            variant="cart"
          />
        </div>
        <Button
          variant="primary"
          size="lg"
          className="w-full mt-auto rounded-lg"
          onClick={handleAdicionar}
        >
          Adicionar
        </Button>
      </div>
    </article>
  );
}
