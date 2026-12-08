import React, { useState, useMemo, useEffect } from 'react';
import {
  Zap,
  Users,
  ShieldCheck,
  Search,
  Eye,
  EyeOff,
  RotateCcw,
  ArrowUpRight,
  type LucideIcon,
} from 'lucide-react';
import { DiscLetter } from '../types/disc';

type SoftSkillKey =
  | 'decisao'
  | 'iniciativa'
  | 'comunicacao'
  | 'colaboracao'
  | 'qualidade'
  | 'analise';

interface SoftSkillAxis {
  key: SoftSkillKey;
  label: string;
  shortLabelLine1: string;
  shortLabelLine2?: string;
  angle: number;
  sprintMeaning: string;
}

interface SquadProfileData {
  letter: DiscLetter;
  name: string;
  squadRole: string;
  cssVar: string;
  Icon: LucideIcon;
  scores: Record<SoftSkillKey, number>;
  ceremonySpotlight: string;
  squadContribution: string;
  imbalanceRisk: string;
  complementary: DiscLetter[];
  sprintStage: {
    step: string;
    title: string;
    summary: string;
  };
}

const SOFT_SKILL_AXES: SoftSkillAxis[] = [
  {
    key: 'decisao',
    label: 'Decisão & Priorização',
    shortLabelLine1: 'Decisão &',
    shortLabelLine2: 'Priorização',
    angle: -Math.PI / 2,
    sprintMeaning:
      'Definir o que entra na sprint, cortar escopo secundário e destravar escolhas quando o time empaca.',
  },
  {
    key: 'iniciativa',
    label: 'Adaptação & Iniciativa',
    shortLabelLine1: 'Adaptação &',
    shortLabelLine2: 'Iniciativa',
    angle: -Math.PI / 6,
    sprintMeaning:
      'Reagir rápido a mudanças de prioridade e puxar problemas abertos sem esperar roteiro pronto.',
  },
  {
    key: 'comunicacao',
    label: 'Comunicação & Alinhamento',
    shortLabelLine1: 'Comunicação &',
    shortLabelLine2: 'Alinhamento',
    angle: Math.PI / 6,
    sprintMeaning:
      'Traduzir dores do usuário para o squad, alinhar expectativas com stakeholders e conduzir demos claras.',
  },
  {
    key: 'colaboracao',
    label: 'Colaboração & Ritmo',
    shortLabelLine1: 'Colaboração',
    shortLabelLine2: '& Ritmo',
    angle: Math.PI / 2,
    sprintMeaning:
      'Sustentar entregas previsíveis, fortalecer o pareamento e manter segurança psicológica na equipe.',
  },
  {
    key: 'qualidade',
    label: 'Rigor & Qualidade',
    shortLabelLine1: 'Rigor &',
    shortLabelLine2: 'Qualidade',
    angle: (5 * Math.PI) / 6,
    sprintMeaning:
      'Revisar critérios de aceite, antecipar casos de borda e proteger o produto contra retrabalho e bugs.',
  },
  {
    key: 'analise',
    label: 'Análise Crítica',
    shortLabelLine1: 'Análise',
    shortLabelLine2: 'Crítica',
    angle: (-5 * Math.PI) / 6,
    sprintMeaning:
      'Investigar causas-raiz de incidentes, validar hipóteses com dados reais e estruturar soluções duráveis.',
  },
];

