// src/components/HostnameFilter.tsx
import React from 'react';
import { Filter } from 'lucide-react';
import { HostnameRecord } from '../types';
import { motion } from 'framer-motion';

interface FiltroHostnameProps {
  data: HostnameRecord[];
  setorSelecionado: string;
  aoMudarSetor: (setor: string) => void;
}

const setores = ['TODOS', 'DESKTOP', 'NOTEBOOK', 'TABLET', 'MINI-PC'];

export const FiltroHostname: React.FC<FiltroHostnameProps> = ({ data, setorSelecionado, aoMudarSetor }) => {
  return (
    <motion.div
      className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mt-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4 flex items-center">
        <Filter className="w-5 h-5 mr-2 text-blue-600" />
        Hostnames Utilizados
      </h3>
      <div className="mb-4 flex flex-wrap gap-2">
        {setores.map(setor => (
          <button
            key={setor}
            onClick={() => aoMudarSetor(setor)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
              setorSelecionado === setor
                ? 'bg-blue-600 text-white shadow-lg'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            {setor}
          </button>
        ))}
      </div>

      <div className="max-h-[400px] overflow-y-auto space-y-2">
        {data.map(item => (
          <div key={item.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
            <div>
              <p className="font-mono text-sm font-medium text-gray-800 dark:text-white">{item.hostname}</p>
              <p className="text-xs text-blue-600 dark:text-blue-400">{item.sector}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-600 dark:text-gray-300">{item.dataUso}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">{item.horaUso}</p>
            </div>
          </div>
        ))}
        {data.length === 0 && (
          <div className="text-center py-8 text-gray-500 dark:text-gray-400">
            Nenhum hostname encontrado para o filtro selecionado.
          </div>
        )}
      </div>
    </motion.div>
  )
};
