import React from 'react';
import { Server, RefreshCw } from 'lucide-react';
import { SpinnerCarregamento } from './LoadingSpinner';

interface CabecalhoProps {
  carregando: boolean;
  aoRecarregar: () => void;
}

export const Cabecalho: React.FC<CabecalhoProps> = ({ carregando, aoRecarregar }) => {
  return (
    <header className="bg-white shadow-lg border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Server className="w-8 h-8 text-blue-600 mr-3" />
            <div>
              <h1 className="text-xl font-bold text-gray-900">Gerenciador de Hostnames</h1>
              <p className="text-xs text-gray-500">Sistema de Gestão de Ativos Corporativos</p>
            </div>
          </div>
          
          <button
            onClick={aoRecarregar}
            disabled={carregando}
            className="flex items-center px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors duration-200"
          >
            {carregando ? (
              <SpinnerCarregamento size="sm" className="mr-2" />
            ) : (
              <RefreshCw className="w-4 h-4 mr-2" />
            )}
            Atualizar
          </button>
        </div>
      </div>
    </header>
  );
};