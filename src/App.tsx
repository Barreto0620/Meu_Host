import React, { useState } from 'react';
import { Cabecalho } from './components/Header';
import { GeradorHostname } from './components/HostnameGenerator';
import SummaryPanel from './components/SummaryPanel';
import { FiltroHostname } from './components/HostnameFilter';
import { LimiteErro } from './components/ErrorBoundary';
import { SpinnerCarregamento } from './components/LoadingSpinner';
import { useHostnameData } from './hooks/useHostnameData';
import { AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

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
      <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-blue-200 via-purple-200 to-pink-200"
          animate={{ x: ['0%', '100%'] }}
          transition={{ duration: 30, repeat: Infinity, repeatType: 'loop' }}
        />
        <div className="relative text-center z-10">
          <SpinnerCarregamento size="lg" className="mb-4" />
          <p className="text-gray-600 dark:text-gray-300">Carregando dados de hostname...</p>
        </div>
      </div>
    );
  }

  if (erro) {
    return (
      <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-red-200 via-orange-200 to-yellow-200"
          animate={{ x: ['0%', '100%'] }}
          transition={{ duration: 30, repeat: Infinity, repeatType: 'loop' }}
        />
        <div className="relative z-10 bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 max-w-md text-center">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-2">Erro de Conexão</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">{erro}</p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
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
      <div className="min-h-screen relative overflow-hidden">
        {/* Fundo animado */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-blue-100 via-purple-100 to-pink-100"
          animate={{ x: ['0%', '100%'] }}
          transition={{ duration: 60, repeat: Infinity, repeatType: 'loop' }}
        />
        <div className="relative z-10 bg-gray-50 dark:bg-gray-900 transition-colors min-h-screen">
          <Cabecalho carregando={carregando} aoRecarregar={recarregar} />

          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                Gestão de Hostnames
              </h2>
              <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Hostnames sem duplicidade, rastreamento fácil e registros completos !
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
              <motion.div
                className="lg:col-span-1 bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 transition hover:shadow-xl hover:scale-105"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <GeradorHostname
                  proximoHostname={proximoHostname}
                  aoGerar={lidarComGeracaoHostname}
                />
              </motion.div>

              <motion.div
                className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 transition hover:shadow-xl hover:scale-105"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <FiltroHostname
                  data={dadosFiltrados}
                  setorSelecionado={filtroSelecionado}
                  aoMudarSetor={setFiltroSelecionado}
                />
              </motion.div>
            </div>

            <AnimatePresence>
              <motion.div
                key={estatisticasResumo.total ?? 'summary'}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 transition hover:shadow-xl hover:scale-105"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <SummaryPanel estatisticas={estatisticasResumo} />
              </motion.div>
            </AnimatePresence>
          </main>

          <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 mt-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
              <div className="text-center text-sm text-gray-500 dark:text-gray-400">
                <p>Desenvolvido por Gabriel Barreto.</p>
                <p>© 2025 Meu Host - Todos os direitos reservados.</p>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </LimiteErro>
  );
}

export default App;
