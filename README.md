# Sistema de Gestão Corporativa de Hostnames

Uma aplicação web moderna e responsiva para gerenciar hostnames corporativos com integração ao Google Sheets.

## Funcionalidades

- 🚀 **Geração Dinâmica de Hostnames**: Gera automaticamente o próximo hostname disponível em sequência
- 📊 **Estatísticas em Tempo Real**: Dashboard abrangente mostrando estatísticas de uso e tendências
- 🏢 **Gestão por Setores**: Rastreie o uso de hostnames em diferentes setores (Desktop, Notebook, Tablet, Mini-PC)
- 📱 **100% Responsivo**: Otimizado para dispositivos móveis, tablets e desktops
- 🔍 **Filtragem Avançada**: Filtre hostnames usados por setor com busca em tempo real
- 📈 **Análise de Uso**: Gráficos visuais e métricas para padrões de uso de hostnames
- 🔒 **Pronto para Empresas**: Design profissional adequado para ambientes corporativos

## Integração com Google Sheets

### Instruções de Configuração

1. **Criar Projeto no Google Cloud**
   - Acesse o [Google Cloud Console](https://console.cloud.google.com/)
   - Crie um novo projeto ou selecione um existente

2. **Habilitar API do Google Sheets**
   - Navegue para APIs e Serviços > Biblioteca
   - Pesquise por "Google Sheets API"
   - Clique em "Habilitar"

3. **Criar Credenciais da API**
   - Vá para APIs e Serviços > Credenciais
   - Clique em "Criar Credenciais" > "Chave de API"
   - Copie a chave de API gerada

4. **Configurar Variáveis de Ambiente**
   - Copie `.env.example` para `.env`
   - Substitua `your_google_sheets_api_key_here` pela sua chave de API real

5. **Configuração da Planilha**
   - Certifique-se de que sua planilha do Google Sheets seja publicamente legível
   - A estrutura deve incluir as colunas: HOSTNAME, SECTOR, DATE_USED, TIME_USED, IS_USED

### Estrutura Esperada da Planilha

| HOSTNAME | SECTOR   | DATE_USED  | TIME_USED | IS_USED |
|----------|----------|------------|-----------|---------|
| HOST001  | DESKTOP  | 2024-01-15 | 10:30 AM  | TRUE    |
| HOST002  | NOTEBOOK | 2024-01-15 | 11:45 AM  | TRUE    |
| HOST003  |          |            |           | FALSO   |

## Tecnologias Utilizadas

- **React 18** with TypeScript
- **Tailwind CSS** para design responsivo
- **Lucide React** para ícones modernos
- **API do Google Sheets** para integração de dados
- **Vite** para desenvolvimento e build rápidos

## Instalação e Desenvolvimento

1. **Instalar Dependências**
   ```bash
   npm install
   ```

2. **Configurar Ambiente**
   ```bash
   cp .env.example .env
   # Edite .env com sua chave de API do Google Sheets
   ```

3. **Iniciar Servidor de Desenvolvimento**
   ```bash
   npm run dev
   ```

4. **Build para Produção**
   ```bash
   npm run build
   ```

## Arquitetura

### Estrutura de Componentes
- `App.tsx` - Componente principal da aplicação
- `components/Header.tsx` - Navegação e funcionalidade de atualização
- `components/HostnameGenerator.tsx` - Interface principal de geração de hostnames
- `components/SummaryPanel.tsx` - Dashboard de estatísticas e análises
- `components/HostnameFilter.tsx` - Funcionalidade de filtragem e busca
- `components/StatsCard.tsx` - Cartões reutilizáveis de exibição de estatísticas

### Serviços
- `services/googleSheetsService.ts` - Integração com API do Google Sheets
- `hooks/useHostnameData.ts` - Hook customizado para gestão de dados

### Destaques das Funcionalidades

1. **Design Mobile-First**: Layout responsivo que funciona perfeitamente em todos os tamanhos de dispositivos
2. **Atualizações em Tempo Real**: Atualizações instantâneas da UI ao gerar novos hostnames
3. **Tratamento de Erros**: Limites de erro abrangentes e feedback ao usuário
4. **Estados de Carregamento**: Animações suaves de carregamento e telas esqueleto
5. **Acessibilidade**: Design compatível com WCAG com rótulos ARIA adequados

## Melhorias Futuras

- Suporte à migração de banco de dados (Supabase/Firebase)
- Autenticação de usuário e gestão de funções
- Recursos avançados de relatórios e exportação
- Operações em lote de hostnames
- Endpoint de API para integrações de terceiros
- Fluxos de trabalho automatizados de atribuição de hostnames

## Suporte

Para problemas e solicitações de recursos, consulte a documentação do projeto ou entre em contato com a equipe de desenvolvimento.