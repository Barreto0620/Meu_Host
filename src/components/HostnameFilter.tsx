import React from 'react';
import { Filter } from 'lucide-react';
import { HostnameRecord } from '../types';

interface FiltroHostnameProps {
  data: HostnameRecord[];
  setorSelecionado: string;
  aoMudarSetor: (setor: string) => void;
}

const setores = ['TODOS', 'DESKTOP', 'NOTEBOOK', 'TABLET', 'MINI-PC'];

export const FiltroHostname: React.FC<FiltroHostnameProps> = ({
  data,
  setorSelecionado,
  aoMudarSetor
}) => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
        <Filter className="w-5 h-5 mr-2 text-blue-600" />
        Hostnames Utilizados
      </h3>
      
      <div className="mb-4">
        <div className="flex flex-wrap gap-2">
          {setores.map((setor) => (
            <button
              key={setor}
              onClick={() => aoMudarSetor(setor)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                setorSelecionado === setor
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {setor}
            </button>
          ))}
        </div>
      </div>

      <div className="max-h-96 overflow-y-auto">
        <div className="space-y-2">
          {data.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200"
            >
              <div>
                <p className="font-mono text-sm font-medium text-gray-800">{item.hostname}</p>
                <p className="text-xs text-blue-600">{item.sector}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-600">{item.dataUso}</p>
                <p className="text-xs text-gray-500">{item.horaUso}</p>
              </div>
            </div>
          ))}
        </div>
        {data.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            <p>Nenhum hostname encontrado para o filtro selecionado.</p>
          </div>
        )}
      </div>
    </div>
  );
};