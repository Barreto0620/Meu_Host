import React from 'react';
import { DivideIcon as LucideIcon } from 'lucide-react';

interface CartaoEstatisticasProps {
  titulo: string;
  valor: string | number;
  icon: LucideIcon;
  cor: 'blue' | 'green' | 'purple' | 'slate';
  tendencia?: {
    valor: number;
    ehPositiva: boolean;
  };
}

export const CartaoEstatisticas: React.FC<CartaoEstatisticasProps> = ({
  titulo,
  valor,
  icon: Icon,
  cor,
  tendencia
}) => {
  const classesCores = {
    blue: 'from-blue-500 to-blue-600 text-white',
    green: 'from-green-500 to-green-600 text-white',
    purple: 'from-purple-500 to-purple-600 text-white',
    slate: 'from-slate-500 to-slate-600 text-white'
  };

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <div className={`bg-gradient-to-r ${classesCores[cor]} p-4`}>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-white/80 text-sm font-medium">{titulo}</p>
            <p className="text-2xl font-bold text-white">{valor}</p>
          </div>
          <Icon className="w-8 h-8 text-white/80" />
        </div>
        {tendencia && (
          <div className="mt-2">
            <span className={`text-xs ${tendencia.ehPositiva ? 'text-green-200' : 'text-red-200'}`}>
              {tendencia.ehPositiva ? '↑' : '↓'} {Math.abs(tendencia.valor)}%
            </span>
          </div>
        )}
      </div>
    </div>
  );
};