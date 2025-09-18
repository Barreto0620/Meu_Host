import React, { useState } from 'react';
import { Cabecalho } from './components/Header';
import { GeradorHostname } from './components/HostnameGenerator';
import SummaryPanel from './components/SummaryPanel'; // Importação padrão corrigida
import { FiltroHostname } from './components/HostnameFilter';
import { LimiteErro } from './components/ErrorBoundary';
import { SpinnerCarregamento } from './components/LoadingSpinner';
import { useHostnameData } from './hooks/useHostnameData';
import { AlertCircle } from 'lucide-react';

function App() {
  const {
    data,
    carregando,
    erro,
    obterProximoHostnameDisponivel,
    obterEstatisticasResumo,
    registrarUsoHostname,
    obterDadosFiltrados,
    recarregar
  } = useHostnameData();

  const [filtroSelecionado, setFiltroSelecionado] = useState('TODOS');

  const lidarComGeracaoHostname = async (setor: string) => {
    const proximoHostname = obterProximoHostnameDisponivel();
    await registrarUsoHostname(proximoHostname, setor);
  };

  if (carregando) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <SpinnerCarregamento size="lg" className="mb-4" />
          <p className="text-gray-600">Carregando dados de hostname...</p>
        </div>
      </div>
    );
  }

  if (erro) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white rounded-xl shadow-lg p-8 max-w-md text-center">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-gray-800 mb-2">Erro de Conexão</h2>
          <p className="text-gray-600 mb-4">{erro}</p>
          <p className="text-sm text-gray-500 mb-4">
            Usando dados de exemplo para demonstração. Configure a API do Google Sheets para dados em tempo real.
          </p>
          <button
            onClick={recarregar}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors duration-200"
          >
            Tentar Novamente
          </button>
        </div>
      </div>
    );
  }

  const proximoHostname = obterProximoHostnameDisponivel();
  const estatisticasResumo = obterEstatisticasResumo();
  const dadosFiltrados = obterDadosFiltrados(filtroSelecionado);

  return (
    <LimiteErro>
      <div className="min-h-screen bg-gray-50">
        <Cabecalho carregando={carregando} aoRecarregar={recarregar} />
        
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Gestão Corporativa de Hostnames
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Sistema simplificado de geração e rastreamento de hostnames para gestão de ativos empresariais.
              Gere hostnames únicos, rastreie o uso entre setores e mantenha registros abrangentes.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            <div className="lg:col-span-1">
              <GeradorHostname
                proximoHostname={proximoHostname}
                aoGerar={lidarComGeracaoHostname}
              />
            </div>

            <div className="lg:col-span-2">
              <FiltroHostname
                data={dadosFiltrados}
                setorSelecionado={filtroSelecionado}
                aoMudarSetor={setFiltroSelecionado}
              />
            </div>
          </div>

          <SummaryPanel estatisticas={estatisticasResumo} />
        </main>

        <footer className="bg-white border-t border-gray-200 mt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="text-center text-sm text-gray-500">
              <p>Sistema de Gestão Corporativa de Hostnames • Desenvolvido com React & Tailwind CSS</p>
              <p className="mt-1">
                Pronto para integração com API do Google Sheets • Configure as credenciais da API nas variáveis de ambiente
              </p>
            </div>
          </div>
        </footer>
      </div>
    </LimiteErro>
  );
}

export default App;
