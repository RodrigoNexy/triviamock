import type { ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'md' | 'lg';
  children: React.ReactNode;
}

const variants = {
  primary: 'btn-azul',
  secondary: 'bg-slate-200 text-slate-800 hover:bg-slate-300 active:bg-slate-400',
  danger: 'bg-red-600 text-white hover:bg-red-700 active:bg-red-800',
  ghost: 'bg-transparent text-slate-700 hover:bg-slate-100 active:bg-slate-200',
};

const sizes = {
  md: 'px-4 text-base min-h-[40px]',
  lg: 'px-6 text-base min-h-[40px] w-full',
};

export function Button({
  variant = 'primary',
  size = 'lg',
  className = '',
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      type="button"
      className={`touch-manipulation select-none inline-flex items-center justify-center rounded-[5px] ${variants[variant]} ${sizes[size]} ${className} disabled:opacity-50 disabled:pointer-events-none`}
      disabled={disabled}
      {...props}
    />
  );
}
