import React, { useState } from 'react';
import { Monitor, Laptop, Tablet, HardDrive, Zap, CheckCircle } from 'lucide-react';
import { SpinnerCarregamento } from './LoadingSpinner';

interface GeradorHostnameProps {
  proximoHostname: string;
  aoGerar: (setor: string) => Promise<void>;
}

const setores = [
  { id: 'DESKTOP', label: 'Desktop', icon: Monitor, color: 'blue' },
  { id: 'NOTEBOOK', label: 'Notebook', icon: Laptop, color: 'green' },
  { id: 'TABLET', label: 'Tablet', icon: Tablet, color: 'purple' },
  { id: 'MINI-PC', label: 'Mini-PC', icon: HardDrive, color: 'slate' }
];

export const GeradorHostname: React.FC<GeradorHostnameProps> = ({
  proximoHostname,
  aoGerar
}) => {
  const [setorSelecionado, setSetorSelecionado] = useState<string>('');
  const [estaGerando, setEstaGerando] = useState(false);
  const [hostnameGerado, setHostnameGerado] = useState<string>('');
  const [mostrarSucesso, setMostrarSucesso] = useState(false);

  const lidarComGeracao = async () => {
    if (!setorSelecionado) return;

    setEstaGerando(true);
    setMostrarSucesso(false);
    
    try {
      await aoGerar(setorSelecionado);
      setHostnameGerado(proximoHostname);
      setMostrarSucesso(true);
      
      // Resetar após 3 segundos
      setTimeout(() => {
        setMostrarSucesso(false);
        setSetorSelecionado('');
        setHostnameGerado('');
      }, 3000);
      
    } catch (error) {
      console.error('Erro ao gerar hostname:', error);
    } finally {
      setEstaGerando(false);
    }
  };

  if (mostrarSucesso) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-8 text-center">
        <div className="flex items-center justify-center mb-4">
          <CheckCircle className="w-12 h-12 text-green-500" />
        </div>
        <h3 className="text-2xl font-bold text-gray-800 mb-2">Hostname Gerado!</h3>
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
          <p className="text-green-800 font-mono text-xl font-bold">{hostnameGerado}</p>
        </div>
        <p className="text-gray-600">
          Atribuído ao setor <span className="font-semibold">{setorSelecionado}</span>
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-8">
      <div className="text-center mb-8">
        <Zap className="w-12 h-12 text-blue-600 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Gerar Novo Hostname</h2>
        <p className="text-gray-600">Selecione um setor para gerar o próximo hostname disponível</p>
      </div>

      <div className="mb-8">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center">
          <p className="text-sm text-blue-800 mb-1">Próximo Hostname Disponível</p>
          <p className="text-2xl font-mono font-bold text-blue-900">{proximoHostname}</p>
        </div>
      </div>

      <div className="mb-8">
        <label className="block text-sm font-medium text-gray-700 mb-4">
          Selecionar Setor
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {setores.map((setor) => {
            const Icon = setor.icon;
            const estaSelecionado = setorSelecionado === setor.id;
            
            return (
              <button
                key={setor.id}
                onClick={() => setSetorSelecionado(setor.id)}
                className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                  estaSelecionado
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-200 hover:border-gray-300 text-gray-600'
                }`}
              >
                <Icon className="w-6 h-6 mx-auto mb-2" />
                <span className="text-sm font-medium">{setor.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <button
        onClick={lidarComGeracao}
        disabled={!setorSelecionado || estaGerando}
        className={`w-full py-3 px-6 rounded-lg font-medium transition-all duration-200 ${
          setorSelecionado && !estaGerando
            ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl'
            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
        }`}
      >
        {estaGerando ? (
          <div className="flex items-center justify-center">
            <SpinnerCarregamento size="sm" className="mr-2" />
            Gerando...
          </div>
        ) : (
          'Gerar Hostname'
        )}
      </button>
    </div>
  );
};