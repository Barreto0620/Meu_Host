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
      className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mt-6 relative overflow-hidden h-[680px] flex flex-col"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Animated background */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-0 left-0 w-32 h-32 bg-blue-500 rounded-full animate-pulse" 
             style={{ 
               animation: 'float 20s ease-in-out infinite',
               animationDelay: '0s'
             }} />
        <div className="absolute top-20 right-10 w-20 h-20 bg-purple-500 rounded-full animate-pulse" 
             style={{ 
               animation: 'float 25s ease-in-out infinite reverse',
               animationDelay: '5s'
             }} />
        <div className="absolute bottom-10 left-20 w-24 h-24 bg-indigo-500 rounded-full animate-pulse" 
             style={{ 
               animation: 'float 30s ease-in-out infinite',
               animationDelay: '10s'
             }} />
      </div>
      
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) translateX(0px) scale(1); }
          25% { transform: translateY(-20px) translateX(10px) scale(1.1); }
          50% { transform: translateY(-10px) translateX(-15px) scale(0.9); }
          75% { transform: translateY(-30px) translateX(5px) scale(1.05); }
        }
      `}</style>

      <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4 flex items-center relative z-10">
        <Filter className="w-5 h-5 mr-2 text-blue-600" />
        Hostnames Utilizados
      </h3>
      <div className="mb-4 flex flex-wrap gap-2 relative z-10">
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

      <div 
        className="flex-1 overflow-y-auto space-y-2 relative z-10"
        style={{
          scrollbarWidth: 'none',
          msOverflowStyle: 'none'
        }}
      >
        <style jsx>{`
          div::-webkit-scrollbar {
            display: none;
          }
        `}</style>
        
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
          <div className="text-center py-4 text-gray-500 dark:text-gray-400">
            Nenhum hostname encontrado para o filtro selecionado.
          </div>
        )}
      </div>
    </motion.div>
  )
};