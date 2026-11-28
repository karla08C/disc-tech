import React, { useState, useMemo, useEffect } from 'react';
import {
  Compass,
  Sparkles,
  Sun,
  Moon,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Layers,
  Calendar,
  FolderGit2,
  ExternalLink,
  Copy,
  Check,
  ChevronDown,
  ChevronUp,
  Award,
  SlidersHorizontal,
  X,
  RotateCcw,
  Target,
  TrendingUp,
  Lightbulb
} from 'lucide-react';

// ============================================================================
// DADOS ESTRUTURADOS DO MODELO DE REFERÊNCIA AUTORAL (DISC TECH 2.0)
// ============================================================================

const ORIGENS_PROFISSIONAIS = [
  {
    id: 'primeiro_emprego',
    label: 'Estou começando agora / Primeiro emprego',
    sublabel: 'Estudante, recém-formado ou buscando a 1ª oportunidade profissional',
    ativoTitulo: 'Fluência digital nativa & mente aberta sem vícios operacionais',
    vantagens: [
      'Curiosidade natural para explorar novas ferramentas e ambientes digitais',
      'Abertura para absorver boas práticas modernas do zero, sem vícios antigos',
      'Facilidade com colaboração online, comunicação ágil e aprendizado contínuo'
    ],
    dicaTransicao:
      'Escolha apenas UMA porta de entrada e construa 2 projetos práticos nos próximos 60 dias. Recrutadores júnior valorizam consistência visível muito mais do que vários certificados soltos.',
    bonusCarreiras: {
      dados_bi: 10,
      qa_tester: 12,
      frontend: 12,
      ux_ui: 10,
      produto_agilidade: 6,
      backend: 10,
      suporte_cloud: 14,
      seguranca_grc: 6
    }
  },
  {
    id: 'financas_direito_adm',
    label: 'Finanças, Contabilidade, Direito ou Administração',
    sublabel: 'Analista financeiro, administrativo, advogado, auditor, contador',
    ativoTitulo: 'Rigor analítico, leitura de regras, planilhas e controle de riscos',
    vantagens: [
      'Domínio prévio de lógica de negócio, indicadores, auditoria e planilhas estruturadas',
      'Capacidade de interpretar normas, contratos e requisitos complexos sem ambiguidade',
      'Mentalidade orientada a governança, prevenção de falhas e tomada de decisão com evidências'
    ],
    dicaTransicao:
      'Não esconda seu passado corporativo no LinkedIn: empresas de tecnologia (fintechs, legaltechs e ERPs) disputam profissionais que já entendem regras fiscais, conformidade e métricas.',
    bonusCarreiras: {
      dados_bi: 18,
      qa_tester: 12,
      frontend: 4,
      ux_ui: 5,
      produto_agilidade: 15,
      backend: 8,
      suporte_cloud: 6,
      seguranca_grc: 20
    }
  },
  {
    id: 'vendas_mkt_comunicacao',
    label: 'Vendas, Marketing, Comercial ou Comunicação',
    sublabel: 'Vendedor, SDR, social media, analista de marketing, jornalista',
    ativoTitulo: 'Leitura de público, funil de conversão, empatia e storytelling',
    vantagens: [
      'Entendimento profundo da jornada do cliente, objeções reais e métricas de conversão',
      'Facilidade para traduzir conceitos complexos em mensagens claras para qualquer público',
      'Mentalidade orientada a experimentos, testes A/B, resultados e comunicação entre áreas'
    ],
    dicaTransicao:
      'Use sua habilidade de comunicação para documentar sua transição publicamente no LinkedIn e criar projetos focados em experiência do usuário, métricas de produto ou funis de dados.',
    bonusCarreiras: {
      dados_bi: 14,
      qa_tester: 8,
      frontend: 10,
      ux_ui: 16,
      produto_agilidade: 18,
      backend: 4,
      suporte_cloud: 6,
      seguranca_grc: 6
    }
  },
  {
    id: 'atendimento_rh_educacao',
    label: 'Atendimento, Suporte, RH ou Educação',
    sublabel: 'Professor, psicólogo, RH, atendimento ao cliente, recepção, suporte',
    ativoTitulo: 'Escuta ativa, didática, resolução de conflitos e foco humano',
    vantagens: [
      'Empatia genuína para identificar onde o usuário final trava ou se frustra',
      'Didática e paciência para documentar processos, treinar pessoas e destravar times',
      'Inteligência emocional para lidar com chamados críticos, prazos e alinhamentos'
    ],
    dicaTransicao:
      'Sua capacidade de ouvir pessoas e organizar fluxos é o coração de Produto, Agilidade, UX e Suporte N2. Destaque situações em que você resolveu problemas recorrentes de usuários.',
    bonusCarreiras: {
      dados_bi: 8,
      qa_tester: 14,
      frontend: 8,
      ux_ui: 15,
      produto_agilidade: 18,
      backend: 5,
      suporte_cloud: 16,
      seguranca_grc: 10
    }
  },
  {
    id: 'operacoes_saude_engenharias',
    label: 'Operações, Logística, Saúde ou Outras Engenharias',
    sublabel: 'Engenheiro civil/mecânico, enfermeiro, supervisor de logística, técnico',
    ativoTitulo: 'Visão sistêmica, diagnóstico de causa raiz e resiliência sob pressão',
    vantagens: [
      'Raciocínio lógico estruturado para mapear gargalos, fluxos operacionais e eficiência',
      'Disciplina com protocolos de segurança, rastreabilidade e qualidade contínua',
      'Calma e método para investigar incidentes críticos até encontrar a causa raiz'
    ],
    dicaTransicao:
      'Engenharia de software, infraestrutura e análise de dados usam exatamente a mesma lógica de processos e resolução de problemas que você já aplica no mundo físico.',
    bonusCarreiras: {
      dados_bi: 16,
      qa_tester: 15,
      frontend: 8,
      ux_ui: 6,
      produto_agilidade: 12,
      backend: 16,
      suporte_cloud: 18,
      seguranca_grc: 12
    }
  },
  {
    id: 'design_arquitetura_artes',
    label: 'Design Gráfico, Arquitetura, Moda ou Artes Visuais',
    sublabel: 'Designer gráfico, arquiteto, editor de vídeo, ilustrador',
    ativoTitulo: 'Hierarquia visual, ergonomia, prototipação e sensibilidade estética',
    vantagens: [
      'Domínio nativo de tipografia, grid, contraste, composição e psicologia das cores',
      'Habilidade de transformar ideias abstratas em protótipos tangíveis e navegáveis',
      'Olhar refinado para detalhes de interface, fluxo espacial e experiência de uso'
    ],
    dicaTransicao:
      'Migrar do visual estático para interfaces digitais exige focar em usabilidade, sistemas de design (Figma) e acessibilidade. Um único estudo de caso bem documentado já abre portas.',
    bonusCarreiras: {
      dados_bi: 5,
      qa_tester: 10,
      frontend: 18,
      ux_ui: 22,
      produto_agilidade: 10,
      backend: 4,
      suporte_cloud: 4,
      seguranca_grc: 4
    }
  }
];

const ARQUETIPOS_DISC = [
  {
    letra: 'D',
    titulo: 'O Impulsionador',
    perfilCurto: 'Perfil Executor',
    subtitulo: 'Perfil Executor · Ação & Resultado',
    corBg: 'bg-rose-500/10 dark:bg-rose-500/15',
    corBorda: 'border-rose-500/30',
    corBadge: 'bg-rose-600 text-white',
    corTexto: 'text-rose-600 dark:text-rose-400',
    corBarra: 'bg-rose-500',
    descricao:
      'Vai direto ao ponto, toma decisões rápidas, destrava gargalos e transforma ideias em entregas reais.',
    atuacaoTech: 'Lidera entregas, toma decisões de escopo sob pressão e mantém o time focado no impacto real.',
    carreirasMatch: ['Produto & Agilidade', 'Backend', 'Suporte & Cloud']
  },
  {
    letra: 'I',
    titulo: 'O Articulador',
    perfilCurto: 'Perfil Conector',
    subtitulo: 'Perfil Conector · Pessoas & Visão',
    corBg: 'bg-amber-500/10 dark:bg-amber-500/15',
    corBorda: 'border-amber-500/30',
    corBadge: 'bg-amber-500 text-slate-950',
    corTexto: 'text-amber-600 dark:text-amber-400',
    corBarra: 'bg-amber-500',
    descricao:
      'Aproxima pessoas, traduz o que o cliente precisa, engaja equipes e cria pontes entre negócios e tecnologia.',
    atuacaoTech: 'Facilita cerimônias, conduz entrevistas com usuários e dá vida visual e comunicativa aos produtos.',
    carreirasMatch: ['UX / UI Design', 'Produto & Agilidade', 'Frontend']
  },
  {
    letra: 'S',
    titulo: 'O Sustentador',
    perfilCurto: 'Perfil Consistente',
    subtitulo: 'Perfil Consistente · Ritmo & Estabilidade',
    corBg: 'bg-emerald-500/10 dark:bg-emerald-500/15',
    corBorda: 'border-emerald-500/30',
    corBadge: 'bg-emerald-600 text-white',
    corTexto: 'text-emerald-600 dark:text-emerald-400',
    corBarra: 'bg-emerald-500',
    descricao:
      'Mantém a operação rodando com estabilidade, calma e previsibilidade, sendo o alicerce confiável do time.',
    atuacaoTech: 'Sustenta ambientes em produção, garante processos previsíveis e apoia colegas e usuários com calma.',
    carreirasMatch: ['Suporte & Cloud', 'QA / Tester', 'Análise de Dados & BI']
  },
  {
    letra: 'C',
    titulo: 'O Investigador',
    perfilCurto: 'Perfil Analítico',
    subtitulo: 'Perfil Analítico · Lógica & Qualidade',
    corBg: 'bg-indigo-500/10 dark:bg-indigo-500/15',
    corBorda: 'border-indigo-500/30',
    corBadge: 'bg-indigo-600 text-white',
    corTexto: 'text-indigo-600 dark:text-indigo-400',
    corBarra: 'bg-indigo-500',
    descricao:
      'Investiga detalhes, valida padrões com rigor e garante que dados, regras e sistemas funcionem sem falhas.',
    atuacaoTech: 'Investiga anomalias, estrutura bancos de dados, blinda sistemas contra vulnerabilidades e valida regras.',
    carreirasMatch: ['Análise de Dados & BI', 'Segurança & GRC', 'QA / Tester', 'Backend']
  }
];