const SQUAD_PROFILES: SquadProfileData[] = [
  {
    letter: 'D',
    name: 'Executor',
    squadRole: 'Destravador de Entregas',
    cssVar: 'var(--D)',
    Icon: Zap,
    scores: {
      decisao: 95,
      iniciativa: 94,
      comunicacao: 68,
      colaboracao: 56,
      qualidade: 64,
      analise: 74,
    },
    ceremonySpotlight: 'Planning & Daily — corta ruído, prioriza o essencial e tira impedimentos da frente.',
    squadContribution:
      'Transforma metas abstratas em entregas concluídas dentro do prazo da sprint, evitando que o squad perca dias em discussões circulares.',
    imbalanceRisk:
      'Sem contrapeso analítico ou consistente, pode acelerar entregas pulando testes, validações ou alinhamento com o restante do time.',
    complementary: ['C', 'S'],
    sprintStage: {
      step: '03.',
      title: 'Planning & Execução',
      summary: 'Prioriza o backlog, assume gargalos críticos e garante que a entrega saia do papel.',
    },
  },
  {
    letter: 'I',
    name: 'Conector',
    squadRole: 'Articulador do Produto',
    cssVar: 'var(--I)',
    Icon: Users,
    scores: {
      decisao: 72,
      iniciativa: 86,
      comunicacao: 96,
      colaboracao: 88,
      qualidade: 54,
      analise: 60,
    },
    ceremonySpotlight: 'Discovery, Review & Demo — engaja stakeholders, apresenta valor e traduz feedback.',
    squadContribution:
      'Mantém o squad conectado ao problema real do usuário, reduz atritos entre áreas e transforma entregas técnicas em valor claro para o negócio.',
    imbalanceRisk:
      'Sem apoio do perfil Analítico ou Consistente, pode abraçar ideias demais durante a sprint e diluir o foco do que já estava comprometido.',
    complementary: ['C', 'D'],
    sprintStage: {
      step: '01.',
      title: 'Discovery & Alinhamento',
      summary: 'Ouve usuários e stakeholders para traduzir necessidades reais em oportunidades claras.',
    },
  },
  {
    letter: 'S',
    name: 'Consistente',
    squadRole: 'Guardião da Cadência',
    cssVar: 'var(--S)',
    Icon: ShieldCheck,
    scores: {
      decisao: 58,
      iniciativa: 62,
      comunicacao: 76,
      colaboracao: 96,
      qualidade: 82,
      analise: 72,
    },
    ceremonySpotlight: 'Retrospectiva & Pareamento — gera segurança psicológica e sustenta o fluxo contínuo.',
    squadContribution:
      'Dá previsibilidade à velocidade da sprint, acolhe novos integrantes, organiza a documentação viva e evita sobrecarga em momentos de pico.',
    imbalanceRisk:
      'Sem o impulso do perfil Executor, pode demorar para confrontar prioridades quebradas ou mudar de rota quando o cenário exige rapidez.',
    complementary: ['D', 'I'],
    sprintStage: {
      step: '04.',
      title: 'Ritmo & Retrospectiva',
      summary: 'Sustenta a cadência sustentável do time, consolida aprendizados e apoia o pareamento.',
    },
  },
  {
    letter: 'C',
    name: 'Analítico',
    squadRole: 'Arquiteto de Qualidade',
    cssVar: 'var(--C)',
    Icon: Search,
    scores: {
      decisao: 66,
      iniciativa: 60,
      comunicacao: 58,
      colaboracao: 70,
      qualidade: 96,
      analise: 95,
    },
    ceremonySpotlight: 'Refinamento Técnico & Review de Qualidade — detecta casos de borda antes do código.',
    squadContribution:
      'Protege o squad contra falhas em produção, decisões sem evidência e dívida técnica silenciosa, garantindo entregas confiáveis e bem testadas.',
    imbalanceRisk:
      'Sem o ritmo do Executor ou a ponte do Conector, pode estender o refinamento além do necessário buscando perfeição antes da primeira versão.',
    complementary: ['D', 'I'],
    sprintStage: {
      step: '02.',
      title: 'Refinamento & Critérios',
      summary: 'Valida regras de negócio, mapeia riscos técnicos e define critérios objetivos de qualidade.',
    },
  },
];

const SPRINT_ORDER: DiscLetter[] = ['I', 'C', 'D', 'S'];

interface SquadSoftSkillsRadarProps {
  dominantProfile?: DiscLetter | null;
}

