import React, { useState } from 'react';
import { useHostnameData } from '../hooks/useHostnameData';
import LoadingSpinner from './LoadingSpinner';
import HostnameFilter from './HostnameFilter';
import { Download, RefreshCw, Search, Filter } from 'lucide-react';

const HostnameTable: React.FC = () => {
  const { 
    obterDadosFormatados, 
    carregando, 
    erro, 
    recarregar,
    obterEstatisticasResumo,
    obterProximoHostnameDisponivel 
  } = useHostnameData();
  
  const [filtroSetor, setFiltroSetor] = useState<string>('TODOS');
  const [pesquisa, setPesquisa] = useState<string>('');

  if (carregando) {
    return (
      <div className="flex flex-col items-center justify-center h-64 bg-white rounded-lg shadow-sm border border-gray-200">
        <LoadingSpinner />
        <p className="mt-4 text-gray-600 text-sm">Carregando dados dos hostnames...</p>
      </div>
    );
  }

  if (erro) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-red-800 font-semibold">Erro ao carregar dados</h3>
            <p className="text-red-600 text-sm mt-1">{erro}</p>
          </div>
          <button
            onClick={recarregar}
            className="flex items-center px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors duration-200"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Tentar Novamente
          </button>
        </div>
      </div>
    );
  }

  const dadosCompletos = obterDadosFormatados(filtroSetor);
  const estatisticas = obterEstatisticasResumo();
  const proximoHostname = obterProximoHostnameDisponivel();

  // Filtrar por pesquisa
  const dadosFiltrados = dadosCompletos.filter(item =>
    item.hostname.toLowerCase().includes(pesquisa.toLowerCase()) ||
    item.setor.toLowerCase().includes(pesquisa.toLowerCase())
  );

  // Setores únicos para o filtro
  const setoresUnicos = Array.from(new Set(dadosCompletos.map(item => item.setor)));

  const exportarCSV = () => {
    const headers = ['Número', 'Hostname', 'Setor', 'Data de Uso'];
    const csvContent = [
      headers.join(','),
      ...dadosFiltrados.map((item, index) => 
        `${index + 1},${item.hostname},${item.setor},${item.data}`
      )
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `hostnames_hemc_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getSetorColor = (setor: string) => {
    const colors: Record<string, string> = {
      'FARMACIA-UTI': 'bg-emerald-100 text-emerald-800 border-emerald-200',
      'HEMC': 'bg-blue-100 text-blue-800 border-blue-200',
      'HMCOVAS': 'bg-purple-100 text-purple-800 border-purple-200',
      'SAU': 'bg-orange-100 text-orange-800 border-orange-200',
      'HEMATOLOGIA': 'bg-red-100 text-red-800 border-red-200',
      'CLINICA PEDIATRICA': 'bg-pink-100 text-pink-800 border-pink-200',
      'PSIQUIATRIA': 'bg-indigo-100 text-indigo-800 border-indigo-200'
    };
    return colors[setor] || 'bg-gray-100 text-gray-800 border-gray-200';
  };

  return (
    <div className="space-y-6">
      {/* Header com Estatísticas */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg shadow-sm text-white p-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
          <div>
            <h1 className="text-2xl font-bold mb-2">Relatório de Hostnames HEMC</h1>
            <p className="text-blue-100">
              Controle profissional de hostnames por setor
            </p>
          </div>
          <div className="flex flex-col md:flex-row gap-4 mt-4 md:mt-0">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg px-4 py-3 text-center">
              <div className="text-2xl font-bold">{estatisticas.totalUsados}</div>
              <div className="text-sm text-blue-100">Total em Uso</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg px-4 py-3 text-center">
              <div className="text-lg font-semibold">{proximoHostname}</div>
              <div className="text-sm text-blue-100">Próximo Disponível</div>
            </div>
          </div>
        </div>
      </div>

      {/* Controles e Filtros */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col lg:flex-row gap-4 justify-between items-start lg:items-center">
          {/* Pesquisa */}
          <div className="flex-1 max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Pesquisar hostname ou setor..."
                value={pesquisa}
                onChange={(e) => {
                  setPesquisa(e.target.value);
                }}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              />
            </div>
          </div>

          {/* Filtros e Ações */}
          <div className="flex flex-col sm:flex-row gap-3">
            {/* Filtro por Setor */}
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <select
                value={filtroSetor}
                onChange={(e) => {
                  setFiltroSetor(e.target.value);
                }}
                className="pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 appearance-none bg-white min-w-[200px]"
              >
                <option value="TODOS">Todos os Setores</option>
                {setoresUnicos.map(setor => (
                  <option key={setor} value={setor}>
                    {setor}
                  </option>
                ))}
              </select>
            </div>

            {/* Botões de Ação */}
            <div className="flex gap-2">
              <button
                onClick={exportarCSV}
                className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors duration-200"
                title="Exportar para CSV"
              >
                <Download className="w-4 h-4 mr-2" />
                Exportar
              </button>
              <button
                onClick={recarregar}
                className="flex items-center px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors duration-200"
                title="Atualizar dados"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Info de resultados */}
        <div className="mt-4 flex justify-between items-center text-sm text-gray-600">
          <span>
            Exibindo {dadosFiltrados.length} de {dadosCompletos.length} registros
            {filtroSetor !== 'TODOS' && ` (${filtroSetor})`}
          </span>
          {pesquisa && (
            <span>
              Pesquisando por: "{pesquisa}"
            </span>
          )}
        </div>
      </div>

      {/* Tabela Principal */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-16">
                  #
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Hostname
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Setor
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Data de Uso
                </th>
                <th className="px-6 py-4 text-center text-xs font-medium text-gray-500 uppercase tracking-wider w-20">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {dadosFiltrados.map((item, index) => (
                <tr 
                  key={item.hostname}
                  className="hover:bg-gray-50 transition-colors duration-150"
                >
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {index + 1}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center border-2 border-blue-200">
                        <span className="text-blue-700 text-xs font-bold">
                          {item.numero}
                        </span>
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-semibold text-gray-900">
                          {item.hostname}
                        </div>
                        <div className="text-xs text-gray-500">
                          HEMC Network
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-3 py-1 text-xs font-medium rounded-full border ${getSetorColor(item.setor)}`}>
                      {item.setor}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {item.data || 'Não informado'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    <span className="inline-flex px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800 border border-green-200">
                      Ativo
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Rodapé com informações adicionais */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-600">
          <div>
            Sistema de Gerenciamento de Hostnames HEMC • Última atualização: {new Date().toLocaleString('pt-BR')}
          </div>
          <div className="flex gap-4 mt-2 md:mt-0">
            {Object.entries(estatisticas.porSetor)
              .sort(([,a], [,b]) => b - a)
              .slice(0, 3)
              .map(([setor, qtd]) => (
                <span key={setor} className="text-xs">
                  {setor}: {qtd}
                </span>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HostnameTable;