const PERGUNTAS_DISC = [
  {
    id: 1,
    situacao: 'Quando um projeto importante muda de direção de última hora, qual é a sua reação imediata?',
    opcoes: [
      { texto: 'Assumo o controle, corto o que não é essencial e foco no que dá para entregar hoje.', perfil: 'D' },
      { texto: 'Reúno as pessoas para alinhar expectativas, manter o ânimo e buscar ideias juntos.', perfil: 'I' },
      { texto: 'Mantenho a calma, reorganizo a rotina passo a passo e garanto que ninguém fique perdido.', perfil: 'S' },
      { texto: 'Analiso o impacto lógico da mudança nas regras e reviso os detalhes antes de agir.', perfil: 'C' }
    ]
  },
  {
    id: 2,
    situacao: 'Ao comprar ou testar um aplicativo novo no celular, o que chama sua atenção primeiro?',
    opcoes: [
      { texto: 'Se ele resolve meu problema rápido, sem enrolação ou cliques desnecessários.', perfil: 'D' },
      { texto: 'Se o visual é agradável, moderno, intuitivo e gostoso de navegar.', perfil: 'I' },
      { texto: 'Se ele é estável, não trava e tem um passo a passo claro e previsível.', perfil: 'S' },
      { texto: 'Se existe algum erro escondido, falha de cálculo ou brecha de privacidade.', perfil: 'C' }
    ]
  },
  {
    id: 3,
    situacao: 'Em um trabalho em grupo, qual papel você acaba assumindo naturalmente?',
    opcoes: [
      { texto: 'Quem cobra prazos, toma decisões difíceis e destrava o que está parado.', perfil: 'D' },
      { texto: 'Quem apresenta as ideias, conecta o grupo e facilita a comunicação.', perfil: 'I' },
      { texto: 'Quem garante o ritmo constante, ajuda quem está com dúvida e mantém a harmonia.', perfil: 'S' },
      { texto: 'Quem estrutura a planilha, revisa os dados e garante que nada passe errado.', perfil: 'C' }
    ]
  },
  {
    id: 4,
    situacao: 'Qual tipo de desafio mental te deixa mais absorvido(a) a ponto de perder a noção do tempo?',
    opcoes: [
      { texto: 'Superar uma meta ousada ou vencer um problema complexo em tempo recorde.', perfil: 'D' },
      { texto: 'Criar algo visual ou persuadir pessoas com uma boa história e apresentação.', perfil: 'I' },
      { texto: 'Organizar um processo bagunçado até que ele funcione de forma fluida e segura.', perfil: 'S' },
      { texto: 'Investigar pistas em números, tabelas ou regras até descobrir a causa raiz.', perfil: 'C' }
    ]
  },
  {
    id: 5,
    situacao: 'Quando alguém te pede ajuda para resolver um problema no trabalho ou nos estudos, você:',
    opcoes: [
      { texto: 'Vou direto ao ponto e dou a solução mais rápida para a pessoa seguir em frente.', perfil: 'D' },
      { texto: 'Converso, faço perguntas abertas e ajudo a pessoa a enxergar novas possibilidades.', perfil: 'I' },
      { texto: 'Ouço com paciência, acompanho passo a passo e me certifico de que tudo funcionou.', perfil: 'S' },
      { texto: 'Peço o histórico completo do erro para diagnosticar exatamente o que falhou.', perfil: 'C' }
    ]
  },
  {
    id: 6,
    situacao: 'Como você prefere organizar a sua semana de aprendizado ou trabalho?',
    opcoes: [
      { texto: 'Defino 2 ou 3 objetivos grandes de impacto e ajusto o caminho conforme avanço.', perfil: 'D' },
      { texto: 'Gosto de variedade, troca com outras pessoas e blocos criativos flexíveis.', perfil: 'I' },
      { texto: 'Prefiro uma rotina previsível, com horários definidos e evolução constante dia após dia.', perfil: 'S' },
      { texto: 'Monto um checklist detalhado com critérios claros de qualidade para cada etapa.', perfil: 'C' }
    ]
  },
  {
    id: 7,
    situacao: 'O que mais te incomoda no ambiente profissional?',
    opcoes: [
      { texto: 'Lentidão excessiva, reuniões sem decisão e falta de autonomia.', perfil: 'D' },
      { texto: 'Isolamento total, tarefas repetitivas sem contato humano ou falta de espaço criativo.', perfil: 'I' },
      { texto: 'Ambiente caótico, conflitos constantes e mudanças bruscas sem planejamento.', perfil: 'S' },
      { texto: 'Falta de padrão, decisões baseadas em "achismo" e entregas feitas de qualquer jeito.', perfil: 'C' }
    ]
  },
  {
    id: 8,
    situacao: 'Se você fosse responsável por lançar um novo produto digital, qual seria sua maior prioridade?',
    opcoes: [
      { texto: 'Colocar no ar rápido para validar se gera resultado e receita para o negócio.', perfil: 'D' },
      { texto: 'Garantir que os clientes amem a experiência e recomendem para outras pessoas.', perfil: 'I' },
      { texto: 'Assegurar que o suporte e a operação estejam prontos para atender sem quedas.', perfil: 'S' },
      { texto: 'Auditar cada fluxo, dado e regra de segurança antes de liberar o acesso.', perfil: 'C' }
    ]
  },
  {
    id: 9,
    situacao: 'Ao aprender uma ferramenta nova no computador, qual é o seu método favorito?',
    opcoes: [
      { texto: 'Saio clicando e tentando construir algo real logo nos primeiros minutos.', perfil: 'D' },
      { texto: 'Assisto a exemplos práticos visuais e compartilho o que descobri com colegas.', perfil: 'I' },
      { texto: 'Sigo um tutorial estruturado do início ao fim para dominar cada recurso com segurança.', perfil: 'S' },
      { texto: 'Leio a documentação, entendo a lógica por trás e testo os limites da ferramenta.', perfil: 'C' }
    ]
  },
  {
    id: 10,
    situacao: 'Qual elogio profissional te deixa mais orgulhoso(a)?',
    opcoes: [
      { texto: '"Você faz acontecer e entrega resultado mesmo nos cenários mais difíceis."', perfil: 'D' },
      { texto: '"Você tem uma visão incrível de pessoas, comunicação e experiência."', perfil: 'I' },
      { texto: '"Você é a pessoa mais confiável da equipe; com você nada sai do trilho."', perfil: 'S' },
      { texto: '"Seu nível de precisão, análise e qualidade técnica é impecável."', perfil: 'C' }
    ]
  },
  {
    id: 11,
    situacao: 'Diante de uma planilha cheia de informações bagunçadas, você:',
    opcoes: [
      { texto: 'Busco logo o resumo final para tomar uma decisão rápida.', perfil: 'D' },
      { texto: 'Penso em como transformar aqueles números em um visual claro para apresentar.', perfil: 'I' },
      { texto: 'Organizo linha por linha com método até deixar tudo limpo e padronizado.', perfil: 'S' },
      { texto: 'Cruzo fórmulas e filtros para encontrar inconsistências e padrões ocultos.', perfil: 'C' }
    ]
  },
  {
    id: 12,
    situacao: 'Qual frase melhor resume o seu estilo ideal de carreira em tecnologia?',
    opcoes: [
      { texto: 'Quero liderar produtos, resolver problemas estratégicos e gerar impacto visível.', perfil: 'D' },
      { texto: 'Quero desenhar experiências intuitivas, conectar times e criar interfaces marcantes.', perfil: 'I' },
      { texto: 'Quero construir uma base sólida, dar suporte confiável e evoluir com consistência.', perfil: 'S' },
      { texto: 'Quero dominar dados, lógica, testes ou segurança com profundidade e rigor.', perfil: 'C' }
    ]
  }
];

