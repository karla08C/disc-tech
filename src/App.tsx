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
import { burst, getDiscColor, useVisualEffects } from './utils/visualFx';
import {
  ArrowRight,
  SlidersHorizontal,
  CheckCircle2,
  Award,
  RotateCcw,
  Layers,
  Compass,
  FolderGit2,
  FileText,
} from 'lucide-react';

interface ArchetypePreview {
  letter: DiscLetter;
  title: string;
  shortLabel: string;
  subtitle: string;
  description: string;
  careersMatch: string[];
}

const LP_ARCHETYPES: ArchetypePreview[] = [
  {
    letter: 'D',
    title: 'O Impulsionador',
    shortLabel: 'Perfil Executor',
    subtitle: 'Perfil Executor · Ação & Resultado',
    description:
      'Vai direto ao ponto, toma decisões rápidas, destrava gargalos e transforma ideias em entregas reais.',
    careersMatch: ['Produto & Agilidade', 'Backend', 'Suporte & Cloud'],
  },
  {
    letter: 'I',
    title: 'O Articulador',
    shortLabel: 'Perfil Conector',
    subtitle: 'Perfil Conector · Pessoas & Visão',
    description:
      'Aproxima pessoas, traduz o que o cliente precisa, engaja equipes e cria pontes entre negócios e tecnologia.',
    careersMatch: ['UX / UI Design', 'Produto & Agilidade', 'Frontend'],
  },
  {
    letter: 'S',
    title: 'O Sustentador',
    shortLabel: 'Perfil Consistente',
    subtitle: 'Perfil Consistente · Ritmo & Estabilidade',
    description:
      'Mantém a operação rodando com estabilidade, calma e previsibilidade, sendo o alicerce confiável do time.',
    careersMatch: ['Suporte & Cloud', 'QA / Tester', 'Análise de Dados & BI'],
  },
  {
    letter: 'C',
    title: 'O Investigador',
    shortLabel: 'Perfil Analítico',
    subtitle: 'Perfil Analítico · Lógica & Qualidade',
    description:
      'Investiga detalhes, valida padrões com rigor e garante que dados, regras e sistemas funcionem sem falhas.',
    careersMatch: ['Análise de Dados & BI', 'Segurança & GRC', 'QA / Tester', 'Backend'],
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
      if (window.matchMedia('(prefers-color-scheme: dark)').matches) return 'dark';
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

  // Sync data-theme + Tailwind .dark class; follow OS theme unless manually chosen
  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.classList.toggle('dark', theme === 'dark');
      if (hasManualTheme) {
        document.documentElement.setAttribute('data-theme', theme);
      } else {
        document.documentElement.removeAttribute('data-theme');
      }
    }
    if (typeof window !== 'undefined' && hasManualTheme) {
      localStorage.setItem('disc_tech_theme', theme);
    }
  }, [theme, hasManualTheme]);

  useEffect(() => {
    if (typeof window === 'undefined' || hasManualTheme) return;
    const mql = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e: MediaQueryListEvent) => {
      setTheme(e.matches ? 'dark' : 'light');
    };
    mql.addEventListener('change', handleChange);
    return () => mql.removeEventListener('change', handleChange);
  }, [hasManualTheme]);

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
              {sharedBanner.dominant} — {PROFILES[sharedBanner.dominant]?.title}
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
              Fazer meu próprio teste DISC Tech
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
                  {/* HERO SECTION */}
                  <section id="topo" className="pt-10 pb-12 sm:pt-14 sm:pb-16">
                    <div className="max-w-6xl mx-auto px-4 sm:px-6">
                      <div className="max-w-3xl mx-auto text-center rv">
                        <div className="inline-flex items-center gap-2 mono text-xs text-[var(--a1)] font-medium mb-5">
                          <span>DISC Tech 2.0 · Inteligência Comportamental &amp; Transição para TI</span>
                        </div>

                        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[var(--fg)] leading-[1.15] mb-5 text-balance">
                          Encontre a porta de entrada certa para você na tecnologia —{' '}
                          <span className="bg-gradient-to-r from-[var(--a1)] to-[var(--a2)] bg-clip-text text-transparent">
                            sem precisar começar do zero.
                          </span>
                        </h1>

                        <p className="text-base sm:text-lg text-[var(--muted)] leading-relaxed mb-9 max-w-2xl mx-auto font-light">
                          Você não precisa virar programador(a) para construir uma carreira em TI. Em 3 minutos, cruzamos seu perfil DISC com a sua experiência atual para revelar suas áreas de maior vantagem competitiva, com plano semanal de 30 dias e 1º projeto de portfólio.
                        </p>
                      </div>

                      {/* Quick Start 2-Column Form Card */}
                      <div className="max-w-3xl mx-auto glass rv p-6 sm:p-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6 text-left">
                          <div>
                            <label
                              htmlFor="name-input"
                              className="block text-xs sm:text-sm font-semibold text-[var(--fg)] mb-2"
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
                              className="w-full px-4 py-3 text-sm rounded-xl border border-[var(--line)] bg-white/75 dark:bg-white/[0.05] text-[var(--fg)] placeholder:text-[var(--muted)]/70 focus:border-[var(--a1)] focus:outline-none focus:ring-2 focus:ring-[var(--a1)]/30 transition"
                            />
                          </div>

                          <div>
                            <label
                              htmlFor="bg-select"
                              className="block text-xs sm:text-sm font-semibold text-[var(--fg)] mb-2"
                            >
                              Qual é o seu ponto de partida hoje?
                            </label>
                            <select
                              id="bg-select"
                              value={selectedBgId}
                              onChange={(e) => setSelectedBgId(e.target.value)}
                              className="w-full px-4 py-3 text-sm rounded-xl border border-[var(--line)] bg-white/75 dark:bg-[#0f1128] text-[var(--fg)] focus:border-[var(--a1)] focus:outline-none focus:ring-2 focus:ring-[var(--a1)]/30 transition cursor-pointer"
                            >
                              {PREVIOUS_BACKGROUNDS.map((bg) => (
                                <option key={bg.id} value={bg.id}>
                                  {bg.label}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>

                        {/* Primary & Secondary Action Row */}
                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                          <button
                            type="button"
                            onClick={handleStartQuiz}
                            className="flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl btn-accent font-semibold text-sm sm:text-base cursor-pointer"
                          >
                            <span>
                              {currentResult
                                ? 'Refazer Avaliação DISC (3 min)'
                                : 'Fazer Avaliação DISC (3 min)'}
                            </span>
                            <ArrowRight className="w-4 h-4" aria-hidden="true" />
                          </button>

                          <button
                            type="button"
                            onClick={() => navigateToTab('transition')}
                            className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl border border-[var(--line)] bg-white/70 dark:bg-white/[0.04] hover:bg-white dark:hover:bg-white/[0.09] text-[var(--fg)] font-semibold text-sm transition-colors cursor-pointer"
                          >
                            <SlidersHorizontal className="w-4 h-4 text-[var(--a1)]" aria-hidden="true" />
                            <span>Ir para Simulador &amp; Carreiras</span>
                          </button>
                        </div>

                        {/* Trust Strip */}
                        <div className="mt-5 pt-4 border-t border-[var(--line)] flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-[var(--muted)]">
                          <span className="flex items-center gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--S)' }} aria-hidden="true" />
                            <span>20 situações cotidianas sem siglas técnicas</span>
                          </span>
                          <span className="flex items-center gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--S)' }} aria-hidden="true" />
                            <span>8 portas de entrada (com e sem código)</span>
                          </span>
                          <span className="flex items-center gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--S)' }} aria-hidden="true" />
                            <span>Roteiro semanal + 1º projeto prático</span>
                          </span>
                        </div>
                      </div>
                    </div>
                  </section>

                  {/* COMPLETED DIAGNOSIS BANNER ON LP */}
                  {currentResult && dominantArchetype && secondaryArchetype && (
                    <section id="resultado-disc-banner" className="max-w-6xl mx-auto px-4 sm:px-6 mb-12 rv">
                      <div
                        className="rounded-3xl p-6 sm:p-8 text-white shadow-xl border border-white/15"
                        style={{
                          background:
                            'linear-gradient(135deg, var(--a1) 0%, #2a3a9c 55%, #0d122b 100%)',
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
                              Perfil Dominante: {dominantArchetype.letter} · {dominantArchetype.title}{' '}
                              <span className="text-sm sm:text-base font-medium text-indigo-100">
                                ({dominantArchetype.shortLabel})
                              </span>
                            </h2>

                            <p className="text-indigo-100 text-sm sm:text-base leading-relaxed">
                              Com apoio secundário de{' '}
                              <strong className="text-white">
                                {secondaryArchetype.letter} · {secondaryArchetype.title} ({secondaryArchetype.shortLabel})
                              </strong>
                              . {dominantArchetype.description}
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

                          {/* Live D/I/S/C Distribution Card */}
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
                                    <span>
                                      <strong className="mono">{arq.letter}</strong> · {arq.title}
                                    </span>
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

                  {/* OS 4 ARQUÉTIPOS COMPORTAMENTAIS NA TECNOLOGIA + 3 PILARES */}
                  <section
                    id="arquetipos-disc"
                    className="py-12 sm:py-16 border-t border-[var(--line)]"
                  >
                    <div className="max-w-6xl mx-auto px-4 sm:px-6">
                      <div className="max-w-2xl mb-10 rv">
                        <span className="mono text-xs font-semibold uppercase tracking-wider text-[var(--a1)]">
                          Metodologia DISC Aplicada
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-bold text-[var(--fg)] mt-1.5 mb-3">
                          Os 4 Arquétipos Comportamentais na Tecnologia
                        </h2>
                        <p className="text-[var(--muted)] text-sm sm:text-base font-light">
                          Times de tecnologia de alta performance precisam de perfis complementares. Veja como cada traço comportamental se transforma em vantagem real no dia a dia de TI:
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
                        {LP_ARCHETYPES.map((arq) => {
                          const cssVar = `var(--${arq.letter})`;
                          const isDominant = currentResult?.dominant === arq.letter;

                          return (
                            <div
                              key={arq.letter}
                              onClick={(e) =>
                                burst(getDiscColor(arq.letter, theme), {
                                  x: e.clientX,
                                  y: e.clientY,
                                })
                              }
                              className="glass tilt rv p-6 flex flex-col justify-between cursor-pointer"
                              style={
                                isDominant
                                  ? {
                                      borderColor: `color-mix(in srgb, ${cssVar} 60%, transparent)`,
                                      boxShadow: `0 0 0 2px color-mix(in srgb, ${cssVar} 25%, transparent)`,
                                    }
                                  : undefined
                              }
                            >
                              <div>
                                <div className="flex items-center justify-between gap-2 mb-4">
                                  <span
                                    className="w-11 h-11 rounded-xl mono font-bold text-lg flex items-center justify-center border"
                                    style={{
                                      backgroundColor: `color-mix(in srgb, ${cssVar} 16%, transparent)`,
                                      color: cssVar,
                                      borderColor: `color-mix(in srgb, ${cssVar} 38%, transparent)`,
                                    }}
                                  >
                                    {arq.letter}
                                  </span>

                                  {isDominant && (
                                    <span
                                      className="mono text-[11px] font-semibold px-2.5 py-0.5 rounded-lg border"
                                      style={{
                                        backgroundColor: `color-mix(in srgb, ${cssVar} 14%, transparent)`,
                                        color: cssVar,
                                        borderColor: `color-mix(in srgb, ${cssVar} 32%, transparent)`,
                                      }}
                                    >
                                      Seu Perfil
                                    </span>
                                  )}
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
                                <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed font-light mb-4">
                                  {arq.description}
                                </p>
                              </div>

                              <div className="pt-4 border-t border-[var(--line)]">
                                <span className="block mono text-[10px] font-semibold uppercase tracking-wider text-[var(--muted)] mb-2">
                                  Alta afinidade com:
                                </span>
                                <div className="flex flex-wrap gap-1.5">
                                  {arq.careersMatch.map((career) => (
                                    <span
                                      key={career}
                                      className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-white/70 dark:bg-white/[0.06] border border-[var(--line)] text-[var(--fg)]"
                                    >
                                      {career}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      {/* 3 Pilares de Proposta de Valor */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 rv">
                        <div className="glass p-6">
                          <div
                            className="w-10 h-10 rounded-xl flex items-center justify-center mb-3.5 border"
                            style={{
                              backgroundColor: 'rgba(var(--pc), 0.12)',
                              color: 'var(--a1)',
                              borderColor: 'rgba(var(--pc), 0.28)',
                            }}
                          >
                            <Layers className="w-5 h-5" aria-hidden="true" />
                          </div>
                          <h3 className="font-semibold text-[var(--fg)] text-base mb-1.5">
                            Aproveite sua Experiência
                          </h3>
                          <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed font-light">
                            Convertemos habilidades de finanças, atendimento, vendas, saúde, direito ou design em diferenciais reais para vagas tech.
                          </p>
                        </div>

                        <div className="glass p-6">
                          <div
                            className="w-10 h-10 rounded-xl flex items-center justify-center mb-3.5 border"
                            style={{
                              backgroundColor: 'color-mix(in srgb, var(--S) 14%, transparent)',
                              color: 'var(--S)',
                              borderColor: 'color-mix(in srgb, var(--S) 30%, transparent)',
                            }}
                          >
                            <Compass className="w-5 h-5" aria-hidden="true" />
                          </div>
                          <h3 className="font-semibold text-[var(--fg)] text-base mb-1.5">
                            Portas de Entrada Claras
                          </h3>
                          <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed font-light">
                            Compare áreas com e sem código obrigatório (UX/UI, Dados/BI, QA, Produto, Frontend, Backend, Cloud e Segurança).
                          </p>
                        </div>

                        <div className="glass p-6">
                          <div
                            className="w-10 h-10 rounded-xl flex items-center justify-center mb-3.5 border"
                            style={{
                              backgroundColor: 'color-mix(in srgb, var(--I) 14%, transparent)',
                              color: 'var(--I)',
                              borderColor: 'color-mix(in srgb, var(--I) 30%, transparent)',
                            }}
                          >
                            <FolderGit2 className="w-5 h-5" aria-hidden="true" />
                          </div>
                          <h3 className="font-semibold text-[var(--fg)] text-base mb-1.5">
                            Plano 30 Dias + Roadmap
                          </h3>
                          <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed font-light">
                            Receba seu 1º projeto de portfólio e trilha interativa conectada ao roadmap.sh para estudar com foco.
                          </p>
                        </div>
                      </div>
                    </div>
                  </section>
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
              className="w-8 h-8 rounded-lg flex items-center justify-center text-white shrink-0"
              style={{ background: 'linear-gradient(135deg, var(--a1), var(--a2))' }}
            >
              <Compass className="w-4 h-4" aria-hidden="true" />
            </div>
            <div>
              <p className="font-semibold text-xs sm:text-sm text-[var(--fg)]">
                DISC Tech 2.0 · Inteligência Comportamental &amp; Transição para TI
              </p>
              <p className="text-xs text-[var(--muted)]">
                Metodologia DISC adaptada para iniciantes e profissionais em migração de carreira.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs text-[var(--muted)]">
            <button
              type="button"
              onClick={() => navigateToTab('test')}
              className="hover:text-[var(--a1)] font-medium transition cursor-pointer"
            >
              Avaliação DISC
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
