import React, { useMemo, useState } from 'react';
import {
  Route,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  AlertCircle,
  BrainCircuit,
  RotateCcw,
  BookOpen,
  Layers,
  Code2,
  Database,
  Users,
  ExternalLink,
  ArrowUpRight,
  Clock,
  SlidersHorizontal,
  TrendingUp,
  Lightbulb,
  Check,
  Copy,
  FolderGit2,
} from 'lucide-react';
import { ROADMAP_SH_DESIGN_HUB_URL } from '../data/roadmapData';
import { DiscLetter, DiscPercentages, EntryTechArea } from '../types/disc';
import { PREVIOUS_BACKGROUNDS, ENTRY_TECH_AREAS } from '../data/transitionData';
import { PROFILES } from '../data/discData';

interface TransitionExplorerProps {
  userPct?: DiscPercentages | null;
  userName?: string;
  selectedBgId?: string;
  onSelectBgId?: (id: string) => void;
  onStartBeginnerQuiz: () => void;
  onSelectCareerForCoach?: (careerTitle: string) => void;
}

type FocusChoice = 'visual' | 'data' | 'logic' | 'people' | null;
type CodeComfort = 'no-code' | 'low-code' | 'code' | null;
type CodeFilter = 'all' | 'no-code' | 'low-code' | 'code';

const BG_ASSET_TITLES: Record<string, string> = {
  'first-job': 'Fluência digital nativa e mente aberta sem vícios operacionais',
  'admin-finance': 'Rigor analítico, leitura de regras, planilhas e controle de riscos',
  'sales-marketing': 'Leitura de público, funil de conversão, empatia e storytelling',
  'support-hr': 'Escuta ativa, didática, resolução de conflitos e foco humano',
  'operations-eng': 'Visão sistêmica, diagnóstico de causa raiz e resiliência sob pressão',
  'design-arts': 'Hierarquia visual, ergonomia, prototipação e sensibilidade estética',
};

