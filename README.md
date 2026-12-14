# DISC Tech 2.0 — Mapa Tech

[![TypeScript](https://img.shields.io/badge/TypeScript-5%2B-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=111827)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![D3.js](https://img.shields.io/badge/D3.js-7-F9A03C?logo=d3dotjs&logoColor=white)](https://d3js.org/)
[![Express](https://img.shields.io/badge/Express-4-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![Google Gemini](https://img.shields.io/badge/Google_Gemini-2.5_Flash-4285F4?logo=googlegemini&logoColor=white)](https://ai.google.dev/)
[![Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?logo=vercel&logoColor=white)](https://disc-tech.vercel.app/)

**Plataforma interativa de análise de perfil comportamental DISC e transição de carreira adaptada ao ecossistema de Tecnologia (TI) no Brasil — com avaliação prática, radar comportamental em D3.js, explorador de carreiras, exportação em PDF e mentoria de carreira com IA.**

👉 **Acesse em produção:** [https://disc-tech.vercel.app](https://disc-tech.vercel.app/)

---

## Sumário

- [Visão Geral do Produto](#visão-geral-do-produto)
- [Os 4 Arquétipos Comportamentais em TI](#os-4-arquétipos-comportamentais-em-ti)
- [Principais Funcionalidades](#principais-funcionalidades)
- [Stack Tecnológica](#stack-tecnológica)
- [Arquitetura do Projeto](#arquitetura-do-projeto)
- [Endpoint de Mentoria IA](#endpoint-de-mentoria-ia)
- [Como Executar Localmente](#como-executar-localmente)
- [Variáveis de Ambiente](#variáveis-de-ambiente)
- [Deploy](#deploy)
- [Licença](#licença)

---

## Visão Geral do Produto

Escolher a área certa dentro da tecnologia ou conduzir uma transição de carreira sem clareza sobre o próprio perfil gera dispersão e frustração. O **DISC Tech 2.0 (Mapa Tech)** traduz a metodologia comportamental **DISC** para situações reais do cotidiano de squads de engenharia, produto, dados e design.

Ao concluir a avaliação, a pessoa usuária recebe um diagnóstico completo com visualização em gráfico radar, áreas de TI mais alinhadas ao seu perfil, kit de transição para a primeira vaga (Estágio, Trainee ou Júnior) e um mentor com Inteligência Artificial para montar um **Plano Prático de 90 Dias** ou **Treino de Entrevista**.

---

## Os 4 Arquétipos Comportamentais em TI

| Eixo | Arquétipo | Perfil Natural | Áreas com Alta Afinidade |
| --- | --- | --- | --- |
| **D** | **Executor** | Ação, decisão rápida, foco em entrega e destravar gargalos | Produto & Agilidade, Backend, Suporte & Cloud |
| **I** | **Conector** | Comunicação, visão de usuário, articulação e ponte entre negócio e tech | UX/UI Design, Produto & Agilidade, Frontend |
| **S** | **Consistente** | Ritmo constante, organização, previsibilidade e colaboração no time | Suporte & Cloud, QA / Tester, Análise de Dados & BI |
| **C** | **Analítico** | Lógica, rigor técnico, atenção a detalhes e qualidade estrutural | Análise de Dados & BI, Backend, QA / Tester |

---

## Principais Funcionalidades

### 1. Avaliação Comportamental Adaptada para TI (`AssessmentQuiz`)
- Cenários práticos contextualizados na rotina de tecnologia, sem jargões abstratos de RH.
- Cálculo percentual dos 4 eixos (**D, I, S, C**) com identificação do perfil dominante e combinações (`discCalculator.ts`).

### 2. Relatório de Perfil & Visualização de Dados (`ResultReport`)
- **Gráfico Radar Comportamental (`RadarChart`):** renderizado dinamicamente com **D3.js**.
- **Radar de Soft Skills em Squad (`SquadSoftSkillsRadar`):** leitura visual de como o perfil interage com o time de tecnologia.
- **Exportação em PDF:** geração de relatório baixável no cliente usando `jspdf` + `html2canvas`.

### 3. Explorador & Kit de Transição para TI (`TransitionExplorer` & `TransitionToolkit`)
- Mapeamento de experiências anteriores (`PREVIOUS_BACKGROUNDS`) para habilidades transferíveis em tecnologia.
- **Trilhas e Roadmaps (`RoadmapSection`):** direcionamento prático por área recomendada para evitar estudar múltiplos assuntos sem foco.

### 4. Mentoria de Carreira com IA (`AiCoachModal`)
Integração server-side via `/api/ai/coach` com **Google Gemini (`gemini-2.5-flash`)** em dois modos:
- **Plano Prático 30-60-90 Dias:** roteiro personalizado para estudos, primeiro projeto de portfólio, ajuste de LinkedIn/currículo e candidaturas direcionadas.
- **Treino de Entrevista (1ª Vaga / Transição):** 3 perguntas reais adaptadas ao perfil DISC, o que quem entrevista busca avaliar e como estruturar respostas usando projetos de estudo e bagagem prévia.
- **Fallback Resiliente:** caso `GEMINI_API_KEY` não esteja configurada, o backend gera automaticamente um plano estruturado local sem interromper a experiência.

### 5. Histórico Comparativo & Compartilhamento
- **Histórico de Evolução (`HistoryComparison`):** salva avaliações em `localStorage` permitindo comparar mudanças de perfil ao longo do tempo.
- **Compartilhamento Social (`SocialShareModal`):** gera link codificado do resultado (`shareUtils.ts`) para compartilhar o perfil em redes como LinkedIn ou comparar com colegas.

---

## Stack Tecnológica

| Camada | Tecnologias |
| --- | --- |
| **Frontend** | React 19, TypeScript, Vite 8, Tailwind CSS v4, Motion, Lucide React, Canvas Confetti |
| **Visualização & Exportação** | D3.js (`d3`), `jspdf`, `html2canvas` |
| **Backend** | Node.js, Express 4, `tsx`, `esbuild` |
| **IA (Server-Side)** | `@google/genai` (`gemini-2.5-flash`) com fallback estruturado local |
| **CI/CD & Deploy** | GitHub Actions (`.github/workflows/deploy.yml`), Vercel |

---

## Arquitetura do Projeto

```text
disc-tech/
├── .github/workflows/
│   └── deploy.yml                       # Pipeline de CI/CD
├── src/
│   ├── components/
│   │   ├── Header.tsx                   # Navegação principal por abas
│   │   ├── AmbientLayer.tsx             # Camada visual ambiente
│   │   ├── AssessmentQuiz.tsx           # Questionário comportamental DISC para TI
│   │   ├── ResultReport.tsx             # Diagnóstico completo e exportação PDF
│   │   ├── RadarChart.tsx               # Gráfico radar DISC construído com D3.js
│   │   ├── SquadSoftSkillsRadar.tsx     # Radar de dinâmica e soft skills em squad
│   │   ├── TransitionExplorer.tsx       # Explorador de áreas tech e bagagem prévia
│   │   ├── TransitionToolkit.tsx        # Ferramentas práticas para transição de carreira
│   │   ├── RoadmapSection.tsx           # Trilhas de estudo recomendadas por perfil
│   │   ├── AiCoachModal.tsx             # Modal de Plano 90 Dias e Treino de Entrevista (IA)
│   │   ├── HistoryComparison.tsx        # Comparação histórica de avaliações salvas
│   │   └── SocialShareModal.tsx         # Compartilhamento de resultado por link
│   ├── data/
│   │   ├── discData.ts                  # Perfis DISC, pontos fortes e recomendações
│   │   ├── roadmapData.ts               # Trilhas de estudo por área
│   │   └── transitionData.ts            # Mapeamento de profissões anteriores → TI
│   ├── types/
│   │   └── disc.ts                      # Tipagens TypeScript (DiscLetter, QuizMode, TestRecord)
│   ├── utils/
│   │   ├── discCalculator.ts            # Cálculo de pontuação DISC e persistência local
│   │   ├── shareUtils.ts                # Codificação/decodificação de perfis compartilhados
│   │   └── visualFx.ts                  # Efeitos visuais e paleta por arquétipo
│   ├── App.tsx                          # Orquestração de abas, lazy loading e estado
│   ├── main.tsx                         # Bootstrap React
│   └── index.css                        # Estilos globais e Tailwind CSS v4
├── server.ts                            # Servidor Express + Vite middleware + /api/ai/coach
├── vercel.json                          # Rewrites SPA para deploy na Vercel
├── vite.config.ts                       # Configuração Vite
├── tsconfig.json                        # Configuração TypeScript
├── .env.example                         # Modelo de variáveis de ambiente
└── package.json                         # Scripts de dev, build client/server e lint
```

---

## Endpoint de Mentoria IA

### `POST /api/ai/coach`

Gera um **Plano Prático de 90 Dias** (`requestType: "pdi"` / padrão) ou um **Treino de Entrevista** (`requestType: "interview"`) em Markdown.

```json
{
  "name": "Karla",
  "dominant": "D",
  "pct": { "D": 42, "I": 24, "S": 16, "C": 18 },
  "targetRole": "Desenvolvedora Frontend Júnior",
  "requestType": "interview"
}
```

---

## Como Executar Localmente

### Pré-requisitos
- **Node.js** 20+ (ou **Bun** 1.0+)
- **npm** ou **bun**

### Passo a passo

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/karla08C/disc-tech.git
   cd disc-tech
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Configure as variáveis de ambiente (opcional):**
   ```bash
   cp .env.example .env
   ```
   Adicione `GEMINI_API_KEY` caso deseje usar respostas dinâmicas do Google Gemini. Sem a chave, o servidor ativa automaticamente o modo de fallback estruturado local.

4. **Execute em modo desenvolvimento:**
   ```bash
   npm run dev
   ```
   Acesse em: `http://localhost:3000`

### Scripts Disponíveis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor Express + Vite com HMR na porta `3000` |
| `npm run build` | Compila o frontend (`vite build`) e o servidor (`esbuild` → `dist/server.js`) |
| `npm start` | Executa o servidor de produção (`node dist/server.js`) |
| `npm run lint` | Executa validação de tipos TypeScript (`tsc --noEmit`) |

---

## Variáveis de Ambiente

| Variável | Obrigatória | Descrição |
| --- | --- | --- |
| `GEMINI_API_KEY` | Opcional | Chave do Google Gemini usada no endpoint `/api/ai/coach` (possui fallback local automático). |
| `PORT` | Opcional | Porta HTTP do servidor Express (padrão: `3000`). |
| `APP_URL` | Opcional | URL pública da aplicação em produção. |

---

## Deploy

O projeto possui configuração pronta para a **Vercel** (`vercel.json`) e workflow de automação em `.github/workflows/deploy.yml`. Para deploy full-stack com o endpoint `/api/ai/coach` ativo em produção, execute `npm run build` seguido de `npm start` configurando `GEMINI_API_KEY` no ambiente.

---

## Licença

Distribuído sob a licença **MIT**.
