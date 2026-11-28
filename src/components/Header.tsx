import React from 'react';
import { Compass, History, Award, SlidersHorizontal, Sun, Moon } from 'lucide-react';

export type ActiveTab = 'test' | 'transition' | 'result' | 'history';

interface HeaderProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  onStartQuiz: () => void;
  hasResult: boolean;
  historyCount: number;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onSelectTab,
  onStartQuiz,
  hasResult,
  historyCount,
  theme,
  onToggleTheme,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-[var(--line)] bg-[var(--card)] backdrop-blur-xl no-print transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* Brand */}
        <button
          type="button"
          onClick={() => onSelectTab('test')}
          className="flex items-center gap-2.5 cursor-pointer group select-none shrink-0 text-left"
        >
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center text-white shadow-sm group-hover:scale-105 transition-transform"
            style={{ background: 'linear-gradient(135deg, var(--a1), var(--a2))' }}
          >
            <Compass className="w-5 h-5" aria-hidden="true" />
          </div>

          <div className="flex items-center gap-1.5 whitespace-nowrap">
            <span className="font-[Unbounded] font-semibold text-sm sm:text-base text-[var(--fg)] tracking-tight">
              DISC Tech
            </span>
            <span
              className="mono text-[11px] font-semibold px-1.5 py-0.5 rounded-md border"
              style={{
                backgroundColor: 'rgba(var(--pc), 0.12)',
                color: 'var(--a1)',
                borderColor: 'rgba(var(--pc), 0.25)',
              }}
            >
              2.0
            </span>
          </div>
        </button>

        {/* Central Segmented Navigation (Desktop) */}
        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-1 p-1 rounded-xl bg-black/[0.04] dark:bg-white/[0.04] border border-[var(--line)]"
        >
          <button
            type="button"
            onClick={() => onSelectTab('test')}
            aria-current={activeTab === 'test' ? 'page' : undefined}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 ${
              activeTab === 'test'
                ? 'bg-white dark:bg-white/10 text-[var(--a1)] dark:text-white shadow-xs'
                : 'text-[var(--muted)] hover:text-[var(--fg)]'
            }`}
          >
            <span>Avaliação DISC</span>
            {hasResult && (
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: 'var(--S)' }}
                title="Diagnóstico concluído"
              />
            )}
          </button>

          <button
            type="button"
            onClick={() => onSelectTab('transition')}
            aria-current={activeTab === 'transition' ? 'page' : undefined}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 ${
              activeTab === 'transition'
                ? 'bg-white dark:bg-white/10 text-[var(--a1)] dark:text-white shadow-xs'
                : 'text-[var(--muted)] hover:text-[var(--fg)]'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Simulador &amp; Carreiras</span>
            <span
              className="mono text-[10px] font-bold px-1.5 py-0.5 rounded-md"
              style={{
                backgroundColor: 'rgba(var(--pc), 0.14)',
                color: 'var(--a1)',
              }}
            >
              8
            </span>
          </button>

          {hasResult && (
            <button
              type="button"
              onClick={() => onSelectTab('result')}
              aria-current={activeTab === 'result' ? 'page' : undefined}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === 'result'
                  ? 'bg-white dark:bg-white/10 text-[var(--a1)] dark:text-white shadow-xs'
                  : 'text-[var(--muted)] hover:text-[var(--fg)]'
              }`}
            >
              <Award className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Seu Relatório</span>
            </button>
          )}

          {historyCount > 0 && (
            <button
              type="button"
              onClick={() => onSelectTab('history')}
              aria-current={activeTab === 'history' ? 'page' : undefined}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === 'history'
                  ? 'bg-white dark:bg-white/10 text-[var(--a1)] dark:text-white shadow-xs'
                  : 'text-[var(--muted)] hover:text-[var(--fg)]'
              }`}
            >
              <History className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Histórico</span>
              <span className="mono text-[10px] text-[var(--a1)] font-bold tabular-nums">
                ({historyCount})
              </span>
            </button>
          )}
        </nav>

        {/* Actions: Theme Toggle & Primary CTA */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'light' ? 'Ativar modo escuro' : 'Ativar modo claro'}
            aria-pressed={theme === 'dark'}
            title={theme === 'light' ? 'Mudar para tema escuro' : 'Mudar para tema claro'}
            className="p-2.5 rounded-xl bg-white/60 dark:bg-white/5 hover:bg-white dark:hover:bg-white/10 text-[var(--fg)] border border-[var(--line)] transition cursor-pointer shrink-0"
          >
            {theme === 'light' ? (
              <Moon className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Sun className="w-4 h-4 text-[var(--I)]" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onStartQuiz}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold btn-accent cursor-pointer whitespace-nowrap shrink-0"
          >
            <span className="hidden sm:inline">
              {hasResult ? 'Refazer Teste (3 min)' : 'Fazer Teste (3 min)'}
            </span>
            <span className="sm:hidden">Teste DISC</span>
          </button>
        </div>
      </div>

      {/* Mobile & Tablet segmented nav sub-bar */}
      <nav
        aria-label="Navegação rápida"
        className="lg:hidden px-4 pb-2.5"
      >
        <div className="flex items-center gap-1 p-1 rounded-xl bg-black/[0.04] dark:bg-white/[0.04] border border-[var(--line)] overflow-x-auto">
          <button
            type="button"
            onClick={() => onSelectTab('test')}
            aria-current={activeTab === 'test' ? 'page' : undefined}
            className={`flex-1 flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer transition ${
              activeTab === 'test'
                ? 'bg-white dark:bg-white/10 text-[var(--a1)] dark:text-white shadow-xs'
                : 'text-[var(--muted)]'
            }`}
          >
            <span>Avaliação</span>
            {hasResult && (
              <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: 'var(--S)' }} />
            )}
          </button>

          <button
            type="button"
            onClick={() => onSelectTab('transition')}
            aria-current={activeTab === 'transition' ? 'page' : undefined}
            className={`flex-1 flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer transition ${
              activeTab === 'transition'
                ? 'bg-white dark:bg-white/10 text-[var(--a1)] dark:text-white shadow-xs'
                : 'text-[var(--muted)]'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Simulador</span>
          </button>

          {hasResult && (
            <button
              type="button"
              onClick={() => onSelectTab('result')}
              aria-current={activeTab === 'result' ? 'page' : undefined}
              className={`flex-1 flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer transition ${
                activeTab === 'result'
                  ? 'bg-white dark:bg-white/10 text-[var(--a1)] dark:text-white shadow-xs'
                  : 'text-[var(--muted)]'
              }`}
            >
              <Award className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Relatório</span>
            </button>
          )}

          {historyCount > 0 && (
            <button
              type="button"
              onClick={() => onSelectTab('history')}
              aria-current={activeTab === 'history' ? 'page' : undefined}
              className={`px-2.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer transition ${
                activeTab === 'history'
                  ? 'bg-white dark:bg-white/10 text-[var(--a1)] dark:text-white shadow-xs'
                  : 'text-[var(--muted)]'
              }`}
            >
              Histórico ({historyCount})
            </button>
          )}
        </div>
      </nav>
    </header>
  );
};
