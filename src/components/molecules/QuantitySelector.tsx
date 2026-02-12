import { Minus, Plus } from 'lucide-react';

interface QuantitySelectorProps {
  value: number;
  onChange: (newValue: number) => void;
  min?: number;
  max?: number;
  size?: 'md' | 'lg';
  variant?: 'default' | 'cart';
}

export function QuantitySelector({
  value,
  onChange,
  min = 0,
  max = 99,
  size = 'lg',
  variant = 'default',
}: QuantitySelectorProps) {
  const decrement = () => onChange(Math.max(min, value - 1));
  const increment = () => onChange(Math.min(max, value + 1));

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = parseInt(e.target.value, 10);
    if (!Number.isNaN(v)) onChange(Math.min(max, Math.max(min, v)));
  };

  const btnClass =
    size === 'lg'
      ? 'w-12 h-12 rounded-xl flex items-center justify-center p-0 min-h-[48px]'
      : 'w-10 h-10 rounded-lg flex items-center justify-center p-0 min-h-[40px]';

  const isCart = variant === 'cart';

  if (isCart) {
    return (
      <div className="inline-flex items-center gap-1">
        <button
          type="button"
          onClick={decrement}
          disabled={value <= min}
          className={`bg-slate-300 text-slate-700 hover:bg-slate-400 disabled:opacity-40 disabled:pointer-events-none touch-manipulation rounded-lg ${btnClass}`}
          aria-label="Diminuir quantidade"
        >
          <Minus className="w-5 h-5" strokeWidth={2} />
        </button>
        <input
          type="number"
          value={value}
          onChange={handleInputChange}
          min={min}
          max={max}
          className="w-12 h-10 text-center text-base font-medium border border-slate-300 rounded-lg bg-white text-slate-800 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
          aria-label="Quantidade"
        />
        <button
          type="button"
          onClick={increment}
          disabled={value >= max}
          className={`bg-slate-300 text-slate-700 hover:bg-slate-400 disabled:opacity-40 disabled:pointer-events-none touch-manipulation rounded-lg ${btnClass}`}
          aria-label="Aumentar quantidade"
        >
          <Plus className="w-5 h-5" strokeWidth={2} />
        </button>
      </div>
    );
  }

  return (
    <div className="inline-flex items-center gap-2 bg-slate-100 rounded-xl p-1">
      <button
        type="button"
        onClick={decrement}
        disabled={value <= min}
        className={`bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 active:bg-slate-100 disabled:opacity-40 disabled:pointer-events-none touch-manipulation ${btnClass}`}
        aria-label="Diminuir quantidade"
      >
        <Minus className="w-5 h-5" strokeWidth={2} />
      </button>
      <span
        className={`font-semibold text-slate-800 tabular-nums min-w-[2ch] text-center ${size === 'lg' ? 'text-lg' : 'text-base'}`}
        aria-live="polite"
      >
        {value}
      </span>
      <button
        type="button"
        onClick={increment}
        disabled={value >= max}
        className={`bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 active:bg-slate-100 disabled:opacity-40 disabled:pointer-events-none touch-manipulation ${btnClass}`}
        aria-label="Aumentar quantidade"
      >
        <Plus className="w-5 h-5" strokeWidth={2} />
      </button>
    </div>
  );
}
