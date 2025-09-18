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

const SummaryPanel: React.FC = () => {
  const { 
    obterEstatisticasResumo, 
    obterProximoHostnameDisponivel,
    carregando 
  } = useHostnameData();

  if (carregando) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[1, 2, 3, 4].map(i => (
          <div key={i} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 animate-pulse">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-gray-200 rounded"></div>
              <div className="ml-4 flex-1">
                <div className="w-20 h-4 bg-gray-200 rounded mb-2"></div>
                <div className="w-16 h-6 bg-gray-200 rounded"></div>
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
    .sort(([,a], [,b]) => b - a)[0];

  return (
    <div className="space-y-6 mb-6">
      {/* Cards de Estatísticas Principais */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total de Hostnames */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center">
            <div className="flex-shrink-0 p-3 bg-blue-100 rounded-lg">
              <Computer className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                Total Hostnames
              </p>
              <p className="text-2xl font-bold text-gray-900">
                {estatisticas.totalUsados}
              </p>
            </div>
          </div>
        </div>

        {/* Próximo Disponível */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center">
            <div className="flex-shrink-0 p-3 bg-green-100 rounded-lg">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                Próximo Disponível
              </p>
              <p className="text-lg font-bold text-gray-900">
                {proximoHostname}
              </p>
            </div>
          </div>
        </div>

        {/* Setores Ativos */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center">
            <div className="flex-shrink-0 p-3 bg-purple-100 rounded-lg">
              <Building2 className="h-6 w-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                Setores Ativos
              </p>
              <p className="text-2xl font-bold text-gray-900">
                {Object.keys(estatisticas.porSetor).length}
              </p>
            </div>
          </div>
        </div>

        {/* Setor Mais Ativo */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center">
            <div className="flex-shrink-0 p-3 bg-orange-100 rounded-lg">
              <TrendingUp className="h-6 w-6 text-orange-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                Setor Líder
              </p>
              <p className="text-sm font-bold text-gray-900 truncate">
                {setorMaisAtivo?.[0] || 'N/A'}
              </p>
              <p className="text-xs text-gray-600">
                {setorMaisAtivo?.[1] || 0} hostnames
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Gráfico de Distribuição por Setores */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Distribuição por Setores */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Users className="h-5 w-5 text-gray-500 mr-2" />
            Distribuição por Setores
          </h3>
          <div className="space-y-4">
            {Object.entries(estatisticas.porSetor)
              .sort(([,a], [,b]) => b - a)
              .map(([setor, quantidade]) => {
                const porcentagem = (quantidade / estatisticas.totalUsados) * 100;
                return (
                  <div key={setor} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-700 truncate">
                        {setor}
                      </span>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-gray-600">
                          {quantidade}
                        </span>
                        <span className="text-xs text-gray-500">
                          ({porcentagem.toFixed(1)}%)
                        </span>
                      </div>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full transition-all duration-500 ease-out"
                        style={{ width: `${porcentagem}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>

        {/* Atividade Recente */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Activity className="h-5 w-5 text-gray-500 mr-2" />
            Atividade Recente
          </h3>
          <div className="space-y-3">
            {estatisticas.usosRecentes.length > 0 ? (
              estatisticas.usosRecentes.slice(0, 5).map((uso, index) => (
                <div key={uso.id} className="flex items-center space-x-3 p-2 bg-gray-50 rounded-lg">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-blue-600 text-xs font-bold">
                      {uso.hostname.match(/(\d+)$/)?.[1] || '?'}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {uso.hostname}
                    </p>
                    <p className="text-xs text-gray-500">
                      {uso.sector} • {uso.dataUso}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-4">
                <Calendar className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-500">
                  Nenhuma atividade recente
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Alertas e Notificações */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-start">
          <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5 mr-3" />
          <div className="flex-1">
            <h4 className="text-blue-800 font-medium">Informações do Sistema</h4>
            <div className="mt-2 text-blue-700 text-sm space-y-1">
              <p>• Sistema atualizado automaticamente a cada carregamento</p>
              <p>• Sequência numérica mantida automaticamente</p>
              <p>• Próximo hostname disponível: <strong>{proximoHostname}</strong></p>
              <p>• Total de setores cadastrados: <strong>{Object.keys(estatisticas.porSetor).length}</strong></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SummaryPanel;