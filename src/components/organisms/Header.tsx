import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '../../context/CartContext';

export function Header() {
  const { quantidadeItens } = useCart();

  return (
    <header className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-20">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        <Link
          to="/"
          className="flex items-center gap-2 shrink-0"
          aria-label="Trivion - Início"
        >
          <img
            src="/TrivionLogo.jpeg"
            alt="Trivion"
            className="h-16 sm:h-20 w-auto object-contain"
          />
        </Link>

        <Link
          to="/carrinho"
          className="relative flex items-center justify-center w-14 h-14 rounded-xl bg-slate-100 hover:bg-slate-200 active:bg-slate-300 text-slate-700 touch-manipulation"
          aria-label={`Carrinho com ${quantidadeItens} itens`}
        >
          <ShoppingCart className="w-7 h-7" strokeWidth={2} />
          {quantidadeItens > 0 && (
            <span
              className="absolute -top-1 -right-1 flex items-center justify-center min-w-[22px] h-5 px-1 bg-blue-600 text-white text-xs font-bold rounded-full"
              aria-hidden
            >
              {quantidadeItens > 99 ? '99+' : quantidadeItens}
            </span>
          )}
        </Link>
      </div>
    </header>
  );
}
