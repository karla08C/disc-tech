import React, { useState } from 'react';
import { TestRecord, DiscLetter } from '../types/disc';
import { PROFILES } from '../data/discData';
import { History, Trash2, ArrowRight, Eye, Calendar, Award, Zap, Users, ShieldCheck, Search } from 'lucide-react';
import { RadarChart } from './RadarChart';

const PROFILE_ICON_MAP: Record<DiscLetter, React.FC<{ className?: string }>> = {
  D: Zap,
  I: Users,
  S: ShieldCheck,
  C: Search,
};

interface HistoryComparisonProps {
  records: TestRecord[];
  onDeleteRecord: (id: string) => void;
  onSelectRecord: (record: TestRecord) => void;
  onStartNewTest: () => void;
}

export const HistoryComparison: React.FC<HistoryComparisonProps> = ({
  records,
  onDeleteRecord,
  onSelectRecord,
  onStartNewTest,
}) => {
  const [selectedForCompareA, setSelectedForCompareA] = useState<string | null>(
    records[0]?.id || null
  );
  const [selectedForCompareB, setSelectedForCompareB] = useState<string | null>(
    records[1]?.id || null
  );

  const recordA = records.find((r) => r.id === selectedForCompareA);
  const recordB = records.find((r) => r.id === selectedForCompareB);

  if (records.length === 0) {
    return (
      <div className="w-full max-w-4xl mx-auto px-4 py-16 text-center space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/30 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mx-auto">
          <History className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
          Nenhum teste salvo ainda
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto">
          Ao concluir uma avaliação comportamental no Mapa Tech, o resultado fica salvo aqui para você comparar sua evolução ao longo do tempo.
        </p>
        <button
          type="button"
          onClick={onStartNewTest}
          className="btn-accent px-6 py-3 rounded-xl font-semibold text-xs tracking-wide transition cursor-pointer"
        >
          Iniciar Avaliação de 20 Cenários
        </button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="glass rv p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-[var(--a1)] font-medium mb-2">
            <History className="w-3.5 h-3.5" />
            <span>Histórico de Avaliações</span>
          </div>
          <h1 className="text-2xl font-bold text-[var(--fg)]">
            Evolução Comportamental e Comparações
          </h1>
          <p className="text-xs text-[var(--muted)] mt-1">
            Compare como seu perfil se adaptou ao longo dos seus estudos e da sua transição para tecnologia.
          </p>
        </div>

        <button
          type="button"
          onClick={onStartNewTest}
          className="btn-accent px-4 py-2.5 rounded-xl text-xs font-semibold transition cursor-pointer whitespace-nowrap"
        >
          Novo Teste
        </button>
      </div>

      {/* Comparison Workspace */}
      {records.length >= 2 && recordA && recordB && (
        <div className="glass rv p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Award className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              Comparativo Lado a Lado
            </h3>

            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="text-slate-500 dark:text-slate-400">Comparando:</span>
              <select
                aria-label="Selecionar primeira avaliação para comparar"
                value={selectedForCompareA || ''}
                onChange={(e) => setSelectedForCompareA(e.target.value)}
                className="px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-200 text-xs"
              >
                {records.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name} ({new Date(r.date).toLocaleDateString('pt-BR')}) - {PROFILES[r.dominant].title}
                  </option>
                ))}
              </select>
              <ArrowRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
              <select
                aria-label="Selecionar segunda avaliação para comparar"
                value={selectedForCompareB || ''}
                onChange={(e) => setSelectedForCompareB(e.target.value)}
                className="px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-200 text-xs"
              >
                {records.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name} ({new Date(r.date).toLocaleDateString('pt-BR')}) - {PROFILES[r.dominant].title}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {/* Record A */}
            <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-center flex flex-col items-center">
              <div className="text-xs text-indigo-600 dark:text-indigo-400 font-mono mb-1">
                {new Date(recordA.date).toLocaleDateString('pt-BR')} · {recordA.name}
              </div>
              <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                Perfil {PROFILES[recordA.dominant].title}
              </h4>
              <RadarChart pct={recordA.pct} size={260} />
              <div className="grid grid-cols-4 gap-2 w-full mt-4 font-mono tabular-nums text-[11px]">
                <div className="p-1.5 rounded bg-rose-50 dark:bg-red-950/20 text-rose-700 dark:text-red-300 font-semibold">
                  Exec: {recordA.pct.D}%
                </div>
                <div className="p-1.5 rounded bg-amber-50 dark:bg-amber-950/20 text-amber-800 dark:text-amber-300 font-semibold">
                  Cone: {recordA.pct.I}%
                </div>
                <div className="p-1.5 rounded bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-300 font-semibold">
                  Cons: {recordA.pct.S}%
                </div>
                <div className="p-1.5 rounded bg-sky-50 dark:bg-cyan-950/20 text-sky-700 dark:text-cyan-300 font-semibold">
                  Anal: {recordA.pct.C}%
                </div>
              </div>
            </div>

            {/* Record B */}
            <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-center flex flex-col items-center">
              <div className="text-xs text-indigo-600 dark:text-indigo-400 font-mono mb-1">
                {new Date(recordB.date).toLocaleDateString('pt-BR')} · {recordB.name}
              </div>
              <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                Perfil {PROFILES[recordB.dominant].title}
              </h4>
              <RadarChart pct={recordB.pct} size={260} />
              <div className="grid grid-cols-4 gap-2 w-full mt-4 font-mono tabular-nums text-[11px]">
                <div className="p-1.5 rounded bg-rose-50 dark:bg-red-950/20 text-rose-700 dark:text-red-300 font-semibold">
                  Exec: {recordB.pct.D}%
                </div>
                <div className="p-1.5 rounded bg-amber-50 dark:bg-amber-950/20 text-amber-800 dark:text-amber-300 font-semibold">
                  Cone: {recordB.pct.I}%
                </div>
                <div className="p-1.5 rounded bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-300 font-semibold">
                  Cons: {recordB.pct.S}%
                </div>
                <div className="p-1.5 rounded bg-sky-50 dark:bg-cyan-950/20 text-sky-700 dark:text-cyan-300 font-semibold">
                  Anal: {recordB.pct.C}%
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Saved Records Table */}
      <div className="glass rv p-6">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4 tabular-nums">
          Todas as Avaliações Salvas ({records.length})
        </h3>

        <div className="space-y-3">
          {records.map((rec) => {
            const p = PROFILES[rec.dominant];
            const RecIcon = PROFILE_ICON_MAP[rec.dominant];
            return (
              <div
                key={rec.id}
                className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-slate-300 dark:hover:border-slate-700 transition"
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border"
                    style={{
                      backgroundColor: `${p.color}18`,
                      color: p.color,
                      borderColor: `${p.color}40`,
                    }}
                  >
                    <RecIcon className="w-5 h-5" />
                  </div>

                  <div>
                    <div className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                      <span>{rec.name}</span>
                      <span className="text-xs font-normal text-slate-500 dark:text-slate-400">
                        · {p.title}
                      </span>
                    </div>
                    <div className="text-xs text-slate-500 flex items-center gap-2 mt-0.5 tabular-nums">
                      <Calendar className="w-3 h-3" />
                      {new Date(rec.date).toLocaleDateString('pt-BR', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 self-end sm:self-center">
                  <div className="hidden sm:flex items-center gap-2 font-mono tabular-nums text-[11px] text-slate-600 dark:text-slate-400">
                    <span className="text-rose-600 dark:text-red-400 font-semibold">Exec:{rec.pct.D}%</span>
                    <span className="text-amber-600 dark:text-amber-400 font-semibold">Cone:{rec.pct.I}%</span>
                    <span className="text-emerald-600 dark:text-emerald-400 font-semibold">Cons:{rec.pct.S}%</span>
                    <span className="text-sky-600 dark:text-cyan-400 font-semibold">Anal:{rec.pct.C}%</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectRecord(rec)}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-600/20 hover:bg-indigo-100 dark:hover:bg-indigo-600/40 border border-indigo-200 dark:border-indigo-500/30 text-indigo-700 dark:text-indigo-200 text-xs font-semibold transition cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    Abrir Relatório
                  </button>

                  <button
                    type="button"
                    onClick={() => onDeleteRecord(rec.id)}
                    aria-label={`Excluir avaliação de ${rec.name}`}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 dark:hover:text-red-400 hover:bg-rose-50 dark:hover:bg-red-500/10 transition cursor-pointer"
                    title="Excluir"
                  >
                    <Trash2 className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
