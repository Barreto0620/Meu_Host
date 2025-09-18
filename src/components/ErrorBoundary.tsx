import React from 'react';
import { AlertTriangle } from 'lucide-react';

interface LimiteErroProps {
  children: React.ReactNode;
}

interface EstadoLimiteErro {
  temErro: boolean;
  erro?: Error;
}

export class LimiteErro extends React.Component<LimiteErroProps, EstadoLimiteErro> {
  constructor(props: LimiteErroProps) {
    super(props);
    this.state = { temErro: false };
  }

  static getDerivedStateFromError(erro: Error): EstadoLimiteErro {
    return { temErro: true, erro };
  }

  componentDidCatch(erro: Error, infoErro: React.ErrorInfo) {
    console.error('Erro capturado pelo limite:', erro, infoErro);
  }

  render() {
    if (this.state.temErro) {
      return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="bg-white rounded-xl shadow-lg p-8 max-w-md text-center">
            <AlertTriangle className="w-12 h-12 text-red-500 mx-auto mb-4" />
            <h2 className="text-xl font-bold text-gray-800 mb-2">Algo deu errado</h2>
            <p className="text-gray-600 mb-4">
              Ocorreu um erro ao carregar a aplicação.
            </p>
            <button
              onClick={() => window.location.reload()}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors duration-200"
            >
              Recarregar Página
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}