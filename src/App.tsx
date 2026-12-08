import React, { useState, useEffect, Suspense, lazy } from 'react';
import { Header, ActiveTab } from './components/Header';
import { DiscLetter, QuizMode, TestRecord } from './types/disc';

const AssessmentQuiz = lazy(() =>
  import('./components/AssessmentQuiz').then((m) => ({ default: m.AssessmentQuiz }))
);
const ResultReport = lazy(() =>
  import('./components/ResultReport').then((m) => ({ default: m.ResultReport }))
);
const TransitionExplorer = lazy(() =>
  import('./components/TransitionExplorer').then((m) => ({ default: m.TransitionExplorer }))
);
const HistoryComparison = lazy(() =>
  import('./components/HistoryComparison').then((m) => ({ default: m.HistoryComparison }))
);
const AiCoachModal = lazy(() =>
  import('./components/AiCoachModal').then((m) => ({ default: m.AiCoachModal }))
);
import { calculateDiscResult, loadTestHistory, saveTestRecord, deleteTestRecord } from './utils/discCalculator';
import { decodeSharedProfile, buildAnswersFromPercentages } from './utils/shareUtils';
import { PROFILES } from './data/discData';
import { PREVIOUS_BACKGROUNDS } from './data/transitionData';
import { AmbientLayer } from './components/AmbientLayer';
import { SquadSoftSkillsRadar } from './components/SquadSoftSkillsRadar';
import { burst, getDiscColor, useVisualEffects } from './utils/visualFx';
import {
  ArrowRight,
  SlidersHorizontal,
  Award,
  RotateCcw,
  Layers,
  Map,
  Route,
  FolderGit2,
  FileText,
  Zap,
  Users,
  ShieldCheck,
  Search,
  BrainCircuit,
} from 'lucide-react';

interface ArchetypePreview {
  letter: DiscLetter;
  title: string;
  subtitle: string;
  description: string;
  careersMatch: string[];
  Icon: React.FC<{ className?: string }>;
}

const LP_ARCHETYPES: ArchetypePreview[] = [
  {
    letter: 'D',
    title: 'Executor',
    subtitle: 'Ação, Decisão & Resultado',
    description:
      'Vai direto ao ponto, toma decisões rápidas, destrava gargalos e transforma ideias em entregas reais.',
    careersMatch: ['Produto & Agilidade', 'Backend', 'Suporte & Cloud'],
    Icon: Zap,
  },
  {
    letter: 'I',
    title: 'Conector',
    subtitle: 'Pessoas, Comunicação & Visão',
    description:
      'Aproxima pessoas, traduz o que o cliente precisa, engaja equipes e cria pontes entre negócios e tecnologia.',
    careersMatch: ['UX / UI Design', 'Produto & Agilidade', 'Frontend'],
    Icon: Users,
  },
  {
    letter: 'S',
    title: 'Consistente',
    subtitle: 'Ritmo, Organização & Constância',
    description:
      'Mantém a operação rodando com constância, calma e previsibilidade, sendo o alicerce confiável do time.',
    careersMatch: ['Suporte & Cloud', 'QA / Tester', 'Análise de Dados & BI'],
    Icon: ShieldCheck,
  },
  {
    letter: 'C',
    title: 'Analítico',
    subtitle: 'Lógica, Precisão & Qualidade',
    description:
      'Investiga detalhes, valida padrões com rigor e garante que dados, regras e sistemas funcionem sem falhas.',
    careersMatch: ['Análise de Dados & BI', 'Segurança & GRC', 'QA / Tester', 'Backend'],
    Icon: Search,
  },
];