const CARREIRAS_TECH = [
  {
    id: 'dados_bi',
    grupo: 'dados_regras',
    grupoLabel: 'Dados, Regras & Qualidade',
    nivelCodigo: 'Lógica & Consultas (SQL)',
    tempoProjeto: '3 a 4 semanas',
    faixaSalarial: 'R$ 3.000 – R$ 5.200 / mês',
    titulo: 'Análise de Dados & BI (Data Analytics)',
    resumo:
      'Transforma números bagunçados de empresas em gráficos, painéis e respostas claras para ajudar líderes a tomar decisões baseadas em evidências.',
    evolucao: 'Analista de Dados Jr → Analista Pleno → Analytics Engineer',
    discTipico: { D: 15, I: 20, S: 25, C: 40 },
    oQueFaz:
      'Você organiza planilhas e bancos de dados usando SQL, limpa informações duplicadas e constrói dashboards interativos no Power BI ou Looker Studio.',
    vaiCurtirSe: [
      'Gosta de planilhas (Excel/Google Sheets), números e investigar padrões escondidos',
      'Prefere usar lógica e ferramentas visuais antes de precisar programar sistemas complexos',
      'Curte responder perguntas de negócio com evidências concretas'
    ],
    fiqueAtentoSe: [
      'Não tem paciência para conferir números, limpar tabelas e validar se um dado está correto'
    ],
    vagasLinkedIn: [
      'Analista de Dados Júnior',
      'Analista de BI Júnior',
      'Estagiário de Analytics / Dados'
    ],
    ferramentasGratuitas: ['Google Sheets', 'Power BI Desktop', 'SQLite Online', 'Kaggle Datasets'],
    plano30Dias: [
      { semana: 'Semana 1', foco: 'Fundamentos de análise de dados e Excel/Google Sheets intermediário (PROCV/XLOOKUP, Tabelas Dinâmicas).' },
      { semana: 'Semana 2', foco: 'Primeiros passos com SQL (SELECT, WHERE, GROUP BY, JOIN) praticando em bases públicas.' },
      { semana: 'Semana 3', foco: 'Modelagem básica e criação de painéis visuais gratuitos no Power BI Desktop ou Looker Studio.' },
      { semana: 'Semana 4', foco: 'Publicar seu 1º dashboard analisando dados reais com storytelling no LinkedIn e GitHub.' }
    ],
    plano90Dias: [
      { mes: 'Mês 1 · Base & 1º Painel', detalhe: 'Domínio de planilhas, SQL essencial e publicação do primeiro dashboard de negócio.' },
      { mes: 'Mês 2 · SQL Avançado & ETL', detalhe: 'Subqueries, CTEs, tratamento de dados sujos no Power Query e métricas de retenção/vendas.' },
      { mes: 'Mês 3 · Python & Portfólio', detalhe: 'Introdução a Python (Pandas) para automação de análises + 2 estudos de caso completos.' }
    ],
    projetoPortfolio:
      'Painel de Vendas e Rentabilidade de E-commerce: baixe uma base pública no Kaggle, limpe os registros inconsistentes e crie 4 gráficos respondendo o que vende mais, onde há prejuízo e qual o perfil do cliente recorrente.',
    roadmapUrl: 'https://roadmap.sh/data-analyst',
    afinidadeTags: {
      lidar: ['numeros'],
      codigo: ['logica_simples'],
      satisfacao: ['resposta_dados']
    },
    vantagemPorOrigem: {
      primeiro_emprego: 'Sua facilidade para aprender ferramentas visuais modernas permite montar dashboards impressionantes em poucas semanas.',
      financas_direito_adm: 'Você já pensa em indicadores, DRE, margem e conformidade — exatamente o que diretores pedem aos analistas de BI.',
      vendas_mkt_comunicacao: 'Sua experiência com funil de vendas, CAC e conversão transforma seus gráficos em narrativas que vendem ideias.',
      atendimento_rh_educacao: 'Você pode começar analisando métricas de turnover, NPS e tempo de atendimento — áreas com alta demanda interna.',
      operacoes_saude_engenharias: 'Sua vivência com eficiência operacional, estoque e indicadores de qualidade encaixa direto em Data Analytics.',
      design_arquitetura_artes: 'Seu senso estético e hierarquia visual fazem seus dashboards se destacarem imediatamente da média técnica.'
    }
  },
  {
    id: 'qa_tester',
    grupo: 'dados_regras',
    grupoLabel: 'Dados, Regras & Qualidade',
    nivelCodigo: 'Baixo no início · Evolui para código',
    tempoProjeto: '2 a 3 semanas',
    faixaSalarial: 'R$ 2.800 – R$ 4.800 / mês',
    titulo: 'Qualidade de Software (QA / Tester)',
    resumo:
      'Atua como o "olhar crítico" que testa sites, APIs e aplicativos antes do cliente final, encontrando erros, falhas de fluxo e oportunidades de melhoria.',
    evolucao: 'QA Júnior → QA Automação → QA Lead / SDET',
    discTipico: { D: 15, I: 15, S: 30, C: 40 },
    oQueFaz:
      'Você lê os requisitos do sistema, cria cenários de teste (manuais e automatizados), simula ações inesperadas do usuário e documenta bugs para os desenvolvedores corrigirem.',
    vaiCurtirSe: [
      'Tem olhar atento para detalhes e percebe erros onde outras pessoas passam direto',
      'Gosta de pensar "e se o usuário clicar aqui duas vezes ou digitar errado?"',
      'Quer entrar rápido em times ágeis aprendendo lógica aos poucos'
    ],
    fiqueAtentoSe: [
      'Se frustra com tarefas metódicas de verificação e documentação de passo a passo'
    ],
    vagasLinkedIn: [
      'Analista de QA Júnior',
      'Tester de Software Júnior',
      'Analista de Qualidade de Software'
    ],
    ferramentasGratuitas: ['Trello / Jira Free', 'Postman', 'Chrome DevTools', 'Cypress (Automação)'],
    plano30Dias: [
      { semana: 'Semana 1', foco: 'Fundamentos de QA: tipos de teste (funcional, regressão, usabilidade) e ciclo de vida do bug.' },
      { semana: 'Semana 2', foco: 'Escrita de casos de teste em BDD (Dado / Quando / Então) e reporte profissional de bugs.' },
      { semana: 'Semana 3', foco: 'Testes de API na prática usando Postman e inspeção de rede no navegador (DevTools).' },
      { semana: 'Semana 4', foco: 'Executar um ciclo completo de testes em um site real e publicar o relatório no GitHub/LinkedIn.' }
    ],
    plano90Dias: [
      { mes: 'Mês 1 · QA Manual & APIs', detalhe: 'Planejamento de testes, BDD, reporte de evidências e testes básicos de requisições REST.' },
      { mes: 'Mês 2 · Lógica & Automação Web', detalhe: 'JavaScript básico e criação dos primeiros scripts automatizados com Cypress ou Playwright.' },
      { mes: 'Mês 3 · CI/CD & Portfólio', detalhe: 'Integração de testes no GitHub Actions e portfólio com suíte automatizada de e-commerce.' }
    ],
    projetoPortfolio:
      'Auditoria de Qualidade de um E-commerce Demo (SauceDemo): escreva 15 cenários de teste em BDD, documente 5 bugs com prints/vídeos e automatize o fluxo de login e carrinho no Cypress.',
    roadmapUrl: 'https://roadmap.sh/qa',
    afinidadeTags: {
      lidar: ['logica_regras'],
      codigo: ['pouco_codigo', 'logica_simples'],
      satisfacao: ['descobrir_erro']
    },
    vantagemPorOrigem: {
      primeiro_emprego: 'Como usuário nativo de apps e sites, você tem intuição rápida para testar fluxos mobile e web como cliente real.',
      financas_direito_adm: 'Seu hábito de auditar documentos, conferir cálculos e validar regras evita falhas críticas em sistemas financeiros.',
      vendas_mkt_comunicacao: 'Você enxerga a jornada completa do cliente e identifica falhas que fariam um comprador desistir no checkout.',
      atendimento_rh_educacao: 'Quem já ouviu reclamações de clientes sabe exatamente onde os sistemas costumam confundir ou falhar na prática.',
      operacoes_saude_engenharias: 'Sua disciplina com checklists, protocolos e controle de qualidade se traduz diretamente para engenharia de QA.',
      design_arquitetura_artes: 'Você identifica desalinhamentos visuais, quebras de responsividade e falhas de contraste com facilidade.'
    }
  },
  {
    id: 'frontend',
    grupo: 'codigo_infra',
    grupoLabel: 'Código & Infraestrutura',
    nivelCodigo: 'Código Visual (HTML, CSS, JS)',
    tempoProjeto: '3 a 4 semanas',
    faixaSalarial: 'R$ 3.200 – R$ 5.500 / mês',
    titulo: 'Desenvolvimento Frontend (Interfaces Web)',
    resumo:
      'Constrói tudo o que o usuário vê, toca e interage na tela de um site ou aplicativo: botões, formulários, animações e layout responsivo.',
    evolucao: 'Dev Frontend Jr → Frontend Pleno → Engenheiro UI / Arquiteto Frontend',
    discTipico: { D: 20, I: 30, S: 25, C: 25 },
    oQueFaz:
      'Você transforma layouts desenhados por designers em código vivo usando HTML, CSS, JavaScript e frameworks modernos como React, conectando telas a dados reais.',
    vaiCurtirSe: [
      'Gosta de programar vendo o resultado visual acontecer imediatamente na tela',
      'Se preocupa com responsividade (celular e desktop), animações e boa experiência de uso',
      'Tem vontade de escrever código todos os dias com criatividade'
    ],
    fiqueAtentoSe: [
      'Não gosta de lidar com ajustes finos de layout, compatibilidade entre telas ou lógica de programação'
    ],
    vagasLinkedIn: [
      'Desenvolvedor Frontend Júnior',
      'Desenvolvedor Web Júnior',
      'Desenvolvedor React Júnior'
    ],
    ferramentasGratuitas: ['VS Code', 'Git & GitHub', 'Vercel (Deploy Grátis)', 'Figma'],
    plano30Dias: [
      { semana: 'Semana 1', foco: 'HTML5 semântico e CSS3 moderno (Flexbox, Grid e design responsivo mobile-first).' },
      { semana: 'Semana 2', foco: 'JavaScript essencial: manipulação do DOM, eventos, arrays e consumo de APIs com fetch.' },
      { semana: 'Semana 3', foco: 'Git/GitHub na prática e estruturação de componentes reutilizáveis.' },
      { semana: 'Semana 4', foco: 'Construir e publicar no ar (Vercel) sua primeira aplicação web interativa.' }
    ],
    plano90Dias: [
      { mes: 'Mês 1 · Tríade Web', detalhe: 'Domínio sólido de HTML, CSS responsivo, JavaScript moderno e deploy contínuo.' },
      { mes: 'Mês 2 · React & Tailwind', detalhe: 'Componentização, estados (useState/useEffect), consumo de APIs REST e estilização ágil.' },
      { mes: 'Mês 3 · TypeScript & Portfólio', detalhe: 'Tipagem básica com TypeScript, acessibilidade web e 3 projetos reais publicados.' }
    ],
    projetoPortfolio:
      'Catálogo Interativo ou Dashboard Financeiro Pessoal: desenvolva uma interface responsiva com filtros em tempo real, busca, modo claro/escuro e salvamento no navegador (LocalStorage).',
    roadmapUrl: 'https://roadmap.sh/frontend',
    afinidadeTags: {
      lidar: ['telas_visual'],
      codigo: ['codigo_todo_dia'],
      satisfacao: ['algo_bonito']
    },
    vantagemPorOrigem: {
      primeiro_emprego: 'Curva de aprendizado muito motivadora: em poucos dias você já publica links reais no ar para mostrar em entrevistas.',
      financas_direito_adm: 'Sua organização lógica ajuda a estruturar componentes limpos e formulários de regras sem bugs de validação.',
      vendas_mkt_comunicacao: 'Você sabe criar landing pages focadas em velocidade, clareza e conversão — habilidade muito valorizada.',
      atendimento_rh_educacao: 'Sua empatia facilita criar interfaces acessíveis, claras e fáceis de usar por qualquer perfil de público.',
      operacoes_saude_engenharias: 'Seu raciocínio lógico estruturado acelera o domínio de JavaScript, gerenciamento de estado e arquitetura.',
      design_arquitetura_artes: 'Superpoder duplo: desenvolvedores frontend com olhar de designer são raros e disputados pelo mercado.'
    }
  },
  {
    id: 'ux_ui',
    grupo: 'sem_codigo',
    grupoLabel: 'Sem Código · Negócios & Experiência',
    nivelCodigo: 'Sem código obrigatório',
    tempoProjeto: '3 a 4 semanas',
    faixaSalarial: 'R$ 3.200 – R$ 5.500 / mês',
    titulo: 'UX / UI Design (Experiência e Interface)',
    resumo:
      'Pesquisa a jornada do usuário e desenha a aparência e o fluxo de aplicativos antes dos programadores escreverem código, tornando produtos fáceis e agradáveis.',
    evolucao: 'UX/UI Designer Jr → Product Designer → Design Lead',
    discTipico: { D: 15, I: 40, S: 25, C: 20 },
    oQueFaz:
      'Você entrevista usuários, desenha fluxos de navegação (wireframes), cria protótipos clicáveis no Figma e define padrões visuais para o time de desenvolvimento.',
    vaiCurtirSe: [
      'Tem empatia pelo usuário e percebe quando um site ou app é confuso de usar',
      'Gosta de estética, organização visual, pesquisa comportamental e prototipação',
      'Prefere resolver problemas de produto sem precisar programar código'
    ],
    fiqueAtentoSe: [
      'Acha que design é apenas "deixar bonito" sem pesquisar o problema real do usuário ou aceitar feedback'
    ],
    vagasLinkedIn: [
      'UX/UI Designer Júnior',
      'Product Designer Júnior',
      'UI Designer Júnior'
    ],
    ferramentasGratuitas: ['Figma (Plano Gratuito)', 'Miro / FigJam', 'Google Forms', 'Notion'],
    plano30Dias: [
      { semana: 'Semana 1', foco: 'Fundamentos de UX (jornada do usuário, heurísticas de Nielsen) e pesquisa básica.' },
      { semana: 'Semana 2', foco: 'Domínio prático do Figma: frames, Auto Layout, componentes e estilos de cor/tipografia.' },
      { semana: 'Semana 3', foco: 'Criação de wireframes e protótipo clicável de alta fidelidade para mobile.' },
      { semana: 'Semana 4', foco: 'Teste de usabilidade com 3 pessoas reais e publicação do estudo de caso no Behance/Medium.' }
    ],
    plano90Dias: [
      { mes: 'Mês 1 · UX & Figma Core', detalhe: 'Pesquisa com usuários, arquitetura de informação e prototipação interativa no Figma.' },
      { mes: 'Mês 2 · Design System & UI', detalhe: 'Tokens visuais, acessibilidade (contraste WCAG), componentes variantes e handoff para devs.' },
      { mes: 'Mês 3 · Portfólio de Produto', detalhe: '2 estudos de caso completos mostrando o problema, pesquisa, testes e solução final.' }
    ],
    projetoPortfolio:
      'Redesign de Fluxo Crítico de um App Real: escolha um aplicativo com avaliação ruim na loja, entreviste 3 usuários, redesenhe o fluxo principal no Figma e documente o antes e depois.',
    roadmapUrl: 'https://roadmap.sh/ux-design',
    afinidadeTags: {
      lidar: ['telas_visual'],
      codigo: ['pouco_codigo'],
      satisfacao: ['algo_bonito']
    },
    vantagemPorOrigem: {
      primeiro_emprego: 'Sua vivência diária com interfaces digitais modernas facilita entender padrões atuais de navegação mobile.',
      financas_direito_adm: 'Ótimo diferencial para desenhar sistemas complexos (fintechs, ERPs) onde clareza de informação evita erros caros.',
      vendas_mkt_comunicacao: 'Você já entende comportamento humano, persuasão ética e como guiar o usuário até uma ação.',
      atendimento_rh_educacao: 'Sua escuta ativa e empatia tornam suas entrevistas de UX Research muito mais profundas e reveladoras.',
      operacoes_saude_engenharias: 'Sua visão de ergonomia, fluxo e redução de atrito operacional se aplica perfeitamente à arquitetura de UX.',
      design_arquitetura_artes: 'Transição mais natural possível: você já domina composição, grid, cor e tipografia — só precisa adicionar pesquisa UX.'
    }
  },
  {
    id: 'produto_agilidade',
    grupo: 'sem_codigo',
    grupoLabel: 'Sem Código · Negócios & Experiência',
    nivelCodigo: 'Sem código · Ponte Negócio-TI',
    tempoProjeto: '2 a 3 semanas',
    faixaSalarial: 'R$ 3.500 – R$ 6.000 / mês',
    titulo: 'Produto & Agilidade (PO / Analista de Negócios)',
    resumo:
      'Conecta as necessidades dos clientes e da empresa com o time técnico, decidindo o que deve ser construído primeiro, por quê e removendo impedimentos.',
    evolucao: 'Analista de Produto Jr → Product Owner (PO) → Product Manager (PM)',
    discTipico: { D: 35, I: 35, S: 15, C: 15 },
    oQueFaz:
      'Você conversa com clientes e áreas internas, escreve histórias de usuário, prioriza o backlog de tarefas, acompanha métricas e facilita ritos ágeis com devs e designers.',
    vaiCurtirSe: [
      'Gosta de lidar com pessoas, negócios, negociação e visão estratégica',
      'Sente satisfação em organizar prioridades e destravar o trabalho da equipe',
      'Quer atuar no coração da tecnologia sem precisar programar'
    ],
    fiqueAtentoSe: [
      'Prefere trabalhar isolado(a) executando tarefas técnicas sem precisar falar com várias áreas'
    ],
    vagasLinkedIn: [
      'Analista de Produto Júnior',
      'Product Owner Júnior (PO)',
      'Analista de Negócios TI Júnior'
    ],
    ferramentasGratuitas: ['Notion', 'Trello / Jira Free', 'Miro', 'Google Analytics / Looker'],
    plano30Dias: [
      { semana: 'Semana 1', foco: 'Fundamentos de Gestão de Produto: descoberta contínua, MVP e métricas de valor.' },
      { semana: 'Semana 2', foco: 'Metodologias Ágeis na prática (Scrum e Kanban) e escrita de Histórias de Usuário.' },
      { semana: 'Semana 3', foco: 'Técnicas de priorização de backlog (RICE, MoSCoW) e mapeamento de jornada.' },
      { semana: 'Semana 4', foco: 'Criar um PRD (Documento de Produto) completo de uma funcionalidade e publicar no Notion.' }
    ],
    plano90Dias: [
      { mes: 'Mês 1 · Discovery & Backlog', detalhe: 'Entrevistas de problema, escrita de histórias de usuário e critérios de aceite.' },
      { mes: 'Mês 2 · Métricas & Agilidade', detalhe: 'Funis AARRR, OKRs, condução de cerimônias ágeis e gestão de stakeholders.' },
      { mes: 'Mês 3 · Case de Produto', detalhe: 'Estudo de caso completo simulando o lançamento de um MVP com métricas e roadmap.' }
    ],
    projetoPortfolio:
      'Mini-PRD & Backlog de um Produto Digital: escolha um problema real de um nicho que você conhece, defina a persona, priorize 8 histórias de usuário no Trello/Notion e desenhe o fluxo do MVP.',
    roadmapUrl: 'https://roadmap.sh/product-manager',
    afinidadeTags: {
      lidar: ['pessoas_negocios'],
      codigo: ['pouco_codigo'],
      satisfacao: ['destravar_time']
    },
    vantagemPorOrigem: {
      primeiro_emprego: 'Busque vagas de APM (Associate Product Manager) ou Analista de Negócios Jr destacando projetos acadêmicos ou voluntários.',
      financas_direito_adm: 'Você já entende viabilidade financeira, ROI, regras de negócio e negociação com stakeholders.',
      vendas_mkt_comunicacao: 'Sua proximidade com o cliente final e foco em crescimento de receita são a base de um grande Product Manager.',
      atendimento_rh_educacao: 'Sua habilidade de facilitação, resolução de conflitos e escuta de usuários faz times ágeis voarem.',
      operacoes_saude_engenharias: 'Você domina gestão de processos, eliminação de gargalos e entrega previsível sob restrições.',
      design_arquitetura_artes: 'Sua visão centrada no usuário e capacidade de prototipar ideias aceleram muito a fase de Product Discovery.'
    }
  },
  {
    id: 'backend',
    grupo: 'codigo_infra',
    grupoLabel: 'Código & Infraestrutura',
    nivelCodigo: 'Código Intenso & Dados',
    tempoProjeto: '4 a 6 semanas',
    faixaSalarial: 'R$ 3.500 – R$ 6.000 / mês',
    titulo: 'Desenvolvimento Backend (Lógica & APIs)',
    resumo:
      'Programa o "motor invisível" dos sistemas: regras de negócio, salvamento seguro em banco de dados, autenticação e integrações entre plataformas.',
    evolucao: 'Dev Backend Jr → Backend Pleno → Especialista / Arquiteto de Software',
    discTipico: { D: 20, I: 10, S: 25, C: 45 },
    oQueFaz:
      'Você cria APIs, modela bancos de dados relacionais, implementa regras de segurança e garante que o sistema processe milhares de requisições sem falhar.',
    vaiCurtirSe: [
      'Gosta de lógica pura, algoritmos, estruturação de dados e resolver quebra-cabeças',
      'Prefere focar na arquitetura interna e regras do sistema do que em estética visual',
      'Quer programar código todos os dias com profundidade técnica'
    ],
    fiqueAtentoSe: [
      'Sente necessidade de ver resultados visuais bonitos na tela o tempo todo para se manter motivado(a)'
    ],
    vagasLinkedIn: [
      'Desenvolvedor Backend Júnior',
      'Desenvolvedor Node.js / Python / Java Júnior',
      'Analista Desenvolvedor Júnior'
    ],
    ferramentasGratuitas: ['VS Code', 'Node.js ou Python', 'PostgreSQL / SQLite', 'Postman & GitHub'],
    plano30Dias: [
      { semana: 'Semana 1', foco: 'Lógica de programação (variáveis, condicionais, laços, funções) em Node.js ou Python.' },
      { semana: 'Semana 2', foco: 'Fundamentos da Web (HTTP, JSON, métodos GET/POST/PUT/DELETE) e criação da 1ª API.' },
      { semana: 'Semana 3', foco: 'Banco de dados relacional (SQL, tabelas, chaves) conectado à sua API.' },
      { semana: 'Semana 4', foco: 'Autenticação básica, tratamento de erros e publicação do código documentado no GitHub.' }
    ],
    plano90Dias: [
      { mes: 'Mês 1 · Lógica & API REST', detalhe: 'Linguagem principal (Node/Python/Java), rotas REST, JSON e Git.' },
      { mes: 'Mês 2 · Banco de Dados & Auth', detalhe: 'Modelagem SQL, ORMs, autenticação JWT e validação de regras de negócio.' },
      { mes: 'Mês 3 · Testes & Deploy', detalhe: 'Testes unitários, Docker básico e deploy de uma API completa em nuvem gratuita.' }
    ],
    projetoPortfolio:
      'API REST de Gestão de Tarefas ou Agendamentos: crie um backend com cadastro de usuários, login seguro, banco de dados SQL, regras de validação e documentação clara no README.',
    roadmapUrl: 'https://roadmap.sh/backend',
    afinidadeTags: {
      lidar: ['logica_regras'],
      codigo: ['codigo_todo_dia'],
      satisfacao: ['descobrir_erro', 'resposta_dados']
    },
    vantagemPorOrigem: {
      primeiro_emprego: 'Foque em dominar uma única linguagem e banco de dados profundamente antes de tentar aprender vários frameworks.',
      financas_direito_adm: 'Sistemas bancários, fiscais e ERPs dependem de regras de negócio exatas — terreno onde sua lógica brilha.',
      vendas_mkt_comunicacao: 'Integrações entre CRMs, meios de pagamento e automações são construídas exatamente por devs backend.',
      atendimento_rh_educacao: 'Sua capacidade de estruturar fluxos claros ajuda a escrever código legível e bem documentado em equipe.',
      operacoes_saude_engenharias: 'Seu raciocínio matemático, sistêmico e orientado a processos facilita muito o aprendizado de arquitetura.',
      design_arquitetura_artes: 'Se você gosta da estrutura por trás das coisas (como planta baixa e engenharia), vai curtir modelagem de dados.'
    }
  },
  {
    id: 'suporte_cloud',
    grupo: 'codigo_infra',
    grupoLabel: 'Código & Infraestrutura',
    nivelCodigo: 'Comandos, Scripts & Infra',
    tempoProjeto: '2 a 3 semanas',
    faixaSalarial: 'R$ 2.600 – R$ 4.500 / mês',
    titulo: 'Suporte Técnico N2, Redes & Cloud Júnior',
    resumo:
      'Mantém servidores, acessos, redes e sistemas na nuvem funcionando sem parar, diagnosticando incidentes e apoiando usuários e times técnicos.',
    evolucao: 'Suporte N2 Jr → Analista de Cloud / Infra → Engenheiro DevOps / SRE',
    discTipico: { D: 20, I: 15, S: 40, C: 25 },
    oQueFaz:
      'Você investiga chamados técnicos avançados, gerencia permissões e servidores Linux/Cloud (AWS/Azure), monitora disponibilidade e automatiza rotinas com scripts.',
    vaiCurtirSe: [
      'Gosta de resolver problemas práticos de infraestrutura, redes e sistemas operacionais',
      'Sente satisfação em destravar pessoas e manter tudo rodando com estabilidade',
      'Quer uma porta de entrada rápida para crescer rumo a Cloud e DevOps'
    ],
    fiqueAtentoSe: [
      'Não gosta de lidar com chamados urgentes ou seguir procedimentos de diagnóstico técnico'
    ],
    vagasLinkedIn: [
      'Analista de Suporte Técnico N2',
      'Analista de Infraestrutura / Cloud Júnior',
      'Assistente de Operações de TI (NOC)'
    ],
    ferramentasGratuitas: ['Linux (Ubuntu VM)', 'AWS Free Tier', 'Wireshark / Terminal', 'Git & Bash'],
    plano30Dias: [
      { semana: 'Semana 1', foco: 'Fundamentos de Redes (IP, DNS, HTTP, VPN, Firewall) e diagnóstico de conectividade.' },
      { semana: 'Semana 2', foco: 'Comandos essenciais de Linux no terminal, permissões de arquivos e gerenciamento de processos.' },
      { semana: 'Semana 3', foco: 'Primeiros passos em Cloud (AWS ou Azure): máquinas virtuais, armazenamento e IAM.' },
      { semana: 'Semana 4', foco: 'Subir um servidor web simples na nuvem e documentar a arquitetura no LinkedIn.' }
    ],
    plano90Dias: [
      { mes: 'Mês 1 · Redes, Linux & Cloud', detalhe: 'Base sólida de infraestrutura, terminal Linux e criação do primeiro ambiente na AWS.' },
      { mes: 'Mês 2 · Automação & Containers', detalhe: 'Shell Script básico, Docker e monitoramento de logs e disponibilidade.' },
      { mes: 'Mês 3 · Certificação & Lab', detalhe: 'Preparação para AWS Cloud Practitioner e laboratório documentado de alta disponibilidade.' }
    ],
    projetoPortfolio:
      'Laboratório de Hospedagem e Monitoramento na Nuvem: configure uma instância Linux gratuita na AWS, suba uma aplicação web com HTTPS, configure regras de firewall e documente o passo a passo.',
    roadmapUrl: 'https://roadmap.sh/devops',
    afinidadeTags: {
      lidar: ['logica_regras', 'pessoas_negocios'],
      codigo: ['logica_simples'],
      satisfacao: ['destravar_time']
    },
    vantagemPorOrigem: {
      primeiro_emprego: 'Uma das portas mais rápidas de contratação em TI, com plano de evolução claro para Cloud e DevOps.',
      financas_direito_adm: 'Gestão de acessos, controle de ativos de TI e governança de custos em nuvem (FinOps) valorizam seu perfil.',
      vendas_mkt_comunicacao: 'Sua boa comunicação acalma usuários em momentos críticos e melhora drasticamente a avaliação do suporte.',
      atendimento_rh_educacao: 'Você já domina atendimento sob pressão e triagem de problemas — só precisa adicionar a camada técnica.',
      operacoes_saude_engenharias: 'Transição direta: operações de TI (NOC/Cloud) funcionam exatamente como monitoramento industrial e logística.',
      design_arquitetura_artes: 'Sua visão estrutural ajuda a desenhar diagramas claros de rede, fluxo de dados e arquitetura cloud.'
    }
  },
  {
    id: 'seguranca_grc',
    grupo: 'dados_regras',
    grupoLabel: 'Dados, Regras & Qualidade',
    nivelCodigo: 'Análise de Riscos & Políticas',
    tempoProjeto: '2 a 3 semanas',
    faixaSalarial: 'R$ 3.400 – R$ 5.800 / mês',
    titulo: 'Segurança da Informação & Privacidade (GRC Jr)',
    resumo:
      'Protege empresas contra vazamentos de dados, golpes digitais e falhas de conformidade (como a LGPD), criando políticas, auditorias e treinando equipes.',
    evolucao: 'Analista GRC / Privacidade Jr → Especialista em Segurança → Líder de Segurança (CISO)',
    discTipico: { D: 15, I: 15, S: 25, C: 45 },
    oQueFaz:
      'Você mapeia onde os dados pessoais trafegam na empresa, avalia riscos de fornecedores, revisa controles de acesso, aplica normas (ISO 27001 / LGPD) e orienta equipes.',
    vaiCurtirSe: [
      'Gosta de regras, investigação, prevenção de riscos e proteção de informações',
      'Tem perfil analítico, discreto e atento a detalhes de conformidade',
      'Quer atuar em uma das áreas mais valorizadas de TI sem precisar ser hacker ou programador'
    ],
    fiqueAtentoSe: [
      'Acha cansativo ler normas, preencher matrizes de risco e cobrar processos das áreas'
    ],
    vagasLinkedIn: [
      'Analista de Segurança da Informação Júnior (GRC)',
      'Analista de Privacidade e LGPD Júnior',
      'Analista de Riscos e Controles Internos TI'
    ],
    ferramentasGratuitas: ['Frameworks NIST / ISO 27001', 'Planilhas de Matriz de Risco', 'Kali / OWASP Top 10 (Conceitos)', 'Notion'],
    plano30Dias: [
      { semana: 'Semana 1', foco: 'Pilares da Segurança da Informação (Confidencialidade, Integridade, Disponibilidade) e ameaças comuns.' },
      { semana: 'Semana 2', foco: 'LGPD na prática: mapeamento de fluxo de dados (Data Mapping), bases legais e direitos do titular.' },
      { semana: 'Semana 3', foco: 'Gestão de riscos, controle de acessos e boas práticas da norma ISO 27001.' },
      { semana: 'Semana 4', foco: 'Criar uma Política de Segurança e Matriz de Riscos fictícia e publicar no LinkedIn.' }
    ],
    plano90Dias: [
      { mes: 'Mês 1 · GRC & LGPD', detalhe: 'Governança, privacidade de dados, políticas internas e conscientização contra phishing.' },
      { mes: 'Mês 2 · Gestão de Riscos & Auditoria', detalhe: 'Avaliação de terceiros, controles ISO 27001/NIST e resposta a incidentes.' },
      { mes: 'Mês 3 · Visão Técnica & Portfólio', detalhe: 'Fundamentos de redes/cloud aplicados à segurança + portfólio completo de adequação LGPD.' }
    ],
    projetoPortfolio:
      'Plano de Adequação LGPD & Matriz de Riscos para uma Startup Fictícia: mapeie o fluxo de dados de clientes, identifique 6 riscos principais e proponha controles práticos de mitigação.',
    roadmapUrl: 'https://roadmap.sh/cyber-security',
    afinidadeTags: {
      lidar: ['numeros', 'logica_regras'],
      codigo: ['pouco_codigo'],
      satisfacao: ['descobrir_erro']
    },
    vantagemPorOrigem: {
      primeiro_emprego: 'Área em forte expansão regulatória no Brasil, com pouca concorrência de iniciantes bem preparados em GRC.',
      financas_direito_adm: 'Encaixe perfeito: Direito, Auditoria e Compliance são a base direta da governança de segurança e LGPD.',
      vendas_mkt_comunicacao: 'Você sabe criar campanhas internas de conscientização contra golpes digitais que realmente engajam pessoas.',
      atendimento_rh_educacao: 'Treinamento de colaboradores (Security Awareness) e gestão de acessos de entrada/saída são pilares de GRC.',
      operacoes_saude_engenharias: 'Sua vivência com normas regulatórias, sigilo (como prontuários) e gestão de incidentes é altamente valorizada.',
      design_arquitetura_artes: 'Você ajuda a traduzir políticas densas em guias visuais claros (Legal Design / Security Design).'
    }
  }
];

