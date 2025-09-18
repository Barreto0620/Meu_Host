// src/components/SummaryPanel.tsx
import React from 'react';
import { useHostnameData } from '../hooks/useHostnameData';
import { 
  Computer, 
  Building2, 
  Calendar, 
  TrendingUp,
  Users,
  Activity,
  AlertCircle,
  CheckCircle
} from 'lucide-react';
import { motion } from 'framer-motion';

const SummaryPanel: React.FC = () => {
  const { 
    obterEstatisticasResumo, 
    obterProximoHostnameDisponivel,
    carregando 
  } = useHostnameData();

  if (carregando) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[1,2,3,4].map(i => (
          <div key={i} className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-4 animate-pulse">
            <div className="flex flex-col items-center justify-center text-center space-y-3">
              <div className="w-8 h-8 bg-gray-200 dark:bg-gray-700 rounded-lg"></div>
              <div className="space-y-2">
                <div className="w-20 h-3 bg-gray-200 dark:bg-gray-700 rounded"></div>
                <div className="w-12 h-5 bg-gray-200 dark:bg-gray-700 rounded"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  const estatisticas = obterEstatisticasResumo();
  const proximoHostname = obterProximoHostnameDisponivel();
  const setorMaisAtivo = Object.entries(estatisticas.porSetor)
    .sort(([,a], [,b]) => b-a)[0];

  return (
    <div className="space-y-6 mb-6">
      {/* Cards Principais */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[{
          titulo: 'Total Hostnames',
          icone: <Computer className="h-5 w-5" />,
          valor: estatisticas.totalUsados,
          corIcone: 'text-blue-600',
          corFundo: 'bg-blue-50'
        },{
          titulo: 'Próximo Disponível',
          icone: <CheckCircle className="h-5 w-5" />,
          valor: proximoHostname,
          corIcone: 'text-green-600',
          corFundo: 'bg-green-50'
        },{
          titulo: 'Setores Ativos',
          icone: <Building2 className="h-5 w-5" />,
          valor: Object.keys(estatisticas.porSetor).length,
          corIcone: 'text-purple-600',
          corFundo: 'bg-purple-50'
        },{
          titulo: 'Setor Líder',
          icone: <TrendingUp className="h-5 w-5" />,
          valor: setorMaisAtivo?.[0] || 'N/A',
          descricao: `${setorMaisAtivo?.[1] || 0} hostnames`,
          corIcone: 'text-orange-600',
          corFundo: 'bg-orange-50'
        }].map((card, index) => (
          <motion.div 
            key={card.titulo} 
            className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-4 hover:shadow-xl transition-all duration-300"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >            
            <div className="flex flex-col items-center justify-center text-center space-y-3">
              <div className={`flex-shrink-0 p-2 rounded-lg ${card.corFundo} dark:bg-gray-700`}>
                <div className={`${card.corIcone} dark:text-gray-300`}>
                  {card.icone}
                </div>
              </div>
              
              <div className="space-y-1">
                <p className="text-xs font-medium text-gray-600 dark:text-gray-400 uppercase tracking-wide">
                  {card.titulo}
                </p>
                <p className="text-xl font-bold text-gray-900 dark:text-white">
                  {card.valor}
                </p>
                {card.descricao && (
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {card.descricao}
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Distribuição por Setores e Atividade */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Distribuição por Setores */}
        <motion.div 
          className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-4 max-h-[350px] overflow-y-auto relative"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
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
          
          <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
            <Users className="h-5 w-5 text-gray-500 mr-2" />
            Distribuição por Setores
          </h3>
          <div className="space-y-4">
            {Object.entries(estatisticas.porSetor)
              .sort(([,a],[,b]) => b-a)
              .map(([setor, quantidade]) => {
                const porcentagem = (quantidade / estatisticas.totalUsados) * 100;
                return (
                  <div key={setor} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300 truncate">{setor}</span>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-gray-600 dark:text-gray-400 font-semibold">{quantidade}</span>
                        <span className="text-xs text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded-full">
                          {porcentagem.toFixed(1)}%
                        </span>
                      </div>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
                      <motion.div 
                        className="bg-gradient-to-r from-blue-500 to-blue-600 h-3 rounded-full shadow-sm"
                        initial={{ width: 0 }}
                        animate={{ width: `${porcentagem}%` }}
                        transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
                      />
                    </div>
                  </div>
                )
              })}
          </div>
        </motion.div>

        {/* Atividade Recente */}
        <motion.div 
          className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-4 max-h-[350px] overflow-y-auto"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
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
          
          <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
            <Activity className="h-5 w-5 text-gray-500 mr-2" />
            Atividade Recente
          </h3>
          <div className="space-y-3">
            {estatisticas.usosRecentes.length > 0 ? estatisticas.usosRecentes.slice(0,5).map((uso, index) => (
              <motion.div 
                key={uso.id} 
                className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-600 transition-all duration-200 hover:scale-102"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.5 + (index * 0.1) }}
              >
                <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center shadow-md">
                  <span className="text-white text-xs font-bold">{uso.hostname.match(/(\d+)$/)?.[1] || '?'}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">{uso.hostname}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{uso.sector} • {uso.dataUso}</p>
                </div>
              </motion.div>
            )) : (
              <div className="text-center py-8">
                <Calendar className="h-12 w-12 text-gray-400 dark:text-gray-300 mx-auto mb-3" />
                <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Nenhuma atividade recente</p>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  )
};

export default SummaryPanel;