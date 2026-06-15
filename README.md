# Desafio Full Stack - ResendeMH

---

## Pré-requisitos

- Node.js v18 ou superior
- npm v9 ou superior

---

## Como executar

Clone este repositório e abra 2 terminais

### Terminal 1 — Back-end

```bash
cd backend
npm install
npm run dev
```

Servidor disponível em http://localhost:3001

### Terminal 2 — Front-end

```bash
cd frontend
npm install
npm run dev
```

App disponível em http://localhost:5173

> Certifique-se de que o back-end está rodando antes de iniciar o front-end.

---

## Endpoints da API

| Método | Endpoint                     | Descrição                            |
| ------ | ---------------------------- | ------------------------------------ |
| GET    | `/api/atendimentos`          | Lista paginada com filtros           |
| GET    | `/api/atendimentos/metricas` | KPIs e dados agregados para gráficos |

### Parâmetros aceitos em `/api/atendimentos`

| Parâmetro | Tipo   | Descrição                                        |
| --------- | ------ | ------------------------------------------------ |
| `busca`   | string | Busca textual em cliente, advogado e organização |
| `page`    | number | Página atual (padrão: `1`)                       |
| `limit`   | number | Registros por página (padrão: `10`)              |

---

## Estrutura do projeto

```
desafio-resendemh/
├── backend/
│   ├── controllers/
│   │   ├── atendimentosController.js  # lógica de filtros, paginação e métricas
│   │   └── mapearAtendimento.js       # mapeamento do JSON original para camelCase
│   ├── data/
│   │   └── atendimentos.json          # base de dados mock
│   ├── routes/
│   │   └── atendimentos.js            # definição das rotas Express
│   ├── app.js                         # entrada do servidor
│   ├── .env                           # variáveis de ambiente
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Dashboard/
    │   │   │   └── SecaoKPI.jsx           # cards de KPI com Suspense
    │   │   ├── Graficos/
    │   │   │   ├── GraficoStatus.jsx      # gráfico de pizza por status
    │   │   │   ├── GraficoEvolucaoMensal.jsx  # gráfico de linha mensal
    │   │   │   └── GraficoSkeleton.jsx    # skeleton de loading dos gráficos
    │   │   ├── KPICard/
    │   │   │   ├── KPICard.jsx            # card reutilizável de métrica
    │   │   │   └── KPICardSkeleton.jsx    # skeleton de loading do card
    │   │   └── Tabela/
    │   │       ├── TabelaAtendimentos.jsx # tabela principal
    │   │       ├── TabelaSkeleton.jsx     # skeleton de loading da tabela
    │   │       ├── Filtros.jsx            # inputs de busca e filtro
    │   │       ├── Paginacao.jsx          # controles de paginação
    │   │       └── BotoesExportacao.jsx   # botões CSV e PDF
    │   ├── hooks/
    │   │   ├── useAtendimentos.js         # estado, filtros e paginação da tabela
    │   │   └── useMetricas.js             # busca de métricas para o dashboard
    │   ├── services/
    │   │   ├── api.js                     # instância axios e funções de chamada
    │   │   └── promises.js                # promises compartilhadas para o Suspense
    │   └── utils/
    │       ├── exportCSV.js               # geração e download de CSV via PapaParse
    │       └── exportPDF.js               # geração e download de PDF via jsPDF
    └── package.json
```

---

## Dependências e justificativas

### Back-end

| Pacote    | Justificativa                                                 |
| --------- | ------------------------------------------------------------- |
| `express` | Servidor HTTP minimalista e amplamente adotado                |
| `cors`    | Habilita requisições cross-origin do front-end React          |
| `dotenv`  | Separa configurações sensíveis do código-fonte                |
| `nodemon` | Reinicia o servidor automaticamente durante o desenvolvimento |

### Front-end

| Pacote            | Justificativa                                                             |
| ----------------- | ------------------------------------------------------------------------- |
| `axios`           | Cliente HTTP com suporte a interceptors e tratamento de erro centralizado |
| `recharts`        | Biblioteca de gráficos declarativa e compatível com React                 |
| `jspdf`           | Geração de PDF no cliente sem dependência de back-end                     |
| `jspdf-autotable` | Plugin do jsPDF para renderização de tabelas formatadas no PDF            |
| `papaparse`       | Serialização confiável de arrays JavaScript para CSV                      |
| `tailwind`        | Para maior estilização dos componentes                                    |

---

## Decisões técnicas

**Criação do JSON inicial**
Foi criado o arquivo `atendimentos.json` exportando os dados da planilha que foi enviada junto ao desafio.

**Mapeamento do JSON na inicialização**
O arquivo `atendimentos.json` possui chaves com nomes longos em português
(ex: `"Responsável pelo agendamento"`). Foi criado o arquivo `mapearAtendimento.js`
que converte essas chaves para camelCase simples (`responsavelAgendamento`, `nomeAssistido`, etc.) uma única vez na carga do módulo. Isso mantém todo o restante do código limpo e desacoplado do formato original do arquivo.

**Array em memória no back-end**
Os dados são carregados via `import` do JSON e mantidos como array em memória
durante toda a execução do servidor. Filtros, busca e paginação são feitos com
métodos nativos do JavaScript (`.filter()`, `.slice()`), sem necessidade de
banco de dados para o escopo deste projeto.

**Suspense com `use()` no front-end**
Os componentes de KPI e gráficos utilizam a API `use()` do React 18 combinada
com `Suspense` para gerenciar o estado de loading de forma declarativa. A promise
é criada uma única vez em `services/promises.js` e compartilhada entre os
componentes, evitando múltiplas chamadas à mesma rota de métricas.

**Debounce na busca textual**
O hook `useAtendimentos` implementa debounce de 300ms via `useRef` e `setTimeout`
no `useEffect`. Isso evita uma requisição ao servidor a cada tecla digitada,
disparando a busca apenas quando o usuário para de digitar.

**Exportação com todos os registros filtrados**
Ao clicar em exportar CSV ou PDF, uma nova requisição é feita com `limit=99999`
mantendo os filtros ativos (busca, status, tipo). Dessa forma a exportação sempre
reflete o conjunto completo de resultados filtrados, não apenas a página visível.

---

## Limitações conhecidas e melhorias futuras

- Sem autenticação ou controle de acesso (fora do escopo do projeto)
- O array em memória não persiste escritas — reiniciar o servidor restaura os dados originais do JSON
- A exportação PDF em landscape pode truncar nomes longos em telas menores
- Melhorias futuras: substituir o JSON por banco de dados relacional (SQLite / PostgreSQL), adicionar autenticação JWT, testes automatizados com Vitest e modo escuro