// ============================================================================
// COMPONENTE PRINCIPAL: APP
// ============================================================================

export default function App() {
  // Estado de Tema (Padrão claro elegante, com suporte a escuro)
  const [darkMode, setDarkMode] = useState(false);

  // Aba ativa de navegação principal ('avaliacao' | 'simulador')
  const [abaAtiva, setAbaAtiva] = useState('avaliacao');

  // Dados do Usuário (Compartilhados entre Avaliação DISC e Simulador)
  const [nomeUsuario, setNomeUsuario] = useState('');
  const [origemId, setOrigemId] = useState('primeiro_emprego');

  // Estado do Quiz DISC Interativo
  const [quizAberto, setQuizAberto] = useState(false);
  const [perguntaAtual, setPerguntaAtual] = useState(0);
  const [respostasQuiz, setRespostasQuiz] = useState({});
  const [resultadoDisc, setResultadoDisc] = useState(null); // { scores: {D, I, S, C}, dominante, secundario }

  // Estado da Triagem Rápida de Afinidade (Passo 02)
  const [prefLidar, setPrefLidar] = useState('numeros'); // telas_visual | numeros | logica_regras | pessoas_negocios
  const [prefCodigo, setPrefCodigo] = useState('logica_simples'); // pouco_codigo | logica_simples | codigo_todo_dia
  const [prefSatisfacao, setPrefSatisfacao] = useState('resposta_dados'); // algo_bonito | descobrir_erro | resposta_dados | destravar_time

  // Filtros e Expansão dos Cards de Carreira (Passo 03)
  const [filtroGrupo, setFiltroGrupo] = useState('todas'); // todas | sem_codigo | dados_regras | codigo_infra
  const [cardsExpandidos, setCardsExpandidos] = useState({ dados_bi: true });
  const [planos90Expandidos, setPlanos90Expandidos] = useState({});
  const [copiadoId, setCopiadoId] = useState(null);

  // Aplica classe dark no documento raiz para consistência de scrollbars/elementos
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Origem selecionada atualmente
  const origemAtual = useMemo(() => {
    return ORIGENS_PROFISSIONAIS.find((o) => o.id === origemId) || ORIGENS_PROFISSIONAIS[0];
  }, [origemId]);

  // Navega entre as abas principais e rola suavemente para o topo (ou seção específica)
  const irParaAba = (novaAba, idSecao = null) => {
    setAbaAtiva(novaAba);
    setTimeout(() => {
      if (idSecao) {
        const el = document.getElementById(idSecao);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 60);
  };

  // Manipulação do Quiz DISC
  const iniciarQuiz = () => {
    setPerguntaAtual(0);
    setRespostasQuiz({});
    setQuizAberto(true);
  };

  const responderPergunta = (perfilLetra) => {
    const novasRespostas = { ...respostasQuiz, [perguntaAtual]: perfilLetra };
    setRespostasQuiz(novasRespostas);

    if (perguntaAtual < PERGUNTAS_DISC.length - 1) {
      setPerguntaAtual(perguntaAtual + 1);
    } else {
      // Calcula pontuação final DISC
      const contagem = { D: 0, I: 0, S: 0, C: 0 };
      Object.values(novasRespostas).forEach((letra) => {
        if (contagem[letra] !== undefined) contagem[letra] += 1;
      });

      const total = PERGUNTAS_DISC.length;
      const percentuais = {
        D: Math.round((contagem.D / total) * 100),
        I: Math.round((contagem.I / total) * 100),
        S: Math.round((contagem.S / total) * 100),
        C: Math.round((contagem.C / total) * 100)
      };

      const ordenado = Object.entries(percentuais).sort((a, b) => b[1] - a[1]);
      const dominante = ARQUETIPOS_DISC.find((a) => a.letra === ordenado[0][0]);
      const secundario = ARQUETIPOS_DISC.find((a) => a.letra === ordenado[1][0]);

      setResultadoDisc({
        scores: percentuais,
        dominante,
        secundario
      });
      setQuizAberto(false);

      // Mantém na aba de Avaliação para exibir o resultado com destaque e botão para o Simulador
      setAbaAtiva('avaliacao');
      setTimeout(() => {
        const el = document.getElementById('resultado-disc-banner');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 120);
    }
  };

  // Cálculo dinâmico de compatibilidade (%) para cada uma das 8 carreiras
  const carreirasRanqueadas = useMemo(() => {
    return CARREIRAS_TECH.map((carreira) => {
      // Base inicial de 36%
      let pontos = 36;

      // 1. Peso da Origem Profissional (até +22 pts)
      const bonusOrigem = origemAtual.bonusCarreiras[carreira.id] || 8;
      pontos += bonusOrigem;

      // 2. Peso da Triagem Rápida (Passo 02)
      if (carreira.afinidadeTags.lidar.includes(prefLidar)) {
        pontos += 14;
      }
      if (carreira.afinidadeTags.codigo.includes(prefCodigo)) {
        pontos += 14;
      }
      if (carreira.afinidadeTags.satisfacao.includes(prefSatisfacao)) {
        pontos += 10;
      }

      // 3. Peso do Perfil DISC (se o usuário tiver feito o teste de 3 min)
      if (resultadoDisc) {
        const domLetra = resultadoDisc.dominante.letra;
        const secLetra = resultadoDisc.secundario.letra;
        const afinidadeDom = carreira.discTipico[domLetra] || 20;
        const afinidadeSec = carreira.discTipico[secLetra] || 20;

        // Normaliza bônus comportamental (-6 a +14 pts)
        const bonusDisc = Math.round((afinidadeDom * 0.35 + afinidadeSec * 0.15) - 6);
        pontos += bonusDisc;
      }

      // Garante faixa realista entre 48% e 97%
      const afinidadeFinal = Math.min(97, Math.max(48, pontos));

      // Define motivo principal de destaque
      let motivoDestaque = 'Alinhado às suas preferências atuais';
      if (resultadoDisc && carreira.discTipico[resultadoDisc.dominante.letra] >= 35) {
        motivoDestaque = `Alta sintonia com ${resultadoDisc.dominante.titulo} (${resultadoDisc.dominante.perfilCurto})`;
      } else if (bonusOrigem >= 15) {
        motivoDestaque = 'Aproveita diretamente sua bagagem anterior';
      }

      return {
        ...carreira,
        afinidade: afinidadeFinal,
        motivoDestaque
      };
    })
      .filter((c) => filtroGrupo === 'todas' || c.grupo === filtroGrupo)
      .sort((a, b) => b.afinidade - a.afinidade);
  }, [origemAtual, prefLidar, prefCodigo, prefSatisfacao, resultadoDisc, filtroGrupo]);

  // Alterna gaveta do card
  const toggleCard = (id) => {
    setCardsExpandidos((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Alterna plano de 90 dias
  const togglePlano90 = (id) => {
    setPlanos90Expandidos((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Copia plano completo para área de transferência
  const copiarPlanoCarreira = (carreira) => {
    const saudacao = nomeUsuario.trim() ? `Plano de Transição para ${nomeUsuario.trim()}` : 'Meu Plano de Transição DISC Tech 2.0';
    const texto = [
      `🚀 ${saudacao} — ${carreira.titulo}`,
      `Compatibilidade estimada: ${carreira.afinidade}% | Faixa inicial: ${carreira.faixaSalarial}`,
      `Ponto de partida: ${origemAtual.label}`,
      '',
      `✨ SUA VANTAGEM DE PARTIDA:`,
      carreira.vantagemPorOrigem[origemAtual.id],
      '',
      `📅 ROTEIRO PRÁTICO DE 30 DIAS:`,
      ...carreira.plano30Dias.map((s) => `- ${s.semana}: ${s.foco}`),
      '',
      `🛠️ FERRAMENTAS GRATUITAS: ${carreira.ferramentasGratuitas.join(', ')}`,
      `💼 VAGAS PARA BUSCAR: ${carreira.vagasLinkedIn.join(', ')}`,
      `🎯 1º PROJETO DE PORTFÓLIO: ${carreira.projetoPortfolio}`,
      `🗺️ TRILHA OFICIAL: ${carreira.roadmapUrl}`
    ].join('\n');

    navigator.clipboard.writeText(texto);
    setCopiadoId(carreira.id);
    setTimeout(() => setCopiadoId(null), 2500);
  };

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-200 font-sans antialiased selection:bg-indigo-500 selection:text-white">
        
        {/* ===================================================================
            1. HEADER FIXO COM NAVEGAÇÃO POR ABAS
        =================================================================== */}
        <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-white/90 dark:bg-slate-950/90 border-b border-slate-200/80 dark:border-slate-800/80">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
            {/* Logo */}
            <button
              onClick={() => irParaAba('avaliacao')}
              className="flex items-center gap-2.5 group focus:outline-none cursor-pointer"
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-blue-700 flex items-center justify-center text-white shadow-sm shadow-indigo-600/20 group-hover:scale-105 transition-transform">
                <Compass className="w-5 h-5" />
              </div>
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-lg tracking-tight text-slate-900 dark:text-white">
                  DISC Tech
                </span>
                <span className="text-[11px] font-semibold px-1.5 py-0.5 rounded-md bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300">
                  2.0
                </span>
              </div>
            </button>

            {/* Seletor Central de Abas (Desktop) */}
            <nav
              aria-label="Navegação principal"
              className="hidden md:flex items-center p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800"
            >
              <button
                onClick={() => irParaAba('avaliacao')}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                  abaAtiva === 'avaliacao'
                    ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                <Sparkles className="w-4 h-4" />
                <span>Avaliação DISC</span>
                {resultadoDisc && (
                  <span className="w-2 h-2 rounded-full bg-emerald-500" title="Diagnóstico concluído" />
                )}
              </button>

              <button
                onClick={() => irParaAba('simulador')}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                  abaAtiva === 'simulador'
                    ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                <SlidersHorizontal className="w-4 h-4" />
                <span>Simulador &amp; Carreiras</span>
                <span className="text-[11px] font-bold px-1.5 py-0.5 rounded-md bg-indigo-100/80 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">
                  8
                </span>
              </button>
            </nav>

            {/* Ações Direita: Toggle Tema + CTA */}
            <div className="flex items-center gap-2.5">
              <button
                onClick={() => setDarkMode(!darkMode)}
                aria-label="Alternar tema claro ou escuro"
                className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                title={darkMode ? 'Mudar para tema claro' : 'Mudar para tema escuro'}
              >
                {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
              </button>

              <button
                onClick={iniciarQuiz}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 active:scale-[0.99] text-white text-sm font-semibold shadow-sm shadow-indigo-600/25 transition-all cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span className="hidden sm:inline">Fazer Teste (3 min)</span>
                <span className="sm:hidden">Teste DISC</span>
              </button>
            </div>
          </div>

          {/* Barra de Abas Secundária (Mobile / Tablet) */}
          <div className="md:hidden px-4 pb-2.5">
            <div className="grid grid-cols-2 p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800">
              <button
                onClick={() => irParaAba('avaliacao')}
                className={`flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  abaAtiva === 'avaliacao'
                    ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Avaliação DISC</span>
                {resultadoDisc && <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />}
              </button>

              <button
                onClick={() => irParaAba('simulador')}
                className={`flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  abaAtiva === 'simulador'
                    ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Simulador &amp; Carreiras</span>
              </button>
            </div>
          </div>
        </header>

        {/* ===================================================================
            ABA 1: AVALIAÇÃO DISC (APRESENTAÇÃO, TESTE & ARQUÉTIPOS)
        =================================================================== */}
        {abaAtiva === 'avaliacao' && (
          <main className="animate-fadeIn">
            {/* HERO SECTION */}
            <section id="topo" className="relative overflow-hidden pt-10 pb-14 sm:pt-16 sm:pb-20">
              <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
                <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[820px] h-[420px] rounded-full bg-gradient-to-tr from-indigo-500/10 via-blue-500/10 to-emerald-500/10 blur-3xl" />
              </div>

              <div className="max-w-6xl mx-auto px-4 sm:px-6">
                <div className="max-w-3xl mx-auto text-center">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/70 border border-indigo-200/80 dark:border-indigo-800/70 text-indigo-700 dark:text-indigo-300 text-xs sm:text-sm font-medium mb-6">
                    <Sparkles className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                    <span>DISC Tech 2.0 · Inteligência Comportamental &amp; Transição para TI</span>
                  </div>

                  <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.15] mb-5">
                    Encontre a porta de entrada certa para você na tecnologia —{' '}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-600 dark:from-indigo-400 dark:to-blue-400">
                      sem precisar começar do zero.
                    </span>
                  </h1>

                  <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-9 max-w-2xl mx-auto">
                    Você não precisa virar programador(a) para construir uma carreira em TI. Em 3 minutos, cruzamos seu perfil DISC com a sua experiência atual para revelar suas áreas de maior vantagem competitiva, com plano semanal de 30 dias e 1º projeto de portfólio.
                  </p>
                </div>

                {/* Formulário Rápido de Início */}
                <div className="max-w-3xl mx-auto bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-none p-6 sm:p-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
                    <div>
                      <label
                        htmlFor="nome-usuario"
                        className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2"
                      >
                        Como prefere ser chamado(a)?
                      </label>
                      <input
                        id="nome-usuario"
                        type="text"
                        value={nomeUsuario}
                        onChange={(e) => setNomeUsuario(e.target.value)}
                        placeholder="Ex: Lucas, Camila, Rafael..."
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-sm"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="origem-hero"
                        className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2"
                      >
                        Qual é o seu ponto de partida hoje?
                      </label>
                      <select
                        id="origem-hero"
                        value={origemId}
                        onChange={(e) => setOrigemId(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-sm"
                      >
                        {ORIGENS_PROFISSIONAIS.map((origem) => (
                          <option key={origem.id} value={origem.id}>
                            {origem.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Botões de Ação */}
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <button
                      onClick={iniciarQuiz}
                      className="flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm sm:text-base shadow-md shadow-indigo-600/20 transition-all cursor-pointer"
                    >
                      <Sparkles className="w-5 h-5" />
                      <span>{resultadoDisc ? 'Refazer Avaliação DISC (3 min)' : 'Fazer Avaliação DISC (3 min)'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => irParaAba('simulador')}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/80 text-slate-700 dark:text-slate-200 font-semibold text-sm transition-colors cursor-pointer"
                    >
                      <SlidersHorizontal className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                      <span>Ir para Simulador &amp; Carreiras</span>
                    </button>
                  </div>

                  <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                      12 situações cotidianas sem siglas técnicas
                    </span>
                    <span className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                      8 portas de entrada (com e sem código)
                    </span>
                    <span className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                      Roteiro semanal + 1º projeto prático
                    </span>
                  </div>
                </div>
              </div>
            </section>

            {/* BANNER DE RESULTADO DISC NA ABA AVALIAÇÃO */}
            {resultadoDisc && (
              <section id="resultado-disc-banner" className="max-w-6xl mx-auto px-4 sm:px-6 mb-14">
                <div className="rounded-2xl bg-gradient-to-r from-indigo-600 via-blue-700 to-slate-900 p-6 sm:p-8 text-white shadow-xl">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                    <div className="space-y-3 max-w-2xl">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-xs font-semibold uppercase tracking-wider">
                        <Award className="w-4 h-4 text-amber-300" />
                        <span>
                          Diagnóstico Concluído {nomeUsuario.trim() ? `· ${nomeUsuario.trim()}` : ''}
                        </span>
                      </div>
                      <h2 className="text-2xl sm:text-3xl font-bold">
                        Perfil Dominante: {resultadoDisc.dominante.letra} · {resultadoDisc.dominante.titulo}{' '}
                        <span className="text-base sm:text-lg font-medium text-indigo-200">
                          ({resultadoDisc.dominante.perfilCurto})
                        </span>
                      </h2>
                      <p className="text-indigo-100 text-sm sm:text-base leading-relaxed">
                        Com apoio secundário de{' '}
                        <strong>
                          {resultadoDisc.secundario.letra} · {resultadoDisc.secundario.titulo} ({resultadoDisc.secundario.perfilCurto})
                        </strong>
                        . {resultadoDisc.dominante.descricao}
                      </p>
                      <div className="pt-2 flex flex-wrap items-center gap-3">
                        <button
                          onClick={() => irParaAba('simulador')}
                          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-indigo-900 hover:bg-indigo-50 font-bold text-sm shadow-md transition-all cursor-pointer"
                        >
                          <span>Ver Carreiras Recomendadas no Simulador</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Barras de distribuição D, I, S, C */}
                    <div className="bg-slate-950/40 backdrop-blur-sm rounded-xl p-4 sm:p-5 border border-white/10 min-w-[290px] space-y-3">
                      <div className="flex items-center justify-between text-xs font-semibold text-indigo-200 mb-1">
                        <span>Distribuição Comportamental</span>
                        <button
                          onClick={iniciarQuiz}
                          className="inline-flex items-center gap-1 text-white hover:underline cursor-pointer"
                        >
                          <RotateCcw className="w-3 h-3" /> Refazer
                        </button>
                      </div>
                      {ARQUETIPOS_DISC.map((arq) => {
                        const pct = resultadoDisc.scores[arq.letra] || 0;
                        return (
                          <div key={arq.letra} className="space-y-1">
                            <div className="flex justify-between text-xs font-medium">
                              <span>
                                <strong>{arq.letra}</strong> · {arq.titulo} ({arq.perfilCurto.replace('Perfil ', '')})
                              </span>
                              <span>{pct}%</span>
                            </div>
                            <div className="w-full h-2 rounded-full bg-white/15 overflow-hidden">
                              <div
                                className={`h-full rounded-full ${arq.corBarra} transition-all duration-500`}
                                style={{ width: `${Math.max(6, pct)}%` }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* OS 4 ARQUÉTIPOS DISC APLICADOS À TECNOLOGIA */}
            <section id="arquetipos-disc" className="py-14 sm:py-18 bg-white dark:bg-slate-900/60 border-y border-slate-200/80 dark:border-slate-800/80">
              <div className="max-w-6xl mx-auto px-4 sm:px-6">
                <div className="max-w-2xl mb-10">
                  <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    Metodologia DISC Aplicada
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1 mb-3">
                    Os 4 Arquétipos Comportamentais na Tecnologia
                  </h2>
                  <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base">
                    Times de tecnologia de alta performance precisam de perfis complementares. Veja como cada traço comportamental se transforma em vantagem real no dia a dia de TI:
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
                  {ARQUETIPOS_DISC.map((arq) => {
                    const isDominante = resultadoDisc?.dominante?.letra === arq.letra;
                    return (
                      <div
                        key={arq.letra}
                        className={`rounded-2xl p-6 border transition-all flex flex-col justify-between ${
                          isDominante
                            ? 'bg-white dark:bg-slate-900 border-indigo-500 ring-2 ring-indigo-500/30 shadow-lg'
                            : 'bg-slate-50/70 dark:bg-slate-900/90 border-slate-200/80 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-4">
                            <span
                              className={`w-10 h-10 rounded-xl font-extrabold text-lg flex items-center justify-center shadow-sm ${arq.corBadge}`}
                            >
                              {arq.letra}
                            </span>
                            {isDominante && (
                              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                                Seu Perfil
                              </span>
                            )}
                          </div>

                          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-0.5">
                            {arq.titulo}
                          </h3>
                          <p className={`text-xs font-semibold mb-3 ${arq.corTexto}`}>
                            {arq.subtitulo}
                          </p>
                          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                            {arq.descricao}
                          </p>
                        </div>

                        <div className="pt-4 border-t border-slate-200/70 dark:border-slate-800">
                          <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
                            Alta afinidade com:
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {arq.carreirasMatch.map((c) => (
                              <span
                                key={c}
                                className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300"
                              >
                                {c}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* 3 Pilares de Proposta de Valor */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800">
                    <div className="w-9 h-9 rounded-lg bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-3">
                      <Layers className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-slate-900 dark:text-white text-base mb-1.5">
                      Aproveite sua Experiência
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      Convertemos habilidades de finanças, atendimento, vendas, saúde, direito ou design em diferenciais reais para vagas tech.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800">
                    <div className="w-9 h-9 rounded-lg bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-3">
                      <Compass className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-slate-900 dark:text-white text-base mb-1.5">
                      Portas de Entrada Claras
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      Compare áreas com e sem código obrigatório (UX/UI, Dados/BI, QA, Produto, Frontend, Backend, Cloud e Segurança).
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800">
                    <div className="w-9 h-9 rounded-lg bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-3">
                      <FolderGit2 className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-slate-900 dark:text-white text-base mb-1.5">
                      Plano 30 Dias + Roadmap
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      Receba seu 1º projeto de portfólio e trilha interativa conectada ao roadmap.sh para estudar com foco.
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </main>
        )}

        {/* ===================================================================
            ABA 2: SIMULADOR & CARREIRAS (EXPLORADOR DEDICADO)
        =================================================================== */}
        {abaAtiva === 'simulador' && (
          <main id="simulador-carreiras" className="py-10 sm:py-14">
            <div className="max-w-6xl mx-auto px-4 sm:px-6">
              {/* Cabeçalho da Aba Simulador */}
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
                <div className="max-w-2xl">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/70 border border-indigo-200/80 dark:border-indigo-800/70 text-indigo-700 dark:text-indigo-300 text-xs font-semibold mb-3">
                    <SlidersHorizontal className="w-3.5 h-3.5" />
                    <span>Simulador de Transição em Tempo Real</span>
                  </div>
                  <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-2">
                    Explore e compare portas de entrada em TI
                  </h1>
                  <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base">
                    Selecione de onde você vem, ajuste 3 preferências simples e compare as 8 áreas de entrada — com roteiro prático de 30 dias, evolução na carreira e trilhas no roadmap.sh.
                  </p>
                </div>

                {/* Status / Atalho do Teste DISC */}
                {resultadoDisc ? (
                  <div className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-indigo-600 text-white shadow-md">
                    <div>
                      <span className="block text-[10px] uppercase tracking-wider font-bold text-indigo-200">
                        Perfil DISC Ativo no Cálculo
                      </span>
                      <span className="text-sm font-bold">
                        {resultadoDisc.dominante.letra} · {resultadoDisc.dominante.titulo} ({resultadoDisc.dominante.perfilCurto})
                      </span>
                    </div>
                    <button
                      onClick={iniciarQuiz}
                      title="Refazer avaliação DISC"
                      className="p-2 rounded-xl bg-white/15 hover:bg-white/25 transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={iniciarQuiz}
                    className="self-start lg:self-auto inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/80 border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 text-xs sm:text-sm font-semibold hover:bg-indigo-100 dark:hover:bg-indigo-900/60 transition-colors cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Quer recomendações ainda mais precisas? Fazer Teste DISC</span>
                  </button>
                )}
              </div>

              {/* ---------------------------------------------------------------
                  PASSO 01 · SEU PONTO DE PARTIDA (BAGAGEM ANTERIOR)
              --------------------------------------------------------------- */}
              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 mb-8 shadow-sm">
                <div className="flex items-center gap-3 mb-5">
                  <span className="w-8 h-8 rounded-lg bg-indigo-600 text-white font-bold text-sm flex items-center justify-center">
                    01
                  </span>
                  <div>
                    <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                      Seu Ponto de Partida (Bagagem Anterior)
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                      Selecione sua experiência atual para traduzirmos o que você já sabe para o mercado de tecnologia.
                    </p>
                  </div>
                </div>

                {/* Grid de Seleção das 6 Origens */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-6">
                  {ORIGENS_PROFISSIONAIS.map((origem) => {
                    const selecionada = origem.id === origemId;
                    return (
                      <button
                        key={origem.id}
                        onClick={() => setOrigemId(origem.id)}
                        className={`text-left p-4 rounded-xl border transition-all cursor-pointer ${
                          selecionada
                            ? 'border-indigo-600 bg-indigo-50/70 dark:bg-indigo-950/40 ring-1 ring-indigo-600'
                            : 'border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 hover:border-slate-300 dark:hover:border-slate-700'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <span className="font-semibold text-sm text-slate-900 dark:text-white leading-snug">
                            {origem.label}
                          </span>
                          <div
                            className={`w-4 h-4 rounded-full border flex-shrink-0 mt-0.5 flex items-center justify-center ${
                              selecionada
                                ? 'border-indigo-600 bg-indigo-600'
                                : 'border-slate-400 dark:border-slate-600'
                            }`}
                          >
                            {selecionada && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                          </div>
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                          {origem.sublabel}
                        </p>
                      </button>
                    );
                  })}
                </div>

                {/* Card Destacado: Matriz de Tradução de Carreira */}
                <div className="rounded-xl bg-gradient-to-br from-slate-900 to-indigo-950 text-white p-5 sm:p-6 border border-indigo-800/50">
                  <div className="flex flex-col lg:flex-row gap-6 justify-between">
                    <div className="space-y-3 flex-1">
                      <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-300">
                        <TrendingUp className="w-4 h-4" />
                        <span>Matriz de Tradução de Carreira · Seu Ativo Principal</span>
                      </div>
                      <h3 className="text-base sm:text-lg font-bold text-white">
                        {origemAtual.ativoTitulo}
                      </h3>
                      <ul className="space-y-2">
                        {origemAtual.vantagens.map((v, idx) => (
                          <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-200">
                            <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                            <span>{v}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="lg:w-80 bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/10 flex flex-col justify-center">
                      <div className="flex items-center gap-2 text-amber-300 font-semibold text-xs uppercase tracking-wider mb-1.5">
                        <Lightbulb className="w-4 h-4" />
                        <span>Dica Prática de Transição (60 dias)</span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-100 leading-relaxed">
                        {origemAtual.dicaTransicao}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* ---------------------------------------------------------------
                  PASSO 02 · TRIAGEM RÁPIDA DE AFINIDADE (3 PERGUNTAS)
              --------------------------------------------------------------- */}
              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 mb-10 shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                  <span className="w-8 h-8 rounded-lg bg-indigo-600 text-white font-bold text-sm flex items-center justify-center">
                    02
                  </span>
                  <div>
                    <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                      Triagem Rápida de Afinidade
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                      Ajuste as 3 preferências abaixo para recalcular o índice de compatibilidade das áreas em tempo real.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Pergunta 1 */}
                  <div className="space-y-2.5">
                    <label className="block text-sm font-bold text-slate-800 dark:text-slate-200">
                      1. Com o que você prefere lidar na maior parte do dia?
                    </label>
                    <div className="space-y-2">
                      {[
                        { id: 'telas_visual', label: 'Telas, visual e experiência' },
                        { id: 'numeros', label: 'Números, planilhas e padrões' },
                        { id: 'logica_regras', label: 'Lógica, regras e testar falhas' },
                        { id: 'pessoas_negocios', label: 'Pessoas, negócios e organização' }
                      ].map((op) => (
                        <button
                          key={op.id}
                          onClick={() => setPrefLidar(op.id)}
                          className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium border transition-all cursor-pointer flex items-center justify-between ${
                            prefLidar === op.id
                              ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                              : 'bg-slate-50 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-indigo-400'
                          }`}
                        >
                          <span>{op.label}</span>
                          {prefLidar === op.id && <Check className="w-4 h-4 flex-shrink-0" />}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Pergunta 2 */}
                  <div className="space-y-2.5">
                    <label className="block text-sm font-bold text-slate-800 dark:text-slate-200">
                      2. Qual a sua vontade em relação a programar código?
                    </label>
                    <div className="space-y-2">
                      {[
                        { id: 'pouco_codigo', label: 'Prefiro pouco ou nenhum código' },
                        { id: 'logica_simples', label: 'Topo lógica simples e consultas' },
                        { id: 'codigo_todo_dia', label: 'Quero programar código todo dia' }
                      ].map((op) => (
                        <button
                          key={op.id}
                          onClick={() => setPrefCodigo(op.id)}
                          className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium border transition-all cursor-pointer flex items-center justify-between ${
                            prefCodigo === op.id
                              ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                              : 'bg-slate-50 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-indigo-400'
                          }`}
                        >
                          <span>{op.label}</span>
                          {prefCodigo === op.id && <Check className="w-4 h-4 flex-shrink-0" />}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Pergunta 3 */}
                  <div className="space-y-2.5">
                    <label className="block text-sm font-bold text-slate-800 dark:text-slate-200">
                      3. O que te dá mais satisfação ao concluir uma tarefa?
                    </label>
                    <div className="space-y-2">
                      {[
                        { id: 'algo_bonito', label: 'Ver algo bonito funcionando na tela' },
                        { id: 'descobrir_erro', label: 'Descobrir um erro antes do usuário' },
                        { id: 'resposta_dados', label: 'Encontrar uma resposta nos dados' },
                        { id: 'destravar_time', label: 'Destravar alguém ou organizar o time' }
                      ].map((op) => (
                        <button
                          key={op.id}
                          onClick={() => setPrefSatisfacao(op.id)}
                          className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium border transition-all cursor-pointer flex items-center justify-between ${
                            prefSatisfacao === op.id
                              ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                              : 'bg-slate-50 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-indigo-400'
                          }`}
                        >
                          <span>{op.label}</span>
                          {prefSatisfacao === op.id && <Check className="w-4 h-4 flex-shrink-0" />}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* ---------------------------------------------------------------
                  PASSO 03 · CARREIRAS TECH RECOMENDADAS (RANKING DINÂMICO)
              --------------------------------------------------------------- */}
              <div>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-indigo-600 text-white font-bold text-sm flex items-center justify-center">
                      03
                    </span>
                    <div>
                      <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                        Carreiras Tech Recomendadas {nomeUsuario.trim() ? `para ${nomeUsuario.trim()}` : 'para Você'}
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                        Ordenadas pela sua bagagem anterior, preferências e perfil DISC · Faixas iniciais referenciais CLT Brasil.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Abas de Filtro Autoral */}
                <div className="flex flex-wrap items-center gap-2 mb-6">
                  {[
                    { id: 'todas', label: 'Todas as Áreas (8)' },
                    { id: 'sem_codigo', label: 'Sem Código · Negócios & Experiência (2)' },
                    { id: 'dados_regras', label: 'Dados, Regras & Qualidade (3)' },
                    { id: 'codigo_infra', label: 'Código & Infraestrutura (3)' }
                  ].map((aba) => (
                    <button
                      key={aba.id}
                      onClick={() => setFiltroGrupo(aba.id)}
                      className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                        filtroGrupo === aba.id
                          ? 'bg-slate-900 text-white dark:bg-indigo-600 shadow-sm'
                          : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                      }`}
                    >
                      {aba.label}
                    </button>
                  ))}
                </div>

                {/* Lista de Cards das Carreiras */}
                <div className="space-y-5">
                  {carreirasRanqueadas.map((carreira, index) => {
                    const expandido = !!cardsExpandidos[carreira.id];
                    const plano90Aberto = !!planos90Expandidos[carreira.id];
                    const isTopMatch = index === 0 && filtroGrupo === 'todas';

                    return (
                      <article
                        key={carreira.id}
                        className={`rounded-2xl bg-white dark:bg-slate-900 border transition-all overflow-hidden ${
                          isTopMatch
                            ? 'border-indigo-500/70 ring-1 ring-indigo-500/40 shadow-lg shadow-indigo-500/5'
                            : 'border-slate-200/90 dark:border-slate-800 shadow-sm'
                        }`}
                      >
                        {/* Corpo Principal do Card */}
                        <div className="p-6 sm:p-7">
                          {/* Cabeçalho de Viabilidade */}
                          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                              <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                                0{index + 1}. {carreira.grupoLabel}
                              </span>
                              <span className="px-2.5 py-1 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300">
                                {carreira.nivelCodigo}
                              </span>
                              <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                                1º projeto em {carreira.tempoProjeto}
                              </span>
                              <span className="px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 font-bold">
                                Inicial: {carreira.faixaSalarial}
                              </span>
                            </div>

                            {/* Badge de Compatibilidade (%) */}
                            <div className="flex items-center gap-2.5 bg-indigo-50 dark:bg-indigo-950/70 border border-indigo-200/80 dark:border-indigo-800/70 px-3.5 py-1.5 rounded-xl">
                              <div className="text-right">
                                <span className="block text-[10px] uppercase tracking-wider font-bold text-indigo-600 dark:text-indigo-400">
                                  Compatibilidade
                                </span>
                                <span className="text-lg font-extrabold text-indigo-700 dark:text-indigo-300 leading-none">
                                  {carreira.afinidade}%
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* Título, Resumo e Evolução */}
                          <div className="mb-4">
                            <div className="flex flex-wrap items-center gap-2 mb-1.5">
                              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                                {carreira.titulo}
                              </h3>
                              {isTopMatch && (
                                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-indigo-600 text-white">
                                  #1 Maior Match
                                </span>
                              )}
                            </div>
                            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-3">
                              {carreira.resumo}
                            </p>
                            <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                              <span>
                                <strong className="text-slate-700 dark:text-slate-200">Evolução na carreira:</strong>{' '}
                                {carreira.evolucao}
                              </span>
                              <span className="text-indigo-600 dark:text-indigo-400 font-medium">
                                • {carreira.motivoDestaque}
                              </span>
                            </div>
                          </div>

                          {/* Botão de Expansão da Gaveta */}
                          <button
                            onClick={() => toggleCard(carreira.id)}
                            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200/80 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                          >
                            <span>
                              {expandido
                                ? 'Ocultar Ponte de Transição e Roteiro'
                                : 'Ver Ponte de Transição e Roteiro de 30 Dias'}
                            </span>
                            {expandido ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                          </button>
                        </div>

                        {/* =====================================================
                            GAVETA EXPANSÍVEL · PONTE DE TRANSIÇÃO E ROTEIRO
                        ===================================================== */}
                        {expandido && (
                          <div className="border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 p-6 sm:p-7 space-y-6">
                            
                            {/* 1. Sua Vantagem de Partida (Dinâmica por Origem) */}
                            <div className="rounded-xl bg-indigo-600/10 dark:bg-indigo-500/10 border border-indigo-500/25 p-4 sm:p-5">
                              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300 mb-1">
                                <Target className="w-4 h-4" />
                                <span>Sua Vantagem de Partida ({origemAtual.label})</span>
                              </div>
                              <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                                {carreira.vantagemPorOrigem[origemAtual.id]}
                              </p>
                            </div>

                            {/* 2. O que faz na prática + Checklist de Fit */}
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                              <div className="bg-white dark:bg-slate-900 rounded-xl p-5 border border-slate-200/80 dark:border-slate-800">
                                <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-2">
                                  O que você faz na prática no dia a dia
                                </h4>
                                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                                  {carreira.oQueFaz}
                                </p>
                              </div>

                              <div className="bg-white dark:bg-slate-900 rounded-xl p-5 border border-slate-200/80 dark:border-slate-800">
                                <h4 className="font-bold text-sm text-emerald-700 dark:text-emerald-400 mb-2.5 flex items-center gap-1.5">
                                  <CheckCircle2 className="w-4 h-4" />
                                  <span>Você vai curtir se...</span>
                                </h4>
                                <ul className="space-y-2">
                                  {carreira.vaiCurtirSe.map((item, idx) => (
                                    <li key={idx} className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 flex items-start gap-2">
                                      <span className="text-emerald-500 font-bold">•</span>
                                      <span>{item}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>

                              <div className="bg-white dark:bg-slate-900 rounded-xl p-5 border border-slate-200/80 dark:border-slate-800">
                                <h4 className="font-bold text-sm text-amber-700 dark:text-amber-400 mb-2.5 flex items-center gap-1.5">
                                  <AlertTriangle className="w-4 h-4" />
                                  <span>Fique atento se...</span>
                                </h4>
                                <ul className="space-y-2">
                                  {carreira.fiqueAtentoSe.map((item, idx) => (
                                    <li key={idx} className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 flex items-start gap-2">
                                      <span className="text-amber-500 font-bold">•</span>
                                      <span>{item}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>

                            {/* 3. Radar de Mercado: Vagas, Ferramentas e Perfil DISC Típico */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                              <div className="bg-white dark:bg-slate-900 rounded-xl p-4 border border-slate-200/80 dark:border-slate-800">
                                <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                                  Nomes das vagas no LinkedIn
                                </span>
                                <ul className="space-y-1 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200">
                                  {carreira.vagasLinkedIn.map((v, i) => (
                                    <li key={i}>• {v}</li>
                                  ))}
                                </ul>
                              </div>

                              <div className="bg-white dark:bg-slate-900 rounded-xl p-4 border border-slate-200/80 dark:border-slate-800">
                                <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                                  Ferramentas gratuitas para testar
                                </span>
                                <div className="flex flex-wrap gap-1.5">
                                  {carreira.ferramentasGratuitas.map((f, i) => (
                                    <span
                                      key={i}
                                      className="text-xs px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium"
                                    >
                                      {f}
                                    </span>
                                  ))}
                                </div>
                              </div>

                              <div className="bg-white dark:bg-slate-900 rounded-xl p-4 border border-slate-200/80 dark:border-slate-800">
                                <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                                  Perfil DISC típico na área
                                </span>
                                <div className="grid grid-cols-4 gap-2 text-center">
                                  {ARQUETIPOS_DISC.map((arq) => {
                                    const valor = carreira.discTipico[arq.letra] || 0;
                                    return (
                                      <div
                                        key={arq.letra}
                                        title={`${arq.titulo} (${arq.subtitulo})`}
                                        className="p-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700"
                                      >
                                        <span className="block text-xs font-extrabold text-indigo-600 dark:text-indigo-400">
                                          {arq.letra}
                                        </span>
                                        <span className="block text-[10px] font-medium text-slate-500 dark:text-slate-400 truncate">
                                          {arq.perfilCurto.replace('Perfil ', '')}
                                        </span>
                                        <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
                                          {valor}%
                                        </span>
                                      </div>
                                    );
                                  })}
                                </div>
                              </div>
                            </div>

                            {/* 4. Roteiro Prático de 30 Dias (Semana 1 a 4) */}
                            <div>
                              <div className="flex items-center gap-2 mb-3">
                                <Calendar className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                                <h4 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                                  Roteiro Prático dos Primeiros 30 Dias (Passo a Passo)
                                </h4>
                              </div>
                              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                                {carreira.plano30Dias.map((etapa, idx) => (
                                  <div
                                    key={idx}
                                    className="bg-white dark:bg-slate-900 rounded-xl p-4 border border-slate-200/80 dark:border-slate-800"
                                  >
                                    <span className="inline-block text-xs font-bold px-2.5 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 mb-2">
                                      {etapa.semana}
                                    </span>
                                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                                      {etapa.foco}
                                    </p>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Plano de 90 Dias (Expansível Opcional) */}
                            {plano90Aberto && (
                              <div className="rounded-xl bg-white dark:bg-slate-900 border border-indigo-200 dark:border-indigo-900/70 p-5">
                                <h5 className="font-bold text-sm text-indigo-700 dark:text-indigo-300 mb-3">
                                  Visão Estendida: Plano de Evolução de 90 Dias
                                </h5>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                  {carreira.plano90Dias.map((m, idx) => (
                                    <div key={idx} className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-800/70">
                                      <span className="block text-xs font-bold text-slate-900 dark:text-white mb-1">
                                        {m.mes}
                                      </span>
                                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                                        {m.detalhe}
                                      </p>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}

                            {/* 5. Desafio de Portfólio (1º Projeto Prático) */}
                            <div className="rounded-xl bg-emerald-500/10 dark:bg-emerald-500/10 border border-emerald-500/30 p-4 sm:p-5">
                              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300 mb-1">
                                <FolderGit2 className="w-4 h-4" />
                                <span>Desafio de Portfólio · Seu 1º Projeto Prático</span>
                              </div>
                              <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                                {carreira.projetoPortfolio}
                              </p>
                            </div>

                            {/* 6. Botões de Ação no Rodapé do Card */}
                            <div className="flex flex-wrap items-center gap-3 pt-2">
                              <a
                                href={carreira.roadmapUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-semibold shadow-sm transition-colors"
                              >
                                <span>Abrir Trilha Oficial no roadmap.sh</span>
                                <ExternalLink className="w-4 h-4" />
                              </a>

                              <button
                                onClick={() => togglePlano90(carreira.id)}
                                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                              >
                                <Calendar className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                                <span>{plano90Aberto ? 'Ocultar Plano de 90 Dias' : 'Gerar Plano de 90 Dias'}</span>
                              </button>

                              <button
                                onClick={() => copiarPlanoCarreira(carreira)}
                                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                              >
                                {copiadoId === carreira.id ? (
                                  <>
                                    <Check className="w-4 h-4 text-emerald-500" />
                                    <span className="text-emerald-600 dark:text-emerald-400">Plano Copiado!</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-4 h-4" />
                                    <span>Copiar Plano Completo</span>
                                  </>
                                )}
                              </button>
                            </div>
                          </div>
                        )}
                      </article>
                    );
                  })}
                </div>
              </div>
            </div>
          </main>
        )}

        {/* ===================================================================
            FOOTER
        =================================================================== */}
        <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 py-8 mt-12">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white">
                <Compass className="w-4 h-4" />
              </div>
              <div>
                <p className="font-bold text-sm text-slate-900 dark:text-white">
                  DISC Tech 2.0 · Inteligência Comportamental &amp; Transição para TI
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Metodologia DISC adaptada para iniciantes e profissionais em migração de carreira.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
              <button
                onClick={() => irParaAba('avaliacao')}
                className="hover:text-indigo-600 dark:hover:text-indigo-400 font-medium cursor-pointer"
              >
                Avaliação DISC
              </button>
              <span>•</span>
              <button
                onClick={() => irParaAba('simulador')}
                className="hover:text-indigo-600 dark:hover:text-indigo-400 font-medium cursor-pointer"
              >
                Simulador &amp; Carreiras
              </button>
              <span>•</span>
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="hover:text-indigo-600 dark:hover:text-indigo-400 font-medium cursor-pointer"
              >
                Topo ↑
              </button>
            </div>
          </div>
        </footer>

        {/* ===================================================================
            MODAL INTERATIVO DO TESTE DISC (12 SITUAÇÕES COTIDIANAS)
        =================================================================== */}
        {quizAberto && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="titulo-modal-disc"
          >
            <div className="w-full max-w-2xl bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
              {/* Cabeçalho do Modal */}
              <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                  <span id="titulo-modal-disc" className="font-bold text-sm text-slate-900 dark:text-white">
                    Avaliação Comportamental DISC {nomeUsuario.trim() ? `· ${nomeUsuario.trim()}` : ''}
                  </span>
                </div>
                <button
                  onClick={() => setQuizAberto(false)}
                  aria-label="Fechar avaliação"
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Barra de Progresso */}
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-2">
                <div
                  className="bg-indigo-600 h-2 transition-all duration-300"
                  style={{ width: `${((perguntaAtual + 1) / PERGUNTAS_DISC.length) * 100}%` }}
                />
              </div>

              {/* Conteúdo da Pergunta Atual */}
              <div className="p-6 sm:p-8">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400 mb-3">
                  <span>
                    Situação {perguntaAtual + 1} de {PERGUNTAS_DISC.length}
                  </span>
                  <span>Sem jargões técnicos</span>
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-snug mb-6">
                  {PERGUNTAS_DISC[perguntaAtual].situacao}
                </h3>

                <div className="space-y-3">
                  {PERGUNTAS_DISC[perguntaAtual].opcoes.map((opcao, idx) => {
                    const selecionada = respostasQuiz[perguntaAtual] === opcao.perfil;
                    return (
                      <button
                        key={idx}
                        onClick={() => responderPergunta(opcao.perfil)}
                        className={`w-full text-left p-4 rounded-xl border transition-all cursor-pointer flex items-start gap-3.5 group ${
                          selecionada
                            ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-900 dark:text-indigo-200'
                            : 'border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/50 hover:border-indigo-400 dark:hover:border-indigo-500 hover:bg-white dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200'
                        }`}
                      >
                        <span className="w-6 h-6 rounded-full border border-slate-300 dark:border-slate-600 group-hover:border-indigo-600 group-hover:bg-indigo-600 group-hover:text-white text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors">
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span className="text-sm leading-relaxed">{opcao.texto}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Navegação Inferior do Quiz */}
                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500">
                  <button
                    onClick={() => setPerguntaAtual((prev) => Math.max(0, prev - 1))}
                    disabled={perguntaAtual === 0}
                    className="font-semibold text-slate-600 dark:text-slate-300 disabled:opacity-40 hover:underline cursor-pointer disabled:cursor-not-allowed"
                  >
                    ← Pergunta anterior
                  </button>
                  <span>Clique na alternativa que mais parece com você</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}