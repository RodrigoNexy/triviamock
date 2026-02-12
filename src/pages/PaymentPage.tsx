import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Header } from '../components/organisms/Header';
import { Input } from '../components/atoms/Input';
import { Button } from '../components/atoms/Button';
import { TecladoVirtual } from '../components/organisms/TecladoVirtual';

export function PaymentPage() {
  const [nome, setNome] = useState('');
  const [cpf, setCpf] = useState('');
  const [gerando, setGerando] = useState(false);
  const [mensagem, setMensagem] = useState<string | null>(null);
  const campoFocado = useRef<'nome' | 'cpf' | null>(null);

  const handleInput = (char: string) => {
    if (campoFocado.current === 'nome') {
      setNome((n) => n + char);
    } else if (campoFocado.current === 'cpf') {
      if (cpf.replace(/\D/g, '').length < 11) {
        if (/\d/.test(char)) setCpf((c) => c + char);
        else if (char === '.' || char === '-') setCpf((c) => c + char);
      }
    }
  };

  const handleBackspace = () => {
    if (campoFocado.current === 'nome') {
      setNome((n) => n.slice(0, -1));
    } else if (campoFocado.current === 'cpf') {
      setCpf((c) => c.slice(0, -1));
    }
  };

  const handleSpace = () => {
    if (campoFocado.current === 'nome') setNome((n) => n + ' ');
  };

  const handleGerarPix = () => {
    setMensagem(null);
    setGerando(true);
    setTimeout(() => {
      setGerando(false);
      setMensagem('PIX simulado gerado com sucesso. (Nenhuma API chamada.)');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#D4D4D4] flex flex-col">
      <Header />
      <main className="flex-1 max-w-2xl w-full mx-auto px-4 py-4 flex flex-col bg-[#D4D4D4]">
        <div className="flex-1 flex flex-col gap-6">
          <h1 className="text-xl font-semibold text-slate-800">Pagamento</h1>

          <Input
            label="Nome do cliente"
            placeholder="Digite seu nome"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            onFocus={() => { campoFocado.current = 'nome'; }}
            onBlur={() => { campoFocado.current = null; }}
          />
          <Input
            label="CPF"
            placeholder="Digite seu CPF"
            value={cpf}
            onChange={(e) => setCpf(e.target.value)}
            onFocus={() => { campoFocado.current = 'cpf'; }}
            onBlur={() => { campoFocado.current = null; }}
          />

          <Button
            variant="primary"
            size="lg"
            className="w-full"
            onClick={handleGerarPix}
            disabled={gerando}
          >
            {gerando ? 'Gerando...' : 'GERAR PIX'}
          </Button>

          {mensagem && (
            <p className="text-green-700 bg-green-50 border border-green-200 rounded-xl p-4" role="status">
              {mensagem}
            </p>
          )}
        </div>

        <div className="mt-6">
          <TecladoVirtual
            onInput={handleInput}
            onBackspace={handleBackspace}
            onSpace={handleSpace}
          />
        </div>

        <div className="mt-4">
          <Link to="/">
            <Button variant="ghost" size="md" className="w-full">
              Voltar ao início
            </Button>
          </Link>
        </div>
      </main>
    </div>
  );
}