export const SquadSoftSkillsRadar: React.FC<SquadSoftSkillsRadarProps> = ({
  dominantProfile = null,
}) => {
  const [focusedProfile, setFocusedProfile] = useState<DiscLetter>(dominantProfile || 'D');
  const [visibleProfiles, setVisibleProfiles] = useState<Record<DiscLetter, boolean>>({
    D: true,
    I: true,
    S: true,
    C: true,
  });
  const [hoveredAxis, setHoveredAxis] = useState<SoftSkillKey | null>(null);
  const [pinnedAxis, setPinnedAxis] = useState<SoftSkillKey | null>(null);

  useEffect(() => {
    if (dominantProfile) {
      setFocusedProfile(dominantProfile);
    }
  }, [dominantProfile]);

  const activeAxisKey = hoveredAxis || pinnedAxis;

  const visibleCount = useMemo(
    () => (Object.values(visibleProfiles) as boolean[]).filter(Boolean).length,
    [visibleProfiles]
  );

  const focusedData = useMemo(
    () => SQUAD_PROFILES.find((p) => p.letter === focusedProfile) || SQUAD_PROFILES[0],
    [focusedProfile]
  );

  const activeAxis = useMemo(
    () => SOFT_SKILL_AXES.find((a) => a.key === activeAxisKey) || null,
    [activeAxisKey]
  );

  // SVG Geometry (generous viewBox so 6 Portuguese two-line labels never clip)
  const vbWidth = 540;
  const vbHeight = 430;
  const cx = vbWidth / 2;
  const cy = vbHeight / 2;
  const radius = 142;
  const gridLevels = [25, 50, 75, 100];

  const getPoint = (angle: number, value: number) => {
    const r = (Math.max(0, Math.min(100, value)) / 100) * radius;
    return {
      x: cx + r * Math.cos(angle),
      y: cy + r * Math.sin(angle),
    };
  };

  const buildPolygonPath = (scores: Record<SoftSkillKey, number>) => {
    return (
      SOFT_SKILL_AXES.map((axis, idx) => {
        const pt = getPoint(axis.angle, scores[axis.key]);
        return `${idx === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`;
      }).join(' ') + ' Z'
    );
  };

  const handleSelectProfile = (letter: DiscLetter) => {
    setFocusedProfile(letter);
    setVisibleProfiles((prev) => ({ ...prev, [letter]: true }));
  };

  const handleToggleVisibility = (letter: DiscLetter, e: React.MouseEvent) => {
    e.stopPropagation();
    setVisibleProfiles((prev) => {
      const nextValue = !prev[letter];
      const nextState = { ...prev, [letter]: nextValue };
      const remaining = (['D', 'I', 'S', 'C'] as DiscLetter[]).filter((k) => nextState[k]);
      // Always keep at least 1 profile visible
      if (remaining.length === 0) {
        return prev;
      }
      if (!nextValue && focusedProfile === letter) {
        setFocusedProfile(remaining[0]);
      }
      return nextState;
    });
  };

  const handleIsolateFocused = () => {
    setVisibleProfiles({
      D: focusedProfile === 'D',
      I: focusedProfile === 'I',
      S: focusedProfile === 'S',
      C: focusedProfile === 'C',
    });
  };

  const handleShowAll = () => {
    setVisibleProfiles({ D: true, I: true, S: true, C: true });
  };

  const handleComparePair = (partner: DiscLetter) => {
    setVisibleProfiles({
      D: focusedProfile === 'D' || partner === 'D',
      I: focusedProfile === 'I' || partner === 'I',
      S: focusedProfile === 'S' || partner === 'S',
      C: focusedProfile === 'C' || partner === 'C',
    });
    setFocusedProfile(partner);
  };

  // Render non-focused polygons first, then focused polygon on top for crisp visual hierarchy
  const orderedPolygons = useMemo(() => {
    const visible = SQUAD_PROFILES.filter((p) => visibleProfiles[p.letter]);
    const background = visible.filter((p) => p.letter !== focusedProfile);
    const foreground = visible.filter((p) => p.letter === focusedProfile);
    return [...background, ...foreground];
  }, [visibleProfiles, focusedProfile]);

  return (
    <section
      id="radar-squad"
      aria-labelledby="radar-squad-heading"
      className="py-12 sm:py-16 border-t border-[var(--line)]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8 rv">
          <div className="max-w-2xl">
            <p className="mono text-xs font-medium text-[var(--a1)] mb-2">
              Comparativo de Soft Skills · Dinâmica de Squad Ágil
            </p>
            <h2
              id="radar-squad-heading"
              className="text-2xl sm:text-3xl font-bold text-[var(--fg)] text-balance mb-3"
            >
              Como os 4 perfis se complementam em um squad ágil
            </h2>
            <p className="text-sm sm:text-base text-[var(--muted)] font-light leading-relaxed">
              Nenhum perfil carrega uma sprint sozinho. Compare as 6 soft skills essenciais lado a lado para ver onde cada estilo gera mais impacto — da descoberta à entrega em produção.
            </p>
          </div>

          {/* Quick View Controls */}
          <div className="flex items-center gap-2 shrink-0">
            {visibleCount < 4 ? (
              <button
                type="button"
                onClick={handleShowAll}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border border-[var(--line)] bg-white/75 dark:bg-white/[0.05] text-[var(--fg)] hover:border-[var(--a1)] transition cursor-pointer whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                Mostrar os 4 perfis
              </button>
            ) : (
              <button
                type="button"
                onClick={handleIsolateFocused}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border border-[var(--line)] bg-white/75 dark:bg-white/[0.05] text-[var(--fg)] hover:border-[var(--a1)] transition cursor-pointer whitespace-nowrap shrink-0"
              >
                <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                Isolar {focusedData.name}
              </button>
            )}
          </div>
        </div>

        {/* Main 2-Column Comparison Glass Container */}
        <div className="glass rv overflow-hidden">
          {/* Interactive Profile Selector Bar */}
          <div className="px-5 sm:px-7 py-4 border-b border-[var(--line)] flex flex-wrap items-center justify-between gap-3">
            <div
              className="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Selecionar perfil comportamental para destaque no radar"
            >
              {SQUAD_PROFILES.map((profile) => {
                const isFocused = focusedProfile === profile.letter;
                const isVisible = visibleProfiles[profile.letter];
                const IconComp = profile.Icon;

                return (
                  <div
                    key={profile.letter}
                    className="inline-flex items-center rounded-xl border transition-colors"
                    style={{
                      borderColor: isFocused
                        ? `color-mix(in srgb, ${profile.cssVar} 65%, transparent)`
                        : 'var(--line)',
                      backgroundColor: isFocused
                        ? `color-mix(in srgb, ${profile.cssVar} 14%, transparent)`
                        : isVisible
                        ? 'rgba(255, 255, 255, 0.03)'
                        : 'transparent',
                      opacity: isVisible ? 1 : 0.55,
                    }}
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={isFocused}
                      onClick={() => handleSelectProfile(profile.letter)}
                      className="inline-flex items-center gap-2 pl-3 pr-2 py-2 text-xs font-semibold text-[var(--fg)] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--a1)] rounded-l-xl"
                    >
                      <IconComp
                        className="w-3.5 h-3.5 shrink-0"
                        style={{ color: profile.cssVar }}
                        aria-hidden="true"
                      />
                      <span>{profile.name}</span>
                      {dominantProfile === profile.letter && (
                        <span
                          className="mono text-[10px] font-medium"
                          style={{ color: profile.cssVar }}
                        >
                          · Você
                        </span>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={(e) => handleToggleVisibility(profile.letter, e)}
                      disabled={isVisible && visibleCount === 1}
                      aria-label={
                        isVisible
                          ? `Ocultar ${profile.name} do radar`
                          : `Exibir ${profile.name} no radar`
                      }
                      title={
                        isVisible
                          ? visibleCount === 1
                            ? 'Mantenha ao menos 1 perfil visível'
                            : `Ocultar ${profile.name} do radar`
                          : `Mostrar ${profile.name} no radar`
                      }
                      className="px-2 py-2 border-l border-[var(--line)] text-[var(--muted)] hover:text-[var(--fg)] disabled:opacity-30 disabled:cursor-not-allowed transition cursor-pointer rounded-r-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--a1)]"
                    >
                      {isVisible ? (
                        <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                );
              })}
            </div>

            <span className="mono text-[11px] text-[var(--muted)] tabular-nums">
              {visibleCount} de 4 perfis no radar
            </span>
          </div>

          {/* 2-Column Content Split: Left = Hexagonal Radar, Right = Squad Contribution Detail */}
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* LEFT: Interactive Multi-Profile Hexagonal Radar */}
            <div className="lg:col-span-7 p-5 sm:p-7 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[var(--line)] relative overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px] rounded-full blur-3xl opacity-[0.12] dark:opacity-[0.18] transition-colors duration-500"
                style={{ backgroundColor: focusedData.cssVar }}
              />
              <div className="w-full max-w-[540px] mx-auto select-none relative z-10">
                <svg
                  viewBox={`0 0 ${vbWidth} ${vbHeight}`}
                  className="w-full h-auto block"
                  role="img"
                  aria-label="Radar comparativo de soft skills dos perfis Executor, Conector, Consistente e Analítico em um squad ágil"
                >
                  {/* Concentric Hexagonal Grid */}
                  {gridLevels.map((lvl) => {
                    const pts = SOFT_SKILL_AXES.map((axis) => {
                      const pt = getPoint(axis.angle, lvl);
                      return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
                    }).join(' ');

                    return (
                      <g key={lvl}>
                        <polygon
                          points={pts}
                          fill="none"
                          className="stroke-slate-300/80 dark:stroke-slate-700/70"
                          strokeWidth={lvl === 100 ? '1.25' : '1'}
                          strokeDasharray={lvl === 100 ? 'none' : '3 3'}
                        />
                        <text
                          x={cx + 6}
                          y={cy - (lvl / 100) * radius + 11}
                          className="fill-slate-400 dark:fill-slate-500"
                          fontSize="9.5"
                          fontFamily="'JetBrains Mono', ui-monospace, monospace"
                          fontWeight="500"
                        >
                          {lvl}
                        </text>
                      </g>
                    );
                  })}

                  {/* Radial Axis Spokes */}
                  {SOFT_SKILL_AXES.map((axis) => {
                    const edge = getPoint(axis.angle, 100);
                    const isHighlighted = activeAxisKey === axis.key;

                    return (
                      <line
                        key={axis.key}
                        x1={cx}
                        y1={cy}
                        x2={edge.x}
                        y2={edge.y}
                        className={
                          isHighlighted
                            ? ''
                            : 'stroke-slate-300/75 dark:stroke-slate-700/75'
                        }
                        stroke={isHighlighted ? 'var(--a1)' : undefined}
                        strokeWidth={isHighlighted ? '2' : '1'}
                        opacity={isHighlighted ? 0.95 : 0.7}
                      />
                    );
                  })}

                  {/* Multi-Profile Overlaid Polygons */}
                  {orderedPolygons.map((profile) => {
                    const isFocused = profile.letter === focusedProfile;
                    const path = buildPolygonPath(profile.scores);

                    return (
                      <g
                        key={`poly-${profile.letter}`}
                        className="transition-opacity duration-200"
                        style={{
                          opacity: isFocused ? 1 : visibleCount > 1 ? 0.62 : 1,
                        }}
                      >
                        <path
                          d={path}
                          fill={profile.cssVar}
                          fillOpacity={isFocused ? 0.2 : 0.06}
                          stroke={profile.cssVar}
                          strokeWidth={isFocused ? 2.6 : 1.5}
                          strokeLinejoin="round"
                          strokeDasharray={isFocused ? 'none' : '4 3'}
                          className="cursor-pointer transition-all duration-200"
                          onClick={() => handleSelectProfile(profile.letter)}
                        />

                        {/* Vertex Dots */}
                        {SOFT_SKILL_AXES.map((axis) => {
                          const pt = getPoint(axis.angle, profile.scores[axis.key]);
                          const isAxisActive = activeAxisKey === axis.key;

                          return (
                            <circle
                              key={`pt-${profile.letter}-${axis.key}`}
                              cx={pt.x}
                              cy={pt.y}
                              r={
                                isFocused
                                  ? isAxisActive
                                    ? 6.5
                                    : 4.8
                                  : isAxisActive
                                  ? 4.8
                                  : 3.2
                              }
                              fill={profile.cssVar}
                              className="stroke-white dark:stroke-slate-950 transition-all duration-200 cursor-pointer"
                              strokeWidth={isFocused ? 2 : 1.3}
                              onMouseEnter={() => setHoveredAxis(axis.key)}
                              onMouseLeave={() => setHoveredAxis(null)}
                              onClick={() => {
                                handleSelectProfile(profile.letter);
                                setPinnedAxis((prev) => (prev === axis.key ? null : axis.key));
                              }}
                            />
                          );
                        })}
                      </g>
                    );
                  })}

                  {/* Interactive Axis Labels */}
                  {SOFT_SKILL_AXES.map((axis) => {
                    const labelRadius = radius + 24;
                    const rawX = cx + labelRadius * Math.cos(axis.angle);
                    const rawY = cy + labelRadius * Math.sin(axis.angle);

                    let textAnchor: 'middle' | 'start' | 'end' = 'middle';
                    let x = rawX;
                    let y = rawY;

                    if (axis.key === 'decisao') {
                      textAnchor = 'middle';
                      y = cy - radius - 26;
                    } else if (axis.key === 'colaboracao') {
                      textAnchor = 'middle';
                      y = cy + radius + 20;
                    } else if (axis.key === 'iniciativa' || axis.key === 'comunicacao') {
                      textAnchor = 'start';
                      x = rawX + 4;
                      y = rawY - 2;
                    } else {
                      textAnchor = 'end';
                      x = rawX - 4;
                      y = rawY - 2;
                    }

                    const isHighlighted = activeAxisKey === axis.key;
                    const focusedScore = focusedData.scores[axis.key];

                    return (
                      <g
                        key={`label-${axis.key}`}
                        role="button"
                        tabIndex={0}
                        aria-pressed={pinnedAxis === axis.key}
                        aria-label={`${axis.label}: ${focusedData.name} pontua ${focusedScore} de 100`}
                        className="cursor-pointer focus:outline-none"
                        opacity={activeAxisKey && !isHighlighted ? 0.52 : 1}
                        onMouseEnter={() => setHoveredAxis(axis.key)}
                        onMouseLeave={() => setHoveredAxis(null)}
                        onFocus={() => setHoveredAxis(axis.key)}
                        onBlur={() => setHoveredAxis(null)}
                        onClick={() =>
                          setPinnedAxis((prev) => (prev === axis.key ? null : axis.key))
                        }
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setPinnedAxis((prev) => (prev === axis.key ? null : axis.key));
                          }
                        }}
                      >
                        <text
                          x={x}
                          y={y}
                          textAnchor={textAnchor}
                          fontSize="11.5"
                          fontWeight={isHighlighted ? '700' : '600'}
                          className={
                            isHighlighted
                              ? 'fill-[var(--a1)]'
                              : 'fill-slate-800 dark:fill-slate-200'
                          }
                        >
                          <tspan x={x} dy="0">
                            {axis.shortLabelLine1}
                          </tspan>
                          {axis.shortLabelLine2 && (
                            <tspan x={x} dy="14">
                              {axis.shortLabelLine2}
                            </tspan>
                          )}
                        </text>
                        <text
                          x={x}
                          y={y + (axis.shortLabelLine2 ? 29 : 15)}
                          textAnchor={textAnchor}
                          fontSize="10.5"
                          fontFamily="'JetBrains Mono', ui-monospace, monospace"
                          fontWeight="700"
                          fill={focusedData.cssVar}
                        >
                          {focusedScore}/100
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Interactive Axis Inspector Footer */}
              <div
                className="mt-4 pt-4 border-t border-[var(--line)]"
                aria-live="polite"
              >
                {activeAxis ? (
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <span className="text-xs font-semibold text-[var(--fg)]">
                          {activeAxis.label}
                        </span>
                        <span className="text-xs text-[var(--muted)] ml-2">
                          · {activeAxis.sprintMeaning}
                        </span>
                      </div>
                      {pinnedAxis && (
                        <button
                          type="button"
                          onClick={() => setPinnedAxis(null)}
                          className="mono text-[11px] text-[var(--a1)] hover:underline cursor-pointer shrink-0"
                        >
                          Limpar seleção
                        </button>
                      )}
                    </div>

                    {/* 4-Profile Side-by-Side Score Comparison for Active Soft Skill */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                      {SQUAD_PROFILES.map((p) => {
                        const score = p.scores[activeAxis.key];
                        const isDimmed = !visibleProfiles[p.letter];
                        return (
                          <button
                            key={p.letter}
                            type="button"
                            onClick={() => handleSelectProfile(p.letter)}
                            className="text-left group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--a1)] rounded-lg p-1.5 -m-1.5 transition"
                            style={{ opacity: isDimmed ? 0.45 : 1 }}
                          >
                            <div className="flex items-center justify-between text-xs mb-1">
                              <span
                                className="font-semibold group-hover:underline"
                                style={{ color: p.cssVar }}
                              >
                                {p.name}
                              </span>
                              <span className="mono tabular-nums font-semibold text-[var(--fg)]">
                                {score}
                              </span>
                            </div>
                            <div className="h-1.5 w-full rounded-full bg-slate-200/80 dark:bg-white/10 overflow-hidden">
                              <div
                                className="h-full rounded-full transition-all duration-300"
                                style={{
                                  width: `${score}%`,
                                  backgroundColor: p.cssVar,
                                }}
                              />
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--muted)]">
                    <span>
                      Passe o mouse ou clique em qualquer eixo do radar para comparar os 4 perfis naquela soft skill.
                    </span>
                    <span className="mono text-[11px] tabular-nums">
                      Linha cheia: {focusedData.name} · Tracejada: comparação
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* RIGHT: Focused Profile — Agile Squad Contribution Breakdown */}
            <div className="lg:col-span-5 p-5 sm:p-7 flex flex-col justify-between gap-6">
              <div className="space-y-5">
                {/* Profile Header */}
                <div className="flex items-start gap-3.5">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border"
                    style={{
                      backgroundColor: `color-mix(in srgb, ${focusedData.cssVar} 15%, transparent)`,
                      color: focusedData.cssVar,
                      borderColor: `color-mix(in srgb, ${focusedData.cssVar} 38%, transparent)`,
                    }}
                  >
                    <focusedData.Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
                      <span
                        className="mono font-semibold"
                        style={{ color: focusedData.cssVar }}
                      >
                        {focusedData.squadRole}
                      </span>
                      {dominantProfile === focusedData.letter && (
                        <>
                          <span className="text-[var(--muted)]" aria-hidden="true">
                            ·
                          </span>
                          <span className="mono text-[var(--muted)]">
                            Seu perfil no teste
                          </span>
                        </>
                      )}
                    </div>
                    <h3 className="text-xl font-bold text-[var(--fg)] mt-0.5">
                      Perfil {focusedData.name} no Squad
                    </h3>
                  </div>
                </div>

                {/* Main Squad Impact */}
                <p className="text-sm text-[var(--fg)] leading-relaxed">
                  {focusedData.squadContribution}
                </p>

                {/* Structured Agile Squad Metadata (Hairline Dividers, Zero Nested Cards) */}
                <dl className="divide-y divide-[var(--line)] border-y border-[var(--line)] text-xs sm:text-sm">
                  <div className="py-3 space-y-1">
                    <dt className="mono text-[11px] font-medium text-[var(--muted)]">
                      Onde mais brilha na sprint
                    </dt>
                    <dd className="text-[var(--fg)] leading-relaxed">
                      {focusedData.ceremonySpotlight}
                    </dd>
                  </div>

                  <div className="py-3 space-y-1">
                    <dt className="mono text-[11px] font-medium text-[var(--muted)]">
                      Ponto de equilíbrio no time
                    </dt>
                    <dd className="text-[var(--muted)] leading-relaxed">
                      {focusedData.imbalanceRisk}
                    </dd>
                  </div>

                  <div className="py-3 space-y-2">
                    <dt className="mono text-[11px] font-medium text-[var(--muted)]">
                      Comparar com par complementar
                    </dt>
                    <dd className="flex flex-wrap items-center gap-2">
                      {focusedData.complementary.map((partnerLetter) => {
                        const partner = SQUAD_PROFILES.find(
                          (p) => p.letter === partnerLetter
                        );
                        if (!partner) return null;
                        return (
                          <button
                            key={partner.letter}
                            type="button"
                            onClick={() => handleComparePair(partner.letter)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-[var(--line)] bg-white/70 dark:bg-white/[0.04] text-[var(--fg)] hover:border-[var(--a1)] transition cursor-pointer whitespace-nowrap shrink-0"
                          >
                            <span style={{ color: partner.cssVar }}>
                              {focusedData.name} + {partner.name}
                            </span>
                            <ArrowUpRight className="w-3.5 h-3.5 text-[var(--muted)]" aria-hidden="true" />
                          </button>
                        );
                      })}
                    </dd>
                  </div>
                </dl>

                {/* Tabular 6-Skill Breakdown (Clickable to highlight axis) */}
                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="mono text-[11px] font-medium text-[var(--muted)]">
                      Soft skills de {focusedData.name}
                    </span>
                    <span className="mono text-[11px] text-[var(--muted)] tabular-nums">
                      0–100
                    </span>
                  </div>
                  <div className="space-y-2">
                    {SOFT_SKILL_AXES.map((axis) => {
                      const val = focusedData.scores[axis.key];
                      const isRowActive = activeAxisKey === axis.key;
                      return (
                        <button
                          key={axis.key}
                          type="button"
                          onMouseEnter={() => setHoveredAxis(axis.key)}
                          onMouseLeave={() => setHoveredAxis(null)}
                          onClick={() =>
                            setPinnedAxis((prev) =>
                              prev === axis.key ? null : axis.key
                            )
                          }
                          className={`w-full text-left rounded-lg px-2 py-1.5 -mx-2 transition cursor-pointer ${
                            isRowActive
                              ? 'bg-slate-900/[0.04] dark:bg-white/[0.06]'
                              : 'hover:bg-slate-900/[0.025] dark:hover:bg-white/[0.03]'
                          }`}
                        >
                          <div className="flex items-center justify-between text-xs mb-1">
                            <span className="font-medium text-[var(--fg)]">
                              {axis.label}
                            </span>
                            <span
                              className="mono tabular-nums font-semibold"
                              style={{ color: focusedData.cssVar }}
                            >
                              {val}
                            </span>
                          </div>
                          <div className="h-1.5 w-full rounded-full bg-slate-200/80 dark:bg-white/10 overflow-hidden">
                            <div
                              className="h-full rounded-full transition-all duration-300"
                              style={{
                                width: `${val}%`,
                                backgroundColor: focusedData.cssVar,
                              }}
                            />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Strip: Sprint Cycle Complementarity (4-Column Hairline Grid) */}
          <div className="border-t border-[var(--line)] bg-white/40 dark:bg-white/[0.02]">
            <div className="px-5 sm:px-7 py-3 border-b border-[var(--line)] flex flex-wrap items-center justify-between gap-2">
              <span className="mono text-[11px] font-medium text-[var(--muted)]">
                Ciclo da Sprint · Onde cada perfil ancora o squad ágil
              </span>
              <span className="text-xs text-[var(--muted)]">
                Clique em uma etapa para focar o perfil no radar
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[var(--line)]">
              {SPRINT_ORDER.map((letter) => {
                const profile = SQUAD_PROFILES.find((p) => p.letter === letter)!;
                const isSelected = focusedProfile === profile.letter;

                return (
                  <button
                    key={profile.letter}
                    type="button"
                    onClick={() => handleSelectProfile(profile.letter)}
                    className={`p-5 text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--a1)] ${
                      isSelected
                        ? 'bg-slate-900/[0.035] dark:bg-white/[0.05]'
                        : 'hover:bg-slate-900/[0.02] dark:hover:bg-white/[0.03]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="mono text-xs font-semibold text-[var(--muted)] tabular-nums">
                        {profile.sprintStage.step} {profile.sprintStage.title}
                      </span>
                    </div>
                    <p
                      className="text-xs font-semibold mb-1.5"
                      style={{ color: profile.cssVar }}
                    >
                      {profile.name} · {profile.squadRole}
                    </p>
                    <p className="text-xs text-[var(--muted)] leading-relaxed font-light">
                      {profile.sprintStage.summary}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
