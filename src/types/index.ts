// types/index.ts

export interface HostnameRecord {
  id: string;
  hostname: string;
  sector: 'FARMACIA-UTI' | 'HEMC' | 'HMCOVAS' | 'SAU' | 'HEMATOLOGIA' | 'CLINICA PEDIATRICA' | 'PSIQUIATRIA' | 'DESKTOP';
  dataUso: string;
  horaUso: string;
  emUso: boolean;
  hostnameAntigo?: string; // Novo campo para hostname antigo
  ad?: string; // Novo campo para AD
}

export interface EstatisticasResumo {
  totalUsados: number;
  totalDisponiveis: number;
  porSetor: Record<string, number>;
  usosRecentes: HostnameRecord[];
}

export interface HostnameGenerator {
  proximoDisponivel: string;
  sequencia: number[];
  lacunas: string[];
}

export interface FiltroHostname {
  setor?: string;
  dataInicio?: string;
  dataFim?: string;
  pesquisa?: string;
}

export interface ExportConfig {
  formato: 'csv' | 'excel' | 'pdf';
  campos: string[];
  filtros: FiltroHostname;
}