export default function App() {
  const [hasManualTheme, setHasManualTheme] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('disc_tech_theme');
      return stored === 'dark' || stored === 'light';
    }
    return false;
  });
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('disc_tech_theme');
      if (stored === 'dark' || stored === 'light') return stored;
    }
    return 'light';
  });
  const [activeTab, setActiveTab] = useState<ActiveTab>('test');
  const [userName, setUserName] = useState<string>('');
  const [quizActive, setQuizActive] = useState<boolean>(false);
  const quizMode: QuizMode = 'beginner';
  const [selectedBgId, setSelectedBgId] = useState<string>('first-job');
  const [answers, setAnswers] = useState<DiscLetter[]>([]);
  const [history, setHistory] = useState<TestRecord[]>([]);
  const [isAiCoachOpen, setIsAiCoachOpen] = useState<boolean>(false);
  const [selectedTargetRole, setSelectedTargetRole] = useState<string>('Primeira Vaga em TI (Júnior / Estágio)');
  const [sharedBanner, setSharedBanner] = useState<{ isShared: boolean; name: string; dominant: DiscLetter } | null>(null);

  // Sync data-theme + Tailwind .dark class (light default for crisp white/purple/lemon palette)
  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.classList.toggle('dark', theme === 'dark');
      document.documentElement.setAttribute('data-theme', theme);
    }
    if (typeof window !== 'undefined' && hasManualTheme) {
      localStorage.setItem('disc_tech_theme', theme);
    }
  }, [theme, hasManualTheme]);

  useVisualEffects([activeTab, quizActive, answers.length]);

  // Load history from localStorage or hydrate from share link on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      const shareCode = urlParams.get('share') || urlParams.get('p') || urlParams.get('profile');
      if (shareCode) {
        const decoded = decodeSharedProfile(shareCode);
        if (decoded) {
          setUserName(decoded.name);
          const reconstructed = buildAnswersFromPercentages(decoded.pct);
          setAnswers(reconstructed);
          setActiveTab('result');
          setSharedBanner({
            isShared: true,
            name: decoded.name,
            dominant: decoded.dominant,
          });
          return;
        }
      }
    }

    const records = loadTestHistory();
    setHistory(records);
    if (records.length > 0 && !userName) {
      setUserName(records[0].name);
    }
  }, []);

  const currentResult = answers.length > 0 ? calculateDiscResult(answers) : null;

  const navigateToTab = (tab: ActiveTab) => {
    if (tab === 'test') {
      setQuizActive(false);
    }
    setActiveTab(tab);
    if (typeof window !== 'undefined') {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
    }
  };

  const handleQuizComplete = (completedAnswers: DiscLetter[]) => {
    setAnswers(completedAnswers);
    setQuizActive(false);
    setActiveTab('result');

    const result = calculateDiscResult(completedAnswers);
    const newRecord: TestRecord = {
      id: crypto.randomUUID(),
      name: userName.trim() || 'Profissional Tech',
      date: new Date().toISOString(),
      dominant: result.dominant,
      secondary: result.secondary,
      pct: result.pct,
      mode: quizMode,
    };
    saveTestRecord(newRecord);
    setHistory(loadTestHistory());
    window.setTimeout(() => {
      burst(getDiscColor(result.dominant, theme));
    }, 140);
  };

  const handleStartQuiz = () => {
    setAnswers([]);
    setQuizActive(true);
    setActiveTab('test');
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleCancelQuiz = () => {
    setQuizActive(false);
    if (answers.length > 0) {
      setActiveTab('result');
    }
  };

  const handleDeleteHistory = (id: string) => {
    const updated = deleteTestRecord(id);
    setHistory(updated);
    if (updated.length === 0 && activeTab === 'history') {
      setActiveTab(answers.length > 0 ? 'result' : 'test');
    }
  };

  const handleSelectRecordFromHistory = (rec: TestRecord) => {
    setUserName(rec.name);
    const mockAnswers: DiscLetter[] = [];
    const countD = Math.round((rec.pct.D / 100) * 20);
    const countI = Math.round((rec.pct.I / 100) * 20);
    const countS = Math.round((rec.pct.S / 100) * 20);
    const countC = 20 - (countD + countI + countS);

    for (let i = 0; i < countD; i++) mockAnswers.push('D');
    for (let i = 0; i < countI; i++) mockAnswers.push('I');
    for (let i = 0; i < countS; i++) mockAnswers.push('S');
    for (let i = 0; i < countC; i++) mockAnswers.push('C');

    setAnswers(mockAnswers);
    setActiveTab('result');
  };

  const handleSelectCareerForCoach = (careerTitle: string) => {
    setSelectedTargetRole(careerTitle);
    setIsAiCoachOpen(true);
  };

  const dominantArchetype = currentResult
    ? LP_ARCHETYPES.find((a) => a.letter === currentResult.dominant) || LP_ARCHETYPES[0]
    : null;
  const secondaryArchetype = currentResult
    ? LP_ARCHETYPES.find((a) => a.letter === currentResult.secondary) || LP_ARCHETYPES[1]
    : null;

  return (
    <div className="min-h-screen text-[var(--fg)] flex flex-col font-sans relative transition-colors">
      <AmbientLayer />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-xl focus:bg-[var(--a1)] focus:text-white focus:text-xs focus:font-semibold focus:shadow-lg no-print"
      >
        Pular para o conteúdo principal
      </a>

      {/* Top Navigation */}
      <Header
        activeTab={activeTab}
        onSelectTab={navigateToTab}
        onStartQuiz={handleStartQuiz}
        hasResult={answers.length > 0}
        historyCount={history.length}
        theme={theme}
        onToggleTheme={() => {
          setHasManualTheme(true);
          setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
        }}
      />

      {/* Shared Profile Notification Banner */}
      {sharedBanner && (
        <div className="bg-indigo-50 dark:bg-indigo-950/60 border-b border-indigo-200 dark:border-indigo-500/30 px-4 py-3 text-xs flex flex-wrap items-center justify-between gap-3 no-print relative z-20">
          <div className="text-slate-700 dark:text-slate-200">
            Você está visualizando o perfil compartilhado de{' '}
            <strong className="text-slate-900 dark:text-white font-semibold">{sharedBanner.name}</strong>{' '}
            (Perfil Dominante:{' '}
            <span className="mono text-indigo-700 dark:text-indigo-300 font-bold">
              {PROFILES[sharedBanner.dominant]?.title}
            </span>
            ).
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setSharedBanner(null);
                if (typeof window !== 'undefined') {
                  window.history.replaceState({}, '', window.location.pathname);
                }
                handleStartQuiz();
              }}
              className="btn-accent px-3 py-1.5 rounded-lg font-semibold text-xs transition cursor-pointer"
            >
              Fazer meu próprio teste no Mapa Tech
            </button>
            <button
              type="button"
              onClick={() => {
                setSharedBanner(null);
                if (typeof window !== 'undefined') {
                  window.history.replaceState({}, '', window.location.pathname);
                }
              }}
              className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white px-2 py-1 text-xs transition cursor-pointer"
            >
              Dispensar
            </button>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none relative z-10">
        <Suspense
          fallback={
            <div
              role="status"
              aria-live="polite"
              className="w-full max-w-4xl mx-auto px-4 py-16 text-center text-xs text-[var(--muted)]"
            >
              Carregando módulo...
            </div>
          }
        >
          {/* TAB: TEST / ASSESSMENT LP */}
          {activeTab === 'test' && (
            <>
              {quizActive ? (
                <AssessmentQuiz
                  userName={userName}
                  quizMode={quizMode}
                  onComplete={handleQuizComplete}
                  onCancel={handleCancelQuiz}
                />
              ) : (
                <div className="w-full">
                  {/* HERO SECTION — Asymmetric 2-Column Editorial Split */}
                  <section id="topo" className="pt-10 pb-14 sm:pt-16 sm:pb-20">
                    <div className="max-w-6xl mx-auto px-4 sm:px-6">
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                        {/* Left Column: Editorial Headline + Metrics */}
                        <div className="lg:col-span-7 rv text-left">
                          <p className="mono text-xs font-medium text-[var(--a1)] mb-4">
                            Mapa Tech · Diagnóstico de Carreira em Tecnologia
                          </p>

                          <h1
                            className="font-bold tracking-tight text-[var(--fg)] mb-5 text-balance"
                            style={{
                              fontSize: 'clamp(2rem, 3.8vw, 3.15rem)',
                              lineHeight: 1.09,
                            }}
                          >
                            Encontre a porta de entrada certa na tecnologia —{' '}
                            <span className="text-[var(--a1)]">
                              sem começar do zero.
                            </span>
                          </h1>

                          <p className="text-base sm:text-[17px] text-[var(--muted)] leading-relaxed mb-8 max-w-xl font-normal">
                            Você não precisa virar programador(a) para construir uma carreira em TI. Em 3 minutos, cruzamos seu perfil comportamental com a sua experiência atual para revelar suas áreas de maior vantagem competitiva, com plano de 30 dias e 1º projeto de portfólio.
                          </p>

                          {/* Clean Hairline Key Figures Strip */}
                          <div className="grid grid-cols-3 gap-4 sm:gap-6 pt-6 border-t border-[var(--line)] max-w-lg">
                            <div>
                              <span className="block font-[Unbounded] text-xl sm:text-2xl font-semibold text-[var(--fg)] tabular-nums">
                                20
                              </span>
                              <span className="block text-xs text-[var(--muted)] mt-1 leading-snug">
                                Situações cotidianas sem siglas
                              </span>
                            </div>
                            <div className="pl-4 sm:pl-6 border-l border-[var(--line)]">
                              <span className="block font-[Unbounded] text-xl sm:text-2xl font-semibold text-[var(--fg)] tabular-nums">
                                8
                              </span>
                              <span className="block text-xs text-[var(--muted)] mt-1 leading-snug">
                                Portas de entrada com e sem código
                              </span>
                            </div>
                            <div className="pl-4 sm:pl-6 border-l border-[var(--line)]">
                              <span className="block font-[Unbounded] text-xl sm:text-2xl font-semibold text-[var(--fg)] tabular-nums">
                                3 min
                              </span>
                              <span className="block text-xs text-[var(--muted)] mt-1 leading-snug">
                                Roteiro semanal + 1º projeto
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Right Column: Elevated Quick-Start Form Card */}
                        <div className="lg:col-span-5 rv">
                          <div className="glass p-6 sm:p-7 relative overflow-hidden">
                            <div
                              aria-hidden="true"
                              className="absolute inset-x-0 top-0 h-[2px]"
                              style={{
                                background:
                                  'linear-gradient(90deg, var(--a1), var(--a2))',
                              }}
                            />

                            <div className="mb-5">
                              <span className="mono text-[11px] font-medium text-[var(--a1)]">
                                Início rápido
                              </span>
                              <h2 className="text-lg sm:text-xl font-bold text-[var(--fg)] mt-1">
                                Mapeie seu perfil agora
                              </h2>
                            </div>

                            <div className="space-y-4 mb-6 text-left">
                              <div>
                                <label
                                  htmlFor="name-input"
                                  className="block text-xs font-semibold text-[var(--fg)] mb-1.5"
                                >
                                  Como prefere ser chamado(a)?
                                </label>
                                <input
                                  id="name-input"
                                  type="text"
                                  value={userName}
                                  onChange={(e) => setUserName(e.target.value)}
                                  placeholder="Ex: Lucas, Camila, Rafael..."
                                  maxLength={60}
                                  className="w-full px-4 py-3 text-sm rounded-xl border border-[var(--line)] bg-white/80 dark:bg-white/[0.05] text-[var(--fg)] placeholder:text-[var(--muted)]/65 focus:border-[var(--a1)] focus:outline-none focus:ring-2 focus:ring-[var(--a1)]/25 transition"
                                />
                              </div>

                              <div>
                                <label
                                  htmlFor="bg-select"
                                  className="block text-xs font-semibold text-[var(--fg)] mb-1.5"
                                >
                                  Qual é o seu ponto de partida hoje?
                                </label>
                                <select
                                  id="bg-select"
                                  value={selectedBgId}
                                  onChange={(e) => setSelectedBgId(e.target.value)}
                                  className="w-full px-4 py-3 text-sm rounded-xl border border-[var(--line)] bg-white/80 dark:bg-[#0f1128] text-[var(--fg)] focus:border-[var(--a1)] focus:outline-none focus:ring-2 focus:ring-[var(--a1)]/25 transition cursor-pointer"
                                >
                                  {PREVIOUS_BACKGROUNDS.map((bg) => (
                                    <option key={bg.id} value={bg.id}>
                                      {bg.label}
                                    </option>
                                  ))}
                                </select>
                              </div>
                            </div>

                            {/* Primary Action + Quiet Secondary Link */}
                            <div className="space-y-3">
                              <button
                                type="button"
                                onClick={handleStartQuiz}
                                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl btn-accent font-semibold text-sm cursor-pointer"
                              >
                                <span>
                                  {currentResult
                                    ? 'Refazer Avaliação de Perfil'
                                    : 'Iniciar Avaliação de Perfil'}
                                </span>
                                <ArrowRight className="w-4 h-4" aria-hidden="true" />
                              </button>

                              <button
                                type="button"
                                onClick={() => navigateToTab('transition')}
                                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-[var(--muted)] hover:text-[var(--fg)] hover:bg-black/[0.03] dark:hover:bg-white/[0.04] transition-colors cursor-pointer"
                              >
                                <SlidersHorizontal className="w-3.5 h-3.5 text-[var(--a1)]" aria-hidden="true" />
                                <span>Ou explorar direto no Simulador &amp; Carreiras</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </section>

                  {/* COMPLETED DIAGNOSIS BANNER ON LP */}
                  {currentResult && dominantArchetype && secondaryArchetype && (
                    <section id="resultado-perfil-banner" className="max-w-6xl mx-auto px-4 sm:px-6 mb-12 rv">
                      <div
                        className="rounded-3xl p-6 sm:p-8 text-white shadow-xl border border-white/15"
                        style={{
                          background:
                            'linear-gradient(135deg, #1e293b 0%, #312e81 55%, #0f172a 100%)',
                        }}
                      >
                        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                          <div className="space-y-3 max-w-2xl">
                            <div className="inline-flex items-center gap-2 mono text-xs font-semibold uppercase tracking-wider text-white/90">
                              <Award className="w-4 h-4 text-amber-300" aria-hidden="true" />
                              <span>
                                Diagnóstico Concluído {userName.trim() ? `· ${userName.trim()}` : ''}
                              </span>
                            </div>

                            <h2 className="text-2xl sm:text-3xl font-bold text-white">
                              Perfil Dominante: {dominantArchetype.title}
                            </h2>

                            <p className="text-indigo-100 text-sm sm:text-base leading-relaxed">
                              Com apoio secundário de{' '}
                              <strong className="text-white">{secondaryArchetype.title}</strong>.{' '}
                              {dominantArchetype.description}
                            </p>

                            <div className="pt-2 flex flex-wrap items-center gap-3">
                              <button
                                type="button"
                                onClick={() => navigateToTab('result')}
                                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-slate-900 hover:bg-indigo-50 font-semibold text-xs sm:text-sm shadow-md transition-all cursor-pointer"
                              >
                                <FileText className="w-4 h-4 text-indigo-600" aria-hidden="true" />
                                <span>Ver Relatório Completo &amp; PDF</span>
                                <ArrowRight className="w-4 h-4" aria-hidden="true" />
                              </button>

                              <button
                                type="button"
                                onClick={() => navigateToTab('transition')}
                                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white/12 hover:bg-white/20 text-white border border-white/20 font-semibold text-xs sm:text-sm transition-all cursor-pointer"
                              >
                                <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
                                <span>Explorar no Simulador</span>
                              </button>
                            </div>
                          </div>

                          {/* Live Profile Distribution Card */}
                          <div className="bg-slate-950/45 backdrop-blur-sm rounded-2xl p-4 sm:p-5 border border-white/15 min-w-[280px] space-y-3">
                            <div className="flex items-center justify-between text-xs font-semibold text-indigo-100 mb-1">
                              <span>Distribuição Comportamental</span>
                              <button
                                type="button"
                                onClick={handleStartQuiz}
                                className="inline-flex items-center gap-1 text-white hover:underline cursor-pointer"
                              >
                                <RotateCcw className="w-3 h-3" aria-hidden="true" />
                                Refazer
                              </button>
                            </div>
                            {LP_ARCHETYPES.map((arq) => {
                              const pctVal = currentResult.pct[arq.letter] || 0;
                              return (
                                <div key={arq.letter} className="space-y-1">
                                  <div className="flex justify-between text-xs font-medium">
                                    <span>{arq.title}</span>
                                    <span className="mono tabular-nums">{pctVal}%</span>
                                  </div>
                                  <div className="w-full h-2 rounded-full bg-white/15 overflow-hidden">
                                    <div
                                      className="h-full rounded-full transition-all duration-500"
                                      style={{
                                        width: `${Math.max(6, pctVal)}%`,
                                        backgroundColor: `var(--${arq.letter})`,
                                      }}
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

                  {/* OS 4 PERFIS COMPORTAMENTAIS NA TECNOLOGIA + NOTA METODOLÓGICA + 3 PILARES */}
                  <section
                    id="perfis-comportamentais"
                    className="py-14 sm:py-20 border-t border-[var(--line)]"
                  >
                    <div className="max-w-6xl mx-auto px-4 sm:px-6">
                      <div className="max-w-2xl mb-10 rv">
                        <p className="mono text-xs font-medium text-[var(--a1)] mb-2">
                          Mapeamento Comportamental Aplicado
                        </p>
                        <h2 className="text-2xl sm:text-3xl font-bold text-[var(--fg)] text-balance mb-3">
                          Os 4 perfis comportamentais na tecnologia
                        </h2>
                        <p className="text-[var(--muted)] text-sm sm:text-base font-normal leading-relaxed">
                          Times de tecnologia de alta performance combinam perfis complementares. Veja como cada estilo vira vantagem competitiva no dia a dia de TI:
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
                        {LP_ARCHETYPES.map((arq, idx) => {
                          const cssVar = `var(--${arq.letter})`;
                          const isDominant = currentResult?.dominant === arq.letter;
                          const IconComp = arq.Icon;
                          const indexLabel = String(idx + 1).padStart(2, '0');

                          return (
                            <div
                              key={arq.letter}
                              onClick={(e) =>
                                burst(getDiscColor(arq.letter, theme), {
                                  x: e.clientX,
                                  y: e.clientY,
                                })
                              }
                              className="glass tilt rv p-6 flex flex-col justify-between cursor-pointer relative overflow-hidden"
                              style={
                                isDominant
                                  ? {
                                      borderColor: `color-mix(in srgb, ${cssVar} 60%, transparent)`,
                                      boxShadow: `0 0 0 2px color-mix(in srgb, ${cssVar} 22%, transparent)`,
                                    }
                                  : undefined
                              }
                            >
                              {/* Subtle top edge color sheen */}
                              <div
                                aria-hidden="true"
                                className="absolute inset-x-0 top-0 h-[2px] opacity-85"
                                style={{
                                  background: `linear-gradient(90deg, ${cssVar}, transparent 85%)`,
                                }}
                              />

                              <div>
                                <div className="flex items-center justify-between gap-2 mb-5">
                                  <span
                                    className="w-10 h-10 rounded-xl flex items-center justify-center border"
                                    style={{
                                      backgroundColor: `color-mix(in srgb, ${cssVar} 14%, transparent)`,
                                      color: cssVar,
                                      borderColor: `color-mix(in srgb, ${cssVar} 34%, transparent)`,
                                    }}
                                  >
                                    <IconComp className="w-5 h-5" aria-hidden="true" />
                                  </span>

                                  <span
                                    className="mono text-[11px] font-medium tabular-nums"
                                    style={{ color: isDominant ? cssVar : 'var(--muted)' }}
                                  >
                                    {isDominant ? `${indexLabel} · Seu perfil` : indexLabel}
                                  </span>
                                </div>

                                <h3 className="text-base sm:text-lg font-bold text-[var(--fg)] mb-1">
                                  {arq.title}
                                </h3>
                                <p
                                  className="text-xs font-semibold mb-3"
                                  style={{ color: cssVar }}
                                >
                                  {arq.subtitle}
                                </p>
                                <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed font-normal mb-5">
                                  {arq.description}
                                </p>
                              </div>

                              <div className="pt-4 border-t border-[var(--line)]">
                                <span className="block mono text-[11px] font-medium text-[var(--muted)] mb-1.5">
                                  Alta afinidade
                                </span>
                                <p className="text-xs font-medium text-[var(--fg)] leading-relaxed">
                                  {arq.careersMatch.join(' · ')}
                                </p>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      {/* Visual Explanatory Note about the Behavioral Profile Methodology Engine */}
                      <aside
                        aria-label="Nota metodológica do Mapa Tech"
                        className="glass rv p-5 sm:p-6 mb-8 flex flex-col sm:flex-row items-start gap-4"
                        style={{
                          borderColor: 'rgba(var(--pc), 0.3)',
                          background:
                            'linear-gradient(135deg, rgba(var(--pc), 0.07), var(--card))',
                        }}
                      >
                        <div
                          className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border"
                          style={{
                            backgroundColor: 'rgba(var(--pc), 0.13)',
                            color: 'var(--a1)',
                            borderColor: 'rgba(var(--pc), 0.28)',
                          }}
                        >
                          <BrainCircuit className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <div className="space-y-1">
                          <p className="mono text-[11px] font-medium text-[var(--a1)]">
                            Base metodológica · Motor do Mapa Tech
                          </p>
                          <p className="text-xs sm:text-sm text-[var(--fg)] leading-relaxed">
                            O motor do <strong>Mapa Tech</strong> utiliza a metodologia consolidada de{' '}
                            <strong>análise de perfil comportamental</strong> — traduzida em linguagem prática nos perfis{' '}
                            <strong>Executor, Conector, Consistente e Analítico</strong> — para cruzar sua forma natural de agir, resolver problemas e colaborar com a sua experiência anterior, guiando sua escolha de carreira em tecnologia com clareza.
                          </p>
                        </div>
                      </aside>

                      {/* Unified Editorial 3-Pillar Strip (Avoids Card-Sprawl) */}
                      <div className="glass rv overflow-hidden">
                        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[var(--line)]">
                          <div className="p-6 sm:p-7">
                            <div className="flex items-center justify-between mb-3">
                              <span className="mono text-xs font-semibold text-[var(--a1)] tabular-nums">
                                01.
                              </span>
                              <Layers className="w-4 h-4 text-[var(--a1)]" aria-hidden="true" />
                            </div>
                            <h3 className="font-semibold text-[var(--fg)] text-base mb-2">
                              Aproveite sua experiência
                            </h3>
                            <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed font-normal">
                              Convertemos habilidades de finanças, atendimento, vendas, saúde, direito ou design em diferenciais concretos para vagas tech.
                            </p>
                          </div>

                          <div className="p-6 sm:p-7">
                            <div className="flex items-center justify-between mb-3">
                              <span
                                className="mono text-xs font-semibold tabular-nums"
                                style={{ color: 'var(--S)' }}
                              >
                                02.
                              </span>
                              <Map className="w-4 h-4" style={{ color: 'var(--S)' }} aria-hidden="true" />
                            </div>
                            <h3 className="font-semibold text-[var(--fg)] text-base mb-2">
                              Portas de entrada claras
                            </h3>
                            <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed font-normal">
                              Compare áreas com e sem código obrigatório: UX/UI, Dados/BI, QA, Produto, Frontend, Backend, Cloud e Segurança.
                            </p>
                          </div>

                          <div className="p-6 sm:p-7">
                            <div className="flex items-center justify-between mb-3">
                              <span
                                className="mono text-xs font-semibold tabular-nums"
                                style={{ color: 'var(--I)' }}
                              >
                                03.
                              </span>
                              <FolderGit2 className="w-4 h-4" style={{ color: 'var(--I)' }} aria-hidden="true" />
                            </div>
                            <h3 className="font-semibold text-[var(--fg)] text-base mb-2">
                              Plano 30 dias + trilha prática
                            </h3>
                            <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed font-normal">
                              Receba seu 1º projeto de portfólio e trilha interativa conectada ao roadmap.sh para estudar com direção.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </section>

                  {/* COMPARATIVO DE SOFT SKILLS NO SQUAD ÁGIL (RADAR) */}
                  <SquadSoftSkillsRadar dominantProfile={currentResult?.dominant ?? null} />
                </div>
              )}
            </>
          )}

          {/* TAB: SIMULADOR & CARREIRAS */}
          {activeTab === 'transition' && (
            <TransitionExplorer
              userPct={currentResult?.pct || null}
              userName={userName}
              selectedBgId={selectedBgId}
              onSelectBgId={setSelectedBgId}
              onStartBeginnerQuiz={() => handleStartQuiz()}
              onSelectCareerForCoach={handleSelectCareerForCoach}
            />
          )}

          {/* TAB: RESULT REPORT */}
          {activeTab === 'result' && currentResult && (
            <ResultReport
              name={userName}
              dominant={currentResult.dominant}
              secondary={currentResult.secondary}
              dualCode={currentResult.dualCode}
              pct={currentResult.pct}
              selectedBgId={selectedBgId}
              onSelectBgId={setSelectedBgId}
              onRestart={() => handleStartQuiz()}
              onOpenAiCoach={() => setIsAiCoachOpen(true)}
              onOpenTransitionGuide={() => navigateToTab('transition')}
            />
          )}

          {/* TAB: HISTORY */}
          {activeTab === 'history' && (
            <HistoryComparison
              records={history}
              onDeleteRecord={handleDeleteHistory}
              onSelectRecord={handleSelectRecordFromHistory}
              onStartNewTest={() => handleStartQuiz()}
            />
          )}
        </Suspense>
      </main>

      {/* Global Footer */}
      <footer className="border-t border-[var(--line)] bg-[var(--card)] backdrop-blur-md py-8 mt-10 no-print relative z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center text-white shrink-0 shadow-sm"
              style={{
                background: 'linear-gradient(135deg, var(--a1), var(--a1-deep))',
              }}
            >
              <Route className="w-4 h-4" aria-hidden="true" />
            </div>
            <div>
              <p className="font-semibold text-xs sm:text-sm text-[var(--fg)]">
                Mapa Tech
              </p>
              <p className="text-xs text-[var(--muted)]">
                Motor baseado na metodologia de análise de perfil comportamental (Executor, Conector, Consistente e Analítico).
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs text-[var(--muted)]">
            <button
              type="button"
              onClick={() => navigateToTab('test')}
              className="hover:text-[var(--a1)] font-medium transition cursor-pointer"
            >
              Avaliação de Perfil
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => navigateToTab('transition')}
              className="hover:text-[var(--a1)] font-medium transition cursor-pointer"
            >
              Simulador &amp; Carreiras
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="hover:text-[var(--a1)] font-medium transition cursor-pointer"
            >
              Topo
            </button>
          </div>
        </div>
      </footer>

      {/* AI Coaching Modal */}
      {isAiCoachOpen && (
        <Suspense fallback={null}>
          <AiCoachModal
            isOpen={isAiCoachOpen}
            onClose={() => setIsAiCoachOpen(false)}
            userName={userName}
            dominant={currentResult?.dominant || 'D'}
            pct={currentResult?.pct || { D: 35, I: 25, S: 20, C: 20 }}
            currentCareers={currentResult ? PROFILES[currentResult.dominant].careers : []}
            initialTargetRole={selectedTargetRole}
            quizMode={quizMode}
          />
        </Suspense>
      )}
    </div>
  );
}
