import { Wine, Beer, Coffee, UtensilsCrossed } from 'lucide-react';

interface IconBebidaProps {
  className?: string;
  tipo?: 'vinho' | 'cerveja' | 'cafe' | 'outro';
}

const iconMap = {
  vinho: Wine,
  cerveja: Beer,
  cafe: Coffee,
  outro: UtensilsCrossed,
};

export function IconBebida({ className = '', tipo = 'outro' }: IconBebidaProps) {
  const Icon = iconMap[tipo];
  return (
    <div
      className={`flex items-center justify-center bg-slate-100 text-slate-400 rounded-xl ${className}`}
      aria-hidden
    >
      <Icon className="w-1/2 h-1/2" strokeWidth={1.5} />
    </div>
  );
}

export function getTipoPorGrupo(grupo: string): 'vinho' | 'cerveja' | 'cafe' | 'outro' {
  const g = grupo.toUpperCase();
  if (g.includes('VINHO') || g.includes('ESPUMANTE')) return 'vinho';
  if (g.includes('CERVEJA') || g.includes('CHOPE')) return 'cerveja';
  if (g.includes('CAFÉ') || g.includes('CAFE')) return 'cafe';
  return 'outro';
}
