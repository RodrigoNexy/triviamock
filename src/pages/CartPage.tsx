import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Header } from '../components/organisms/Header';
import { CartItemCard } from '../components/organisms/CartItemCard';

function formatPreco(valor: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(valor);
}

export function CartPage() {
  const { itens, total, limpar } = useCart();
  const navigate = useNavigate();
  const [modalPagamentoAberto, setModalPagamentoAberto] = useState(false);

  const handlePix = () => {
    setModalPagamentoAberto(false);
    navigate('/pagamento');
  };

  const handleDebito = () => {
    setModalPagamentoAberto(false);
    navigate('/pagamento-cartao', { state: { tipo: 'debito' } });
  };

  const handleCredito = () => {
    setModalPagamentoAberto(false);
    navigate('/pagamento-cartao', { state: { tipo: 'credito' } });
  };

  return (
    <div className="min-h-screen bg-[#D4D4D4] flex flex-col">
      <Header />
      <main className="flex-1 max-w-2xl w-full mx-auto px-4 py-4 flex flex-col">
        <button
          type="button"
          onClick={limpar}
          disabled={itens.length === 0}
          className="btn-azul w-full touch-manipulation mb-4"
        >
          Limpar Carrinho
        </button>

        {itens.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-4 text-center py-12">
            <p className="text-slate-600">Seu carrinho está vazio.</p>
            <Link to="/" className="btn-azul px-6 touch-manipulation">
              Ver cardápio
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex flex-col gap-4 flex-1 overflow-auto">
              {itens.map((item) => (
                <li key={item.produto.id}>
                  <CartItemCard item={item} />
                </li>
              ))}
            </ul>

            <div className="mt-6 pt-4 flex flex-col gap-4">
              <div className="flex justify-between items-center text-xl font-bold text-slate-800">
                <span>Total:</span>
                <span>{formatPreco(total)}</span>
              </div>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setModalPagamentoAberto(true)}
                  className="btn-azul flex-1 touch-manipulation"
                >
                  Finalizar
                </button>
                <Link to="/" className="flex-1">
                  <button type="button" className="btn-azul w-full touch-manipulation">
                    Fechar
                  </button>
                </Link>
              </div>
            </div>
          </>
        )}

        {modalPagamentoAberto && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
            onClick={() => setModalPagamentoAberto(false)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-forma-pagamento-titulo"
          >
            <div
              className="bg-white rounded-xl shadow-xl w-full max-w-[320px] flex flex-col p-5"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-5">
                <h2 id="modal-forma-pagamento-titulo" className="text-lg font-bold text-slate-800">
                  Forma de pagamento
                </h2>
                <button
                  type="button"
                  onClick={() => setModalPagamentoAberto(false)}
                  className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 touch-manipulation"
                  aria-label="Fechar"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex flex-col gap-4">
                <button
                  type="button"
                  onClick={handleDebito}
                  className="btn-azul w-full touch-manipulation min-h-[48px]"
                >
                  Débito
                </button>
                <button
                  type="button"
                  onClick={handleCredito}
                  className="btn-azul w-full touch-manipulation min-h-[48px]"
                >
                  Crédito
                </button>
                <button
                  type="button"
                  onClick={handlePix}
                  className="btn-azul w-full touch-manipulation min-h-[48px]"
                >
                  PIX
                </button>
              </div>
            </div>
          </div>
        )}

        <Link
          to="/"
          className="text-blue-600 hover:text-blue-700 font-medium mt-4 inline-flex w-fit"
        >
          Voltar ao início
        </Link>
      </main>
    </div>
  );
}
