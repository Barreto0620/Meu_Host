import { useState, useEffect } from 'react';
import { HostnameRecord, EstatisticasResumo } from '../types';
import { servicoGoogleSheets } from '../services/googleSheetsService';

export const useHostnameData = () => {
  const [data, setData] = useState<HostnameRecord[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  const carregarDados = async () => {
    try {
      setCarregando(true);
      setErro(null);

      // Buscar dados direto do Google Sheets
      const dadosPlanilha = await servicoGoogleSheets.buscarDadosHostname();
      
      // Converter os dados da planilha em HostnameRecord
      // Baseado na imagem: [Carimbo data/hora, Qual é o Setor?, Faz parte de qual AD?, Qual o HOSTNAME (Antigo), Qual será o HOSTNAME? (Novo)]
      const registros: HostnameRecord[] = dadosPlanilha
        .slice(1) // Pular cabeçalho
        .filter(linha => linha[4] && linha[4].trim()) // Filtrar apenas linhas com hostname novo
        .map((linha, index) => {
          // Extrair data do carimbo (formato: DD/MM/AAAA HH:MM:SS)
          const carimboCompleto = linha[0] || '';
          const [dataParte] = carimboCompleto.split(' ');
          
          return {
            id: `${index + 1}`,
            hostname: linha[4]?.trim() || '', // Coluna "Qual será o HOSTNAME? (Novo)"
            sector: (linha[1]?.trim() || 'DESKTOP') as any, // Coluna "Qual é o Setor?"
            dataUso: dataParte || '', // Data extraída do carimbo
            horaUso: '', // Não precisamos da hora para exibição
            emUso: true, // Todos os registros da planilha estão em uso
            hostnameAntigo: linha[3]?.trim() || '', // Coluna "Qual o HOSTNAME (Antigo)"
            ad: linha[2]?.trim() || '' // Coluna "Faz parte de qual AD?"
          };
        })
        .sort((a, b) => {
          // Ordenar por número do hostname (HEMC-PC-XXX)
          const numA = extrairNumeroHostname(a.hostname);
          const numB = extrairNumeroHostname(b.hostname);
          return numA - numB;
        });

      setData(registros);
    } catch (err) {
      setErro(err instanceof Error ? err.message : 'Falha ao carregar dados');
      setData([]);
    } finally {
      setCarregando(false);
    }
  };

  // Função auxiliar para extrair número do hostname
  const extrairNumeroHostname = (hostname: string): number => {
    const match = hostname.match(/(\d+)$/);
    return match ? parseInt(match[1]) : 0;
  };

  useEffect(() => {
    carregarDados();
  }, []);

  const obterProximoHostnameDisponivel = (): string => {
    // Se não há dados, começar do 1
    if (data.length === 0) return 'HEMC-PC-001';
    
    // Encontrar o maior número usado no momento
    const numeros = data.map(item => extrairNumeroHostname(item.hostname));
    const maiorNumero = Math.max(...numeros);
    
    // O próximo hostname é sempre o maior número + 1, ignorando lacunas
    const proximoNumero = maiorNumero + 1;
    
    // Formatar com zeros à esquerda (ex: 199 -> HEMC-PC-199)
    return `HEMC-PC-${proximoNumero.toString().padStart(3, '0')}`;
  };

  const obterEstatisticasResumo = (): EstatisticasResumo => {
    const totalUsados = data.length;
    const totalDisponiveis = 0; // Todos estão em uso na planilha

    const porSetor = data.reduce((acc, item) => {
      acc[item.sector] = (acc[item.sector] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    // Ordenar por data mais recente (assumindo formato DD/MM/AAAA)
    const usosRecentes = data
      .filter(item => item.dataUso)
      .sort((a, b) => {
        const [diaA, mesA, anoA] = a.dataUso.split('/').map(Number);
        const [diaB, mesB, anoB] = b.dataUso.split('/').map(Number);
        
        const dataA = new Date(anoA, mesA - 1, diaA);
        const dataB = new Date(anoB, mesB - 1, diaB);
        
        return dataB.getTime() - dataA.getTime();
      })
      .slice(0, 5);

    return {
      totalUsados,
      totalDisponiveis,
      porSetor,
      usosRecentes
    };
  };

  const registrarUsoHostname = async (hostname: string, setor: string) => {
    try {
      const novoRegistro: HostnameRecord = {
        id: `${data.length + 1}`,
        hostname,
        sector: setor as any,
        dataUso: new Date().toLocaleDateString('pt-BR'),
        horaUso: new Date().toLocaleTimeString('pt-BR'),
        emUso: true
      };

      // Atualiza no estado local
      setData(prev => [...prev, novoRegistro].sort((a, b) => {
        const numA = extrairNumeroHostname(a.hostname);
        const numB = extrairNumeroHostname(b.hostname);
        return numA - numB;
      }));

      // Em produção -> atualizar no Google Sheets
      // await servicoGoogleSheets.adicionarNovoHostname(hostname, setor);
    } catch (err) {
      setErro(err instanceof Error ? err.message : 'Falha ao registrar uso do hostname');
      throw err;
    }
  };

  const obterDadosFiltrados = (setor?: string): HostnameRecord[] => {
    if (!setor || setor === 'TODOS') {
      return data;
    }
    return data.filter(item => item.sector === setor);
  };

  // Função para obter dados formatados para exibição profissional
  const obterDadosFormatados = (setor?: string) => {
    const dadosFiltrados = obterDadosFiltrados(setor);
    
    return dadosFiltrados.map(item => ({
      hostname: item.hostname,
      setor: item.sector,
      data: item.dataUso,
      numero: extrairNumeroHostname(item.hostname)
    }));
  };

  return {
    data,
    carregando,
    erro,
    obterProximoHostnameDisponivel,
    obterEstatisticasResumo,
    registrarUsoHostname,
    obterDadosFiltrados,
    obterDadosFormatados,
    recarregar: carregarDados
  };
};
