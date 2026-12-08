import React from 'react';
import { Route, Sun, Moon } from 'lucide-react';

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
  const navItems: Array<{ id: ActiveTab; label: string; mobileLabel: string; count?: number }> = [
    { id: 'test', label: 'Avaliação de Perfil', mobileLabel: 'Avaliação' },
    { id: 'transition', label: 'Simulador & Carreiras', mobileLabel: 'Simulador' },
    ...(hasResult ? [{ id: 'result' as ActiveTab, label: 'Seu Relatório', mobileLabel: 'Relatório' }] : []),
    ...(historyCount > 0
      ? [{ id: 'history' as ActiveTab, label: 'Histórico', mobileLabel: 'Histórico', count: historyCount }]
      : []),
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[var(--line)] bg-[var(--bg)]/80 backdrop-blur-xl no-print transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-[68px] flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => onSelectTab('test')}
          className="flex items-center gap-2.5 cursor-pointer group select-none whitespace-nowrap shrink-0 text-left"
        >
          <span
            className="w-8 h-8 rounded-lg flex items-center justify-center text-white shadow-sm group-hover:scale-105 transition-transform"
            style={{
              background: 'linear-gradient(135deg, var(--a1), var(--a1-deep))',
            }}
          >
            <Route className="w-4 h-4" aria-hidden="true" />
          </span>
          <span className="font-[Unbounded] font-semibold text-sm sm:text-[15px] text-[var(--fg)] tracking-tight whitespace-nowrap shrink-0">
            Mapa Tech
          </span>
        </button>

        {/* Zone 2: Clean Typography Navigation Links (Desktop) */}
        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-2"
        >
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`px-3.5 py-2 rounded-lg text-[13px] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[var(--a1)] font-semibold bg-[var(--a1)]/[0.08] dark:bg-[var(--a1)]/[0.16]'
                    : 'text-[var(--muted)] font-medium hover:text-[var(--fg)] hover:bg-slate-900/[0.04] dark:hover:bg-white/[0.05]'
                }`}
              >
                <span>{item.label}</span>
                {typeof item.count === 'number' && (
                  <span className="mono text-[11px] text-[var(--muted)] ml-1 tabular-nums">
                    ({item.count})
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Theme Toggle + Primary Action */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'light' ? 'Ativar modo escuro' : 'Ativar modo claro'}
            aria-pressed={theme === 'dark'}
            title={theme === 'light' ? 'Mudar para tema escuro' : 'Mudar para tema claro'}
            className="w-10 h-10 rounded-xl flex items-center justify-center bg-white/60 dark:bg-white/[0.05] hover:bg-white dark:hover:bg-white/[0.1] text-[var(--fg)] border border-[var(--line)] transition cursor-pointer shrink-0"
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
            className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl text-xs font-semibold btn-accent cursor-pointer whitespace-nowrap shrink-0"
          >
            <span className="hidden sm:inline">
              {hasResult ? 'Refazer Teste' : 'Fazer Teste (3 min)'}
            </span>
            <span className="sm:hidden">Fazer Teste</span>
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Compact Nav Bar */}
      <nav
        aria-label="Navegação rápida"
        className="lg:hidden border-t border-[var(--line)] px-4"
      >
        <div className="flex items-center justify-around gap-2 overflow-x-auto">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`py-2 px-3 my-1 rounded-lg text-xs whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  isActive
                    ? 'text-[var(--a1)] font-semibold bg-[var(--a1)]/[0.08] dark:bg-[var(--a1)]/[0.16]'
                    : 'text-[var(--muted)] font-medium'
                }`}
              >
                <span>{item.mobileLabel}</span>
                {typeof item.count === 'number' && (
                  <span className="mono text-[10px] text-[var(--muted)] ml-1 tabular-nums">
                    ({item.count})
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </nav>
    </header>
  );
};
