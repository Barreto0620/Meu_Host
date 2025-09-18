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
          <div key={i} className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-6 animate-pulse">
            <div className="flex items-center space-x-4">
              <div className="w-8 h-8 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
              <div className="flex-1 space-y-2">
                <div className="w-20 h-4 bg-gray-200 dark:bg-gray-700 rounded"></div>
                <div className="w-16 h-6 bg-gray-200 dark:bg-gray-700 rounded"></div>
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
          icone: <Computer className="h-6 w-6 text-blue-600" />,
          valor: estatisticas.totalUsados,
          corFundo: 'bg-blue-100'
        },{
          titulo: 'Próximo Disponível',
          icone: <CheckCircle className="h-6 w-6 text-green-600" />,
          valor: proximoHostname,
          corFundo: 'bg-green-100'
        },{
          titulo: 'Setores Ativos',
          icone: <Building2 className="h-6 w-6 text-purple-600" />,
          valor: Object.keys(estatisticas.porSetor).length,
          corFundo: 'bg-purple-100'
        },{
          titulo: 'Setor Líder',
          icone: <TrendingUp className="h-6 w-6 text-orange-600" />,
          valor: setorMaisAtivo?.[0] || 'N/A',
          descricao: `${setorMaisAtivo?.[1] || 0} hostnames`,
          corFundo: 'bg-orange-100'
        }].map(card => (
          <motion.div 
            key={card.titulo} 
            className={`bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-6 hover:shadow-2xl transition-shadow`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center space-x-4">
              <div className={`flex-shrink-0 p-3 rounded-lg ${card.corFundo}`}>
                {card.icone}
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">{card.titulo}</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{card.valor}</p>
                {card.descricao && <p className="text-xs text-gray-600 dark:text-gray-300">{card.descricao}</p>}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Distribuição por Setores e Atividade */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Distribuição por Setores */}
        <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-6 max-h-[400px] overflow-y-auto">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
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
                        <span className="text-sm text-gray-600 dark:text-gray-400">{quantidade}</span>
                        <span className="text-xs text-gray-500 dark:text-gray-400">({porcentagem.toFixed(1)}%)</span>
                      </div>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div className="bg-blue-600 h-2 rounded-full transition-all duration-500 ease-out" style={{width: `${porcentagem}%`}}></div>
                    </div>
                  </div>
                )
              })}
          </div>
        </div>

        {/* Atividade Recente */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-6 max-h-[400px] overflow-y-auto">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
            <Activity className="h-5 w-5 text-gray-500 mr-2" />
            Atividade Recente
          </h3>
          <div className="space-y-3">
            {estatisticas.usosRecentes.length > 0 ? estatisticas.usosRecentes.slice(0,5).map(uso => (
              <div key={uso.id} className="flex items-center space-x-3 p-2 bg-gray-50 dark:bg-gray-700 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
                <div className="flex-shrink-0 w-8 h-8 bg-blue-100 dark:bg-blue-800 rounded-full flex items-center justify-center">
                  <span className="text-blue-600 dark:text-blue-400 text-xs font-bold">{uso.hostname.match(/(\d+)$/)?.[1] || '?'}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{uso.hostname}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{uso.sector} • {uso.dataUso}</p>
                </div>
              </div>
            )) : (
              <div className="text-center py-8">
                <Calendar className="h-8 w-8 text-gray-400 dark:text-gray-300 mx-auto mb-2" />
                <p className="text-sm text-gray-500 dark:text-gray-400">Nenhuma atividade recente</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
};

export default SummaryPanel;
