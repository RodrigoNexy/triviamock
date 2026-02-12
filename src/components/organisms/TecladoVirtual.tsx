import { useState, useCallback } from 'react';

const TECLAS_ALFABETO = [
  ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
  ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'],
  ['z', 'x', 'c', 'v', 'b', 'n', 'm'],
];

const TECLAS_NUMERO = [
  ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'],
  ['@', '.', '-', '_', '+', '(', ')', '/', '*', '='],
];

interface TecladoVirtualProps {
  onInput: (char: string) => void;
  onBackspace: () => void;
  onSpace?: () => void;
  onEnter?: () => void;
}

export function TecladoVirtual({
  onInput,
  onBackspace,
  onSpace,
  onEnter,
}: TecladoVirtualProps) {
  const [modoNumero, setModoNumero] = useState(false);
  const [maiusculas, setMaiusculas] = useState(false);

  const send = useCallback(
    (char: string) => {
      onInput(maiusculas && char.length === 1 ? char.toUpperCase() : char);
      if (maiusculas && char.length === 1) setMaiusculas(false);
    },
    [onInput, maiusculas]
  );

  const teclas = modoNumero ? TECLAS_NUMERO : TECLAS_ALFABETO;

  return (
    <div className="bg-slate-100 rounded-2xl p-3 shadow-inner">
      <div className="flex flex-col gap-1.5">
        {teclas.map((linha, i) => (
          <div key={i} className="flex justify-center gap-1 flex-wrap">
            {i === 2 && !modoNumero && (
              <button
                type="button"
                onClick={() => setMaiusculas((m) => !m)}
                className="w-10 h-12 rounded-lg bg-slate-300 hover:bg-slate-400 active:bg-slate-500 text-slate-700 font-bold text-sm touch-manipulation"
              >
                ⇧
              </button>
            )}
            {linha.map((tecla) => (
              <button
                key={tecla}
                type="button"
                onClick={() => send(tecla)}
                className="w-10 h-12 rounded-lg bg-white border border-slate-200 hover:bg-slate-50 active:bg-slate-100 text-slate-800 font-medium touch-manipulation"
              >
                {maiusculas && tecla.length === 1 ? tecla.toUpperCase() : tecla}
              </button>
            ))}
            {i === 2 && !modoNumero && (
              <button
                type="button"
                onClick={onBackspace}
                className="w-12 h-12 rounded-lg bg-slate-300 hover:bg-slate-400 active:bg-slate-500 text-slate-700 touch-manipulation flex items-center justify-center"
                aria-label="Apagar"
              >
                ⌫
              </button>
            )}
          </div>
        ))}
        <div className="flex justify-center gap-1 flex-wrap">
          <button
            type="button"
            onClick={() => setModoNumero((n) => !n)}
            className="px-4 h-12 rounded-lg bg-slate-300 hover:bg-slate-400 active:bg-slate-500 text-slate-700 font-medium touch-manipulation"
          >
            123
          </button>
          {onSpace && (
            <button
              type="button"
              onClick={onSpace}
              className="flex-1 min-w-[120px] h-12 rounded-lg bg-white border border-slate-200 hover:bg-slate-50 active:bg-slate-100 text-slate-500 touch-manipulation"
            >
              Espaço
            </button>
          )}
          {onEnter && (
            <button
              type="button"
              onClick={onEnter}
              className="px-4 h-12 rounded-lg bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-medium touch-manipulation"
            >
              Enter
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