export const TransitionExplorer: React.FC<TransitionExplorerProps> = ({
  userPct,
  userName,
  selectedBgId: controlledBgId,
  onSelectBgId,
  onStartBeginnerQuiz,
  onSelectCareerForCoach,
}) => {
  const [internalBgId, setInternalBgId] = useState<string>('first-job');
  const selectedBgId = controlledBgId ?? internalBgId;
  const setSelectedBgId = (id: string) => {
    setInternalBgId(id);
    onSelectBgId?.(id);
  };
  const [preferredFocus, setPreferredFocus] = useState<FocusChoice>(null);
  const [codeComfort, setCodeComfort] = useState<CodeComfort>(null);
  const [problemStyle, setProblemStyle] = useState<FocusChoice>(null);
  const [codeFilter, setCodeFilter] = useState<CodeFilter>('all');
  const [expandedAreaId, setExpandedAreaId] = useState<string | null>('data-analytics');
  const [copiedAreaId, setCopiedAreaId] = useState<string | null>(null);

  const selectedBg = useMemo(
    () => PREVIOUS_BACKGROUNDS.find((b) => b.id === selectedBgId) || PREVIOUS_BACKGROUNDS[0],
    [selectedBgId]
  );

  const dominantLetter = useMemo<DiscLetter | null>(() => {
    if (!userPct) return null;
    return (['D', 'I', 'S', 'C'] as DiscLetter[]).reduce((a, b) =>
      userPct[a] >= userPct[b] ? a : b
    );
  }, [userPct]);

  const rankedAreas = useMemo(() => {
    const scored = ENTRY_TECH_AREAS.map((area) => {
      let score = 60;
      const reasons: string[] = [];

      if (userPct) {
        const dDiff = Math.abs(userPct.D - area.weights.D * 100);
        const iDiff = Math.abs(userPct.I - area.weights.I * 100);
        const sDiff = Math.abs(userPct.S - area.weights.S * 100);
        const cDiff = Math.abs(userPct.C - area.weights.C * 100);
        const totalDiff = dDiff + iDiff + sDiff + cDiff;
        const discScore = Math.max(45, Math.min(96, Math.round(100 - totalDiff * 0.42)));
        score = Math.round(discScore * 0.6 + 22);
        if (dominantLetter && (area.primaryDisc === dominantLetter || area.secondaryDisc === dominantLetter)) {
          reasons.push(`Alinhada ao seu perfil ${PROFILES[dominantLetter].title}`);
        }
      }

      if (selectedBg.recommendedAreaIds.includes(area.id)) {
        score += 14;
        reasons.push('Aproveita sua experiência anterior');
      }

      if (preferredFocus) {
        if (area.affinityFocus === preferredFocus) {
          score += 12;
          reasons.push('Combina com sua preferência de rotina');
        } else {
          score -= 4;
        }
      }

      if (problemStyle) {
        if (area.affinityFocus === problemStyle) {
          score += 8;
        }
      }

      if (codeComfort) {
        if (area.codeLevel === codeComfort) {
          score += 12;
          reasons.push(`Nível de código compatível (${area.codeLevelLabel})`);
        } else if (codeComfort === 'no-code' && area.codeLevel === 'code') {
          score -= 14;
        } else if (codeComfort === 'code' && area.codeLevel === 'no-code') {
          score -= 6;
        }
      }

      const finalScore = Math.max(42, Math.min(99, score));
      return {
        ...area,
        matchScore: finalScore,
        matchReasons: reasons,
      };
    });

    return scored
      .filter((a) => codeFilter === 'all' || a.codeLevel === codeFilter)
      .sort((a, b) => b.matchScore - a.matchScore);
  }, [userPct, dominantLetter, selectedBg, preferredFocus, problemStyle, codeComfort, codeFilter]);

  const handleResetTriage = () => {
    setPreferredFocus(null);
    setCodeComfort(null);
    setProblemStyle(null);
    setCodeFilter('all');
  };

  const hasTriageInput = Boolean(preferredFocus || codeComfort || problemStyle);

  const handleCopyAreaPlan = async (area: EntryTechArea & { matchScore: number }) => {
    const greeting = userName?.trim()
      ? `Plano de Transição para ${userName.trim()}`
      : 'Meu Plano de Transição Mapa Tech';
    const text = [
      `${greeting} — ${area.title}`,
      `Compatibilidade estimada: ${area.matchScore}% | Faixa inicial: ${area.salaryEntryRange}`,
      `Ponto de partida: ${selectedBg.label}`,
      '',
      'ROTEIRO PRÁTICO DE 30 DIAS:',
      ...area.first30Days.map((s) => `- ${s.week}: ${s.focus}`),
      '',
      `FERRAMENTAS GRATUITAS: ${area.freeTools.join(', ')}`,
      `VAGAS PARA BUSCAR: ${area.entryRoles.join(', ')}`,
      `1º PROJETO DE PORTFÓLIO: ${area.starterProject}`,
      area.roadmapUrl ? `TRILHA OFICIAL: ${area.roadmapUrl}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopiedAreaId(area.id);
      setTimeout(() => setCopiedAreaId(null), 2400);
    } catch {
      // ignore clipboard restriction
    }
  };

  const getCodeIcon = (level: EntryTechArea['codeLevel']) => {
    if (level === 'code') return <Code2 className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0" />;
    if (level === 'low-code') return <Database className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />;
    return <Users className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />;
  };

  const noCodeCount = ENTRY_TECH_AREAS.filter((a) => a.codeLevel === 'no-code').length;
  const lowCodeCount = ENTRY_TECH_AREAS.filter((a) => a.codeLevel === 'low-code').length;
  const codeCount = ENTRY_TECH_AREAS.filter((a) => a.codeLevel === 'code').length;

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Header Row */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 rv">
        <div className="space-y-2.5 max-w-2xl">
          <div className="inline-flex items-center gap-2 mono text-xs text-[var(--a1)] font-semibold">
            <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Simulador de Transição em Tempo Real</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-bold text-[var(--fg)] tracking-tight text-balance">
            Explore e compare portas de entrada em TI
          </h1>

          <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed font-light">
            Selecione de onde você vem, ajuste 3 preferências simples e compare as 8 áreas de entrada — com roteiro prático de 30 dias, evolução na carreira e trilhas no{' '}
            <a
              href={ROADMAP_SH_DESIGN_HUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[var(--a1)] hover:underline font-medium"
            >
              roadmap.sh
              <ExternalLink className="w-3 h-3" />
            </a>
            .
          </p>
        </div>

        {/* Status / Quiz Shortcut */}
        {userPct && dominantLetter ? (
          <div
            className="flex items-center gap-3 px-4 py-3 rounded-2xl text-white shadow-md shrink-0 self-start lg:self-auto"
            style={{ background: 'linear-gradient(135deg, var(--a1), var(--a2))' }}
          >
            <div>
              <span className="block mono text-[10px] uppercase tracking-wider font-bold text-white/85">
                Perfil Comportamental Ativo
              </span>
              <span className="text-xs sm:text-sm font-bold">
                {userName ? `${userName} · ` : ''}
                {PROFILES[dominantLetter].title}
              </span>
            </div>
            <button
              type="button"
              onClick={onStartBeginnerQuiz}
              title="Refazer avaliação de perfil"
              aria-label="Refazer avaliação de perfil"
              className="p-2 rounded-xl bg-white/15 hover:bg-white/25 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={onStartBeginnerQuiz}
            className="self-start lg:self-auto inline-flex items-center gap-2 px-4 py-3 rounded-xl glass text-xs sm:text-sm font-semibold text-[var(--a1)] hover:border-[var(--a1)] transition cursor-pointer"
          >
            <Route className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Quer recomendações ainda mais precisas? Fazer Avaliação de Perfil</span>
          </button>
        )}
      </div>

      {/* PASSO 01 · SEU PONTO DE PARTIDA (FULL-WIDTH WITH CAREER TRANSLATION MATRIX) */}
      <section className="glass rv p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-3">
          <span
            className="w-8 h-8 rounded-lg mono text-white font-bold text-xs flex items-center justify-center shrink-0"
            style={{ background: 'linear-gradient(135deg, var(--a1), var(--a2))' }}
          >
            01
          </span>
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-[var(--fg)]">
              Seu Ponto de Partida (Bagagem Anterior)
            </h2>
            <p className="text-xs sm:text-sm text-[var(--muted)]">
              Selecione sua experiência atual para traduzirmos o que você já sabe para o mercado de tecnologia.
            </p>
          </div>
        </div>

        {/* 6 Origins Grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
          role="group"
          aria-label="Selecionar experiência anterior"
        >
          {PREVIOUS_BACKGROUNDS.map((bg) => {
            const active = bg.id === selectedBgId;
            return (
              <button
                key={bg.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedBgId(bg.id)}
                className={`text-left p-4 rounded-xl border transition-all cursor-pointer ${
                  active
                    ? 'bg-indigo-50/80 dark:bg-indigo-950/40 border-[var(--a1)] ring-1 ring-[var(--a1)] text-[var(--fg)]'
                    : 'bg-white/60 dark:bg-white/[0.03] border-[var(--line)] text-[var(--fg)] hover:border-[var(--a1)]/50'
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-1">
                  <span className="font-semibold text-xs sm:text-sm leading-snug">{bg.label}</span>
                  <div
                    className={`w-4 h-4 rounded-full border shrink-0 mt-0.5 flex items-center justify-center ${
                      active
                        ? 'border-[var(--a1)] bg-[var(--a1)]'
                        : 'border-slate-400 dark:border-slate-600'
                    }`}
                  >
                    {active && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                  </div>
                </div>
                <p className="text-[11px] text-[var(--muted)] line-clamp-2">{bg.examples}</p>
              </button>
            );
          })}
        </div>

        {/* Matriz de Tradução de Carreira */}
        <div
          className="rounded-2xl text-white p-5 sm:p-6 border border-white/15"
          style={{
            background: 'linear-gradient(135deg, #14162b 0%, #24215c 60%, #0f172a 100%)',
          }}
        >
          <div className="flex flex-col lg:flex-row gap-6 justify-between">
            <div className="space-y-3 flex-1">
              <div className="inline-flex items-center gap-2 mono text-xs font-semibold uppercase tracking-wider text-indigo-300">
                <TrendingUp className="w-4 h-4" aria-hidden="true" />
                <span>Matriz de Tradução de Carreira · Seu Ativo Principal</span>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-white">
                {BG_ASSET_TITLES[selectedBg.id] || selectedBg.label}
              </h3>
              <ul className="space-y-2">
                {selectedBg.transferableSkills.map((skill, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:w-80 bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/15 flex flex-col justify-center">
              <div className="flex items-center gap-2 text-amber-300 font-semibold mono text-[11px] uppercase tracking-wider mb-1.5">
                <Lightbulb className="w-4 h-4" aria-hidden="true" />
                <span>Dica Prática de Transição (60 dias)</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-100 leading-relaxed">
                {selectedBg.transitionTip}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PASSO 02 · TRIAGEM RÁPIDA DE AFINIDADE (3-COLUMN HORIZONTAL GRID) */}
      <section className="glass rv p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span
              className="w-8 h-8 rounded-lg mono text-white font-bold text-xs flex items-center justify-center shrink-0"
              style={{ background: 'linear-gradient(135deg, var(--a1), var(--a2))' }}
            >
              02
            </span>
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-[var(--fg)]">
                Triagem Rápida de Afinidade
              </h2>
              <p className="text-xs sm:text-sm text-[var(--muted)]">
                Ajuste as 3 preferências abaixo para recalcular o índice de compatibilidade das áreas em tempo real.
              </p>
            </div>
          </div>

          {hasTriageInput && (
            <button
              type="button"
              onClick={handleResetTriage}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-[var(--muted)] hover:text-[var(--fg)] bg-white/60 dark:bg-white/5 border border-[var(--line)] transition cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Limpar filtros
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Q1 */}
          <div className="space-y-2.5">
            <span className="block text-xs sm:text-sm font-semibold text-[var(--fg)]">
              1. Com o que você prefere lidar na maior parte do dia?
            </span>
            <div className="space-y-2" role="group" aria-label="Com o que você prefere lidar na maior parte do dia?">
              {[
                { id: 'visual', label: 'Telas, visual e experiência' },
                { id: 'data', label: 'Números, planilhas e padrões' },
                { id: 'logic', label: 'Lógica, regras e testar falhas' },
                { id: 'people', label: 'Pessoas, negócios e organização' },
              ].map((opt) => {
                const active = preferredFocus === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setPreferredFocus(active ? null : (opt.id as FocusChoice))}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium border transition-all cursor-pointer flex items-center justify-between gap-2 ${
                      active
                        ? 'btn-accent'
                        : 'bg-white/60 dark:bg-white/[0.04] text-[var(--fg)] border-[var(--line)] hover:border-[var(--a1)]/50'
                    }`}
                  >
                    <span>{opt.label}</span>
                    {active && <Check className="w-4 h-4 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Q2 */}
          <div className="space-y-2.5">
            <span className="block text-xs sm:text-sm font-semibold text-[var(--fg)]">
              2. Qual a sua vontade em relação a programar código?
            </span>
            <div className="space-y-2" role="group" aria-label="Qual a sua vontade em relação a programar código?">
              {[
                { id: 'no-code', label: 'Prefiro pouco ou nenhum código' },
                { id: 'low-code', label: 'Topo lógica simples e consultas' },
                { id: 'code', label: 'Quero programar código todo dia' },
              ].map((opt) => {
                const active = codeComfort === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setCodeComfort(active ? null : (opt.id as CodeComfort))}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium border transition-all cursor-pointer flex items-center justify-between gap-2 ${
                      active
                        ? 'btn-accent'
                        : 'bg-white/60 dark:bg-white/[0.04] text-[var(--fg)] border-[var(--line)] hover:border-[var(--a1)]/50'
                    }`}
                  >
                    <span>{opt.label}</span>
                    {active && <Check className="w-4 h-4 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Q3 */}
          <div className="space-y-2.5">
            <span className="block text-xs sm:text-sm font-semibold text-[var(--fg)]">
              3. O que te dá mais satisfação ao concluir uma tarefa?
            </span>
            <div className="space-y-2" role="group" aria-label="O que te dá mais satisfação ao concluir uma tarefa?">
              {[
                { id: 'visual', label: 'Ver algo bonito funcionando na tela' },
                { id: 'logic', label: 'Descobrir um erro antes do usuário' },
                { id: 'data', label: 'Encontrar uma resposta nos dados' },
                { id: 'people', label: 'Destravar alguém ou organizar o time' },
              ].map((opt) => {
                const active = problemStyle === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setProblemStyle(active ? null : (opt.id as FocusChoice))}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium border transition-all cursor-pointer flex items-center justify-between gap-2 ${
                      active
                        ? 'btn-accent'
                        : 'bg-white/60 dark:bg-white/[0.04] text-[var(--fg)] border-[var(--line)] hover:border-[var(--a1)]/50'
                    }`}
                  >
                    <span>{opt.label}</span>
                    {active && <Check className="w-4 h-4 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* PASSO 03 · CARREIRAS TECH RECOMENDADAS */}
      <section className="space-y-5">
        <div className="flex items-center gap-3">
          <span
            className="w-8 h-8 rounded-lg mono text-white font-bold text-xs flex items-center justify-center shrink-0"
            style={{ background: 'linear-gradient(135deg, var(--a1), var(--a2))' }}
          >
            03
          </span>
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-[var(--fg)]">
              Carreiras Tech Recomendadas {userName?.trim() ? `para ${userName.trim()}` : 'para Você'}
            </h2>
            <p className="text-xs sm:text-sm text-[var(--muted)]">
              Portas de entrada ordenadas pela sua bagagem anterior{userPct ? ', seu perfil comportamental' : ''} e suas preferências acima · Faixas iniciais referenciais CLT Brasil.
            </p>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="group"
          aria-label="Filtrar áreas por nível de programação"
          className="flex flex-wrap items-center gap-2"
        >
          {[
            { id: 'all', label: `Todas as Áreas (${ENTRY_TECH_AREAS.length})` },
            { id: 'no-code', label: `Sem Código · Negócios & Experiência (${noCodeCount})` },
            { id: 'low-code', label: `Dados, Regras & Qualidade (${lowCodeCount})` },
            { id: 'code', label: `Código & Infraestrutura (${codeCount})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              aria-pressed={codeFilter === tab.id}
              onClick={() => setCodeFilter(tab.id as CodeFilter)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer ${
                codeFilter === tab.id
                  ? 'btn-accent'
                  : 'glass text-[var(--muted)] hover:text-[var(--fg)]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Areas List */}
        {rankedAreas.length === 0 ? (
          <div className="glass p-8 text-center space-y-3">
            <p className="text-sm text-[var(--fg)]">
              Nenhuma área encontrada para este filtro específico.
            </p>
            <button
              type="button"
              onClick={() => setCodeFilter('all')}
              className="btn-accent px-4 py-2 rounded-xl text-xs font-semibold transition cursor-pointer"
            >
              Mostrar todas as áreas
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5">
            {rankedAreas.map((area, index) => {
              const isExpanded = expandedAreaId === area.id;
              const isTopMatch = index === 0 && codeFilter === 'all';

              return (
                <article
                  key={area.id}
                  className="glass transition-all overflow-hidden"
                  style={
                    isTopMatch || isExpanded
                      ? { borderColor: 'rgba(var(--pc), 0.55)' }
                      : undefined
                  }
                >
                  <div className="p-6">
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                      <div className="space-y-2 flex-1">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--muted)]">
                          <span className="mono tabular-nums text-[var(--fg)] font-semibold">
                            0{index + 1}.
                          </span>
                          <span>{area.entryCurve}</span>
                          <span aria-hidden="true">·</span>
                          <span>{area.codeLevelLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="w-3 h-3" aria-hidden="true" />
                            1º projeto em {area.timeToFirstProject}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="mono tabular-nums text-emerald-700 dark:text-emerald-400 font-semibold">
                            Inicial: {area.salaryEntryRange}
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="text-lg sm:text-xl font-bold text-[var(--fg)] flex items-center gap-2.5">
                            {getCodeIcon(area.codeLevel)}
                            <span>{area.title}</span>
                          </h3>
                          {isTopMatch && (
                            <span className="mono text-[11px] font-semibold px-2.5 py-0.5 rounded-lg btn-accent">
                              #1 Maior Match
                            </span>
                          )}
                        </div>

                        <p className="text-sm text-[var(--muted)] leading-relaxed max-w-3xl font-light">
                          {area.summary}
                        </p>

                        <p className="text-xs text-[var(--muted)] leading-relaxed flex items-start gap-1.5">
                          <ArrowUpRight className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                          <span>
                            <strong className="font-semibold text-[var(--fg)]">Evolução na carreira:</strong>{' '}
                            {area.careerProgression}
                          </span>
                        </p>

                        {area.matchReasons.length > 0 && (
                          <div className="text-xs text-[var(--a1)] pt-1 font-medium">
                            Por que aparece no topo: {area.matchReasons.join(' · ')}
                          </div>
                        )}
                      </div>

                      <div className="flex md:flex-col items-center md:items-end justify-between gap-3 shrink-0">
                        <div className="text-right">
                          <div className="text-[11px] mono uppercase tracking-wider text-[var(--muted)]">
                            Compatibilidade
                          </div>
                          <div className="text-2xl font-bold mono tabular-nums text-[var(--a1)]">
                            {area.matchScore}%
                          </div>
                        </div>

                        <button
                          type="button"
                          aria-expanded={isExpanded}
                          onClick={() => setExpandedAreaId(isExpanded ? null : area.id)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-white/70 dark:bg-white/[0.06] hover:bg-white dark:hover:bg-white/[0.12] text-[var(--fg)] border border-[var(--line)] transition cursor-pointer whitespace-nowrap shrink-0"
                        >
                          {isExpanded ? (
                            <>
                              Ocultar roteiro
                              <ChevronUp className="w-3.5 h-3.5" />
                            </>
                          ) : (
                            <>
                              Ver roteiro 30 dias e 1º projeto
                              <ChevronDown className="w-3.5 h-3.5" />
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="px-6 pb-6 pt-5 border-t border-[var(--line)] bg-white/40 dark:bg-black/20 space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="md:col-span-2 space-y-4">
                          <div>
                            <div className="text-xs font-semibold text-[var(--fg)] mb-1.5 flex items-center gap-1.5">
                              <Layers className="w-3.5 h-3.5 text-[var(--a1)]" />
                              O que você faz na prática no dia a dia
                            </div>
                            <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed font-light">
                              {area.dayToDay}
                            </p>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                            <div className="space-y-2">
                              <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                                Você vai se identificar se:
                              </div>
                              <ul className="space-y-1.5 text-xs text-[var(--muted)]">
                                {area.likeIf.map((item, i) => (
                                  <li key={i} className="flex items-start gap-2">
                                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="space-y-2">
                              <div className="text-xs font-semibold text-amber-700 dark:text-amber-400">
                                Fique atento se:
                              </div>
                              <ul className="space-y-1.5 text-xs text-[var(--muted)]">
                                {area.avoidIf.map((item, i) => (
                                  <li key={i} className="flex items-start gap-2">
                                    <AlertCircle className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-4 border-t md:border-t-0 md:border-l border-[var(--line)] pt-4 md:pt-0 md:pl-6">
                          <div>
                            <div className="text-xs font-semibold text-[var(--fg)] mb-1.5">
                              Nomes das vagas no LinkedIn
                            </div>
                            <ul className="space-y-1 text-xs text-[var(--muted)]">
                              {area.entryRoles.map((role, rIdx) => (
                                <li key={rIdx}>· {role}</li>
                              ))}
                            </ul>
                          </div>

                          <div>
                            <div className="text-xs font-semibold text-[var(--fg)] mb-1.5">
                              Ferramentas gratuitas para testar
                            </div>
                            <div className="text-xs text-[var(--muted)] leading-relaxed">
                              {area.freeTools.join(' · ')}
                            </div>
                          </div>

                          <div>
                            <div className="text-xs font-semibold text-[var(--fg)] mb-1">
                              Perfil comportamental típico na área
                            </div>
                            <div className="text-xs mono tabular-nums text-[var(--muted)]">
                              Exec:{Math.round(area.weights.D * 100)}% · Cone:{Math.round(area.weights.I * 100)}% · Cons:{Math.round(area.weights.S * 100)}% · Anal:{Math.round(area.weights.C * 100)}%
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* 30-Day Step-by-Step Roadmap */}
                      <div className="pt-5 border-t border-[var(--line)] space-y-3">
                        <div className="flex items-center gap-2 text-xs font-semibold text-[var(--fg)]">
                          <BookOpen className="w-4 h-4 text-[var(--a1)]" />
                          Plano prático dos seus primeiros 30 dias (passo a passo)
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                          {area.first30Days.map((step, sIdx) => (
                            <div
                              key={sIdx}
                              className="p-3.5 rounded-xl bg-white/70 dark:bg-white/[0.04] border border-[var(--line)] space-y-1.5"
                            >
                              <div className="text-xs mono font-semibold text-[var(--a1)]">
                                {step.week}
                              </div>
                              <p className="text-xs text-[var(--muted)] leading-relaxed">
                                {step.focus}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Starter Portfolio Project & Action Row */}
                      <div className="rounded-xl p-4 border space-y-1.5" style={{ backgroundColor: 'color-mix(in srgb, var(--S) 10%, transparent)', borderColor: 'color-mix(in srgb, var(--S) 32%, transparent)' }}>
                        <div className="flex items-center gap-2 text-xs font-semibold" style={{ color: 'var(--S)' }}>
                          <FolderGit2 className="w-4 h-4" aria-hidden="true" />
                          <span>Desafio de Portfólio · Seu 1º Projeto Prático</span>
                        </div>
                        <p className="text-xs sm:text-sm text-[var(--fg)] leading-relaxed">
                          {area.starterProject}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        {area.roadmapUrl && (
                          <a
                            href={area.roadmapUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-accent inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition whitespace-nowrap"
                          >
                            <span>{area.roadmapLabel || 'Abrir Trilha Oficial no roadmap.sh'}</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}

                        {onSelectCareerForCoach && (
                          <button
                            type="button"
                            onClick={() =>
                              onSelectCareerForCoach(`${area.title} (Iniciante / Transição de ${selectedBg.label})`)
                            }
                            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/70 dark:bg-white/[0.06] hover:bg-white dark:hover:bg-white/[0.12] border border-[var(--line)] text-[var(--fg)] text-xs font-semibold transition cursor-pointer whitespace-nowrap"
                          >
                            <BrainCircuit className="w-4 h-4 text-[var(--a1)]" />
                            Gerar Plano de 90 Dias
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => handleCopyAreaPlan(area)}
                          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/70 dark:bg-white/[0.06] hover:bg-white dark:hover:bg-white/[0.12] border border-[var(--line)] text-[var(--fg)] text-xs font-semibold transition cursor-pointer whitespace-nowrap"
                        >
                          {copiedAreaId === area.id ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                              <span className="text-emerald-700 dark:text-emerald-400">Plano Copiado</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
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
        )}
      </section>
    </div>
  );
};
