import { HostnameRecord } from '../types';

class GoogleSheetsService {
  private apiKey: string;
  private spreadsheetId: string;
  private range: string;

  constructor() {
    // Configure suas credenciais aqui - Vite usa import.meta.env ao invés de process.env
    this.apiKey = import.meta.env.VITE_GOOGLE_SHEETS_API_KEY || '';
    this.spreadsheetId = import.meta.env.VITE_GOOGLE_SHEET_ID || '';
    this.range = 'Respostas ao formulário 1!A:E'; // Range corrigido para A:E
  }

  async buscarDadosHostname(): Promise<string[][]> {
    try {
      // Se não tiver API configurada, usar dados mock baseados na imagem
      if (!this.apiKey || !this.spreadsheetId) {
        return this.getDadosMock();
      }

      const url = `https://sheets.googleapis.com/v4/spreadsheets/${this.spreadsheetId}/values/${this.range}?key=${this.apiKey}`;
      
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Erro na API do Google Sheets: ${response.status}`);
      }

      const data = await response.json();
      return data.values || [];
      
    } catch (error) {
      console.error('Erro ao buscar dados do Google Sheets:', error);
      // Em caso de erro, retornar dados mock
      return this.getDadosMock();
    }
  }

  private getDadosMock(): string[][] {
    // Dados baseados na imagem fornecida
    return [
      ['Carimbo de data/hora', 'Qual é o Setor ?', 'Faz parte de qual AD ?', 'Qual o HOSTNAME ? (Antigo)', 'Qual será o HOSTNAME ? (Novo)'],
      ['16/09/2025 18:39:01', 'FARMACIA-UTI', 'HMCOVAS', 'FSU-003', 'HEMC-PC-188'],
      ['16/09/2025 18:07:01', 'FARMACIA-UTI', 'HEMC', 'FSU-002', 'HEMC-PC-189'],
      ['16/09/2025 15:54:42', 'FARMACIA-UTI', 'HEMC', 'FARSATUTI-004', 'HEMC-PC-190'],
      ['12/09/2025 17:53:15', 'SAU', 'HMCOVAS', 'N/D', 'HEMC-PC-191'],
      ['12/09/2025 17:25:00', 'HEMATOLOGIA', 'HMCOVAS', 'N/D', 'HEMC-PC-192'],
      ['16/09/2025 10:52:29', 'CLINICA PEDIATRICA', 'HMCOVAS', 'MEDPED-02', 'HEMC-PC-193'],
      ['17/09/2025 09:21:02', 'PSIQUIATRIA', 'HEMC', 'MEDPSIQ-002', 'HEMC-PC-194'],
      ['17/09/2025 09:50:23', 'PSIQUIATRIA', 'HEMC', 'MEDPSIQ-003', 'HEMC-PC-195'],
      ['16/09/2025 09:37:44', 'CLINICA PEDIATRICA', 'HMCOVAS', 'MEDPED-01', 'HEMC-PC-198']
    ];
  }

  async adicionarNovoHostname(hostname: string, setor: string): Promise<void> {
    try {
      if (!this.apiKey || !this.spreadsheetId) {
        console.log('Mock: Adicionando novo hostname', { hostname, setor });
        return;
      }

      const url = `https://sheets.googleapis.com/v4/spreadsheets/${this.spreadsheetId}/values/${this.range}:append?valueInputOption=USER_ENTERED&key=${this.apiKey}`;
      
      const novaLinha = [
        new Date().toLocaleString('pt-BR'),
        setor,
        'HEMC', // AD padrão
        '', // Hostname antigo vazio para novos
        hostname
      ];

      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          values: [novaLinha]
        })
      });

      if (!response.ok) {
        throw new Error(`Erro ao adicionar hostname: ${response.status}`);
      }

    } catch (error) {
      console.error('Erro ao adicionar novo hostname:', error);
      throw error;
    }
  }

  async atualizarUsoHostname(hostname: string, setor: string): Promise<void> {
    // Implementar lógica de atualização se necessário
    console.log('Atualizando uso do hostname:', { hostname, setor });
  }

  // Método para validar sequência de hostnames
  validarSequenciaHostnames(dados: string[][]): { valido: boolean; problemas: string[] } {
    const problemas: string[] = [];
    const hostnames = dados.slice(1)
      .filter(linha => linha[4] && linha[4].trim())
      .map(linha => linha[4].trim())
      .filter(hostname => hostname.startsWith('HEMC-PC-'));

    // Extrair números e verificar sequência
    const numeros = hostnames
      .map(hostname => {
        const match = hostname.match(/HEMC-PC-(\d+)$/);
        return match ? parseInt(match[1]) : 0;
      })
      .filter(num => num > 0)
      .sort((a, b) => a - b);

    // Verificar duplicatas
    const duplicatas = numeros.filter((num, index) => numeros.indexOf(num) !== index);
    if (duplicatas.length > 0) {
      problemas.push(`Números duplicados encontrados: ${duplicatas.join(', ')}`);
    }

    // Verificar lacunas na sequência
    if (numeros.length > 0) {
      const maiorNumero = Math.max(...numeros);
      const menorNumero = Math.min(...numeros);
      
      for (let i = menorNumero; i <= maiorNumero; i++) {
        if (!numeros.includes(i)) {
          problemas.push(`Lacuna na sequência: HEMC-PC-${i.toString().padStart(3, '0')} não encontrado`);
        }
      }
    }

    return {
      valido: problemas.length === 0,
      problemas
    };
  }

  // Método para obter estatísticas da planilha
  async obterEstatisticasPlanilha() {
    const dados = await this.buscarDadosHostname();
    const registros = dados.slice(1).filter(linha => linha[4] && linha[4].trim());
    
    const setores = registros.reduce((acc, linha) => {
      const setor = linha[1] || 'Não definido';
      acc[setor] = (acc[setor] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const ads = registros.reduce((acc, linha) => {
      const ad = linha[2] || 'Não definido';
      acc[ad] = (acc[ad] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const validacao = this.validarSequenciaHostnames(dados);

    return {
      totalRegistros: registros.length,
      distribucaoPorSetor: setores,
      distribucaoPorAD: ads,
      validacaoSequencia: validacao,
      ultimaAtualizacao: new Date().toISOString()
    };
  }
}

export const servicoGoogleSheets = new GoogleSheetsService();
