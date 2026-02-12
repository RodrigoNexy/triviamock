import { Link, useLocation } from 'react-router-dom';
import { CreditCard } from 'lucide-react';
import { Header } from '../components/organisms/Header';

type TipoCartao = 'debito' | 'credito';

export function PaymentCartaoPage() {
  const location = useLocation();
  const tipo = (location.state as { tipo?: TipoCartao } | null)?.tipo ?? 'debito';

  const ehDebito = tipo === 'debito';

  return (
    <div className="min-h-screen bg-[#D4D4D4] flex flex-col">
      <Header />
      <main className="flex-1 max-w-2xl w-full mx-auto px-4 py-6 flex flex-col">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
              <CreditCard className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-800">
                Pagamento no cartão {ehDebito ? 'débito' : 'crédito'}
              </h1>
              <p className="text-slate-600 text-sm mt-0.5">
                Siga as instruções na máquina
              </p>
            </div>
          </div>

          <div className="border-t border-slate-200 pt-4 space-y-4">
            <h2 className="font-semibold text-slate-800">Instruções:</h2>
            <ol className="list-decimal list-inside space-y-2 text-slate-700">
              <li>Aproxime ou insira o cartão na maquininha.</li>
              {ehDebito ? (
                <>
                  <li>Digite sua senha quando solicitado.</li>
                  <li>Confirme o valor e finalize no débito.</li>
                </>
              ) : (
                <>
                  <li>Escolha a opção de parcelamento, se desejar.</li>
                  <li>Confirme o valor e finalize no crédito.</li>
                </>
              )}
              <li>Aguarde a aprovação e retire o comprovante.</li>
            </ol>
          </div>

          <p className="text-slate-500 text-sm">
            Em caso de dúvidas, peça ajuda ao atendente.
          </p>
        </div>

        <Link
          to="/"
          className="btn-azul w-full mt-6 touch-manipulation inline-flex items-center justify-center"
        >
          Voltar ao início
        </Link>
      </main>
    </div>
  );
}
