import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  Calculator,
  Compass,
  FolderKanban,
  Home,
  Menu,
  Scale,
  X,
} from 'lucide-react';
import type { AppView } from '../types/contractor';
import { cn } from '../utils/cn';

interface NavbarProps {
  activeView: AppView;
  onNavigate: (view: AppView) => void;
  compareCount: number;
  onOpenCompare: () => void;
  onOpenBrief: () => void;
}

const INDICATOR_WIDTH_PX = 56;

const NAV_ITEMS: Array<{
  id: AppView;
  label: string;
  shortLabel: string;
  icon: typeof Compass;
  liveDot?: boolean;
}> = [
  { id: 'discover', label: 'Beranda', shortLabel: 'Beranda', icon: Home },
  { id: 'directory', label: 'Direktori', shortLabel: 'Direktori', icon: Compass },
  { id: 'studio', label: 'Studio RAB', shortLabel: 'Studio', icon: Calculator },
  { id: 'bids', label: 'Audit Penawaran', shortLabel: 'Audit', icon: Scale },
  {
    id: 'workspace',
    label: 'Workspace Escrow',
    shortLabel: 'Escrow',
    icon: FolderKanban,
    liveDot: true,
  },
];

export function Navbar({
  activeView,
  onNavigate,
  compareCount,
  onOpenCompare,
  onOpenBrief,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const tabRefs = useRef<Record<AppView, HTMLButtonElement | null>>({
    discover: null,
    directory: null,
    studio: null,
    bids: null,
    workspace: null,
  });
  const hasPositionedRef = useRef(false);
  const activeViewRef = useRef<AppView>(activeView);

  // Pure GPU-composited translate3d glide with fixed width (bypasses OS reduced-motion)
  useLayoutEffect(() => {
    activeViewRef.current = activeView;
    const indicator = indicatorRef.current;
    const btn = tabRefs.current[activeView];
    if (!indicator || !btn) return;

    const centerX = btn.offsetLeft + (btn.offsetWidth - INDICATOR_WIDTH_PX) / 2;

    if (!hasPositionedRef.current) {
      indicator.style.transition = 'none';
      indicator.style.transform = `translate3d(${centerX}px, 0, 0)`;
      indicator.style.opacity = '1';
      void indicator.offsetWidth;
      indicator.style.transition =
        'transform 360ms cubic-bezier(0.22, 1, 0.36, 1)';
      hasPositionedRef.current = true;
      return;
    }

    indicator.style.transition =
      'transform 360ms cubic-bezier(0.22, 1, 0.36, 1)';
    indicator.style.transform = `translate3d(${centerX}px, 0, 0)`;
    indicator.style.opacity = '1';
  }, [activeView, compareCount]);

  // Reposition instantly ONLY when viewport actually resizes (never cancels tab glide)
  useEffect(() => {
    const onResize = () => {
      const indicator = indicatorRef.current;
      const btn = tabRefs.current[activeViewRef.current];
      if (!indicator || !btn) return;
      const centerX = btn.offsetLeft + (btn.offsetWidth - INDICATOR_WIDTH_PX) / 2;
      indicator.style.transition = 'none';
      indicator.style.transform = `translate3d(${centerX}px, 0, 0)`;
      void indicator.offsetWidth;
      indicator.style.transition =
        'transform 360ms cubic-bezier(0.22, 1, 0.36, 1)';
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const handleSelectView = (view: AppView) => {
    setMobileOpen(false);
    onNavigate(view);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E8C5B5] bg-white">
      <div className="mx-auto flex h-[76px] max-w-[1400px] items-center justify-between gap-6 px-4 sm:px-9">
        {/* Left: Official OraNdobol Icon + Logo Wordmark & Desktop Nav */}
        <div className="flex items-center gap-9">
          <button
            type="button"
            onClick={() => handleSelectView('discover')}
            className="group flex shrink-0 items-center gap-2.5 text-left focus-visible:ring-2 focus-visible:ring-[#0F2C26] focus-visible:outline-none"
            aria-label="Beranda OraNdobol"
          >
            <img
              src="/images/logo-icon.png"
              alt=""
              width={216}
              height={256}
              className="h-9 w-auto shrink-0 select-none"
            />
            <img
              src="/images/logo-wordmark.png"
              alt="OraNdobol"
              width={694}
              height={109}
              className="h-[22px] w-auto shrink-0 select-none"
            />
          </button>

          {/* Desktop Flat Nav Links with Fixed-Width Fluid Glide Indicator */}
          <nav
            className="relative hidden h-[76px] items-stretch gap-7 lg:flex"
            aria-label="Navigasi Workspace OraNdobol"
          >
            {NAV_ITEMS.map((item) => {
              const active = activeView === item.id;
              return (
                <button
                  key={item.id}
                  ref={(el) => {
                    tabRefs.current[item.id] = el;
                  }}
                  type="button"
                  aria-current={active ? 'page' : undefined}
                  onClick={() => handleSelectView(item.id)}
                  className="group relative inline-flex items-center gap-1.5 text-sm focus-visible:outline-none"
                >
                  {/* Reserve exact semibold width to guarantee 0px sibling pixel shift */}
                  <span className="inline-grid">
                    <span
                      aria-hidden="true"
                      className="invisible col-start-1 row-start-1 font-semibold select-none"
                    >
                      {item.label}
                    </span>
                    <span
                      className={cn(
                        'col-start-1 row-start-1 transition-colors duration-200',
                        active
                          ? 'font-semibold text-[#161B1A]'
                          : 'font-medium text-[#586360] group-hover:text-[#161B1A]',
                      )}
                    >
                      {item.label}
                    </span>
                  </span>

                  {item.liveDot && (
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#0D8A62]"
                      title="Simulasi escrow aktif"
                    />
                  )}
                  {item.id === 'bids' && compareCount > 0 && (
                    <span className="inline-flex h-4 min-w-4 shrink-0 items-center justify-center rounded-full bg-[#EFEBE9] px-1 font-mono text-[10px] font-bold text-[#161B1A]">
                      {compareCount}
                    </span>
                  )}
                </button>
              );
            })}

            {/* Persistent Fixed-Width Fluid Terracotta Highlight (Zero Resize / Zero Shift) */}
            <span
              ref={indicatorRef}
              aria-hidden="true"
              style={{ width: `${INDICATOR_WIDTH_PX}px`, opacity: 0 }}
              className="pointer-events-none absolute bottom-0 left-0 h-[2.5px] rounded-full bg-[#C86432] will-change-transform"
            />
          </nav>
        </div>

        {/* Right: Utility Actions + Crisp Primary CTA */}
        <div className="flex items-center gap-3">
          {compareCount > 0 && activeView !== 'bids' && (
            <button
              type="button"
              onClick={onOpenCompare}
              className="hidden items-center gap-1.5 rounded-lg border border-[#DCD5CE] bg-[#F7F6F5] px-3 py-2 text-xs font-semibold text-[#161B1A] transition-colors hover:border-[#161B1A] md:inline-flex"
            >
              <Scale className="h-3.5 w-3.5 text-[#C86432]" aria-hidden="true" />
              <span>Bandingkan ({compareCount})</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => handleSelectView('directory')}
            className="hidden text-sm font-medium text-[#586360] transition-colors hover:text-[#161B1A] xl:inline-block"
          >
            Untuk Kontraktor
          </button>

          <button
            type="button"
            onClick={onOpenBrief}
            className="hidden rounded-lg bg-[#C86432] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#B05326] active:scale-[0.99] sm:inline-flex"
          >
            Mulai Proyek
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg border border-[#DCD5CE] bg-white p-2 text-[#161B1A] lg:hidden"
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Workspace Switcher Bar */}
      <div className="border-t border-[#EFEBE9] bg-white px-1.5 py-1.5 lg:hidden">
        <div className="mx-auto grid max-w-2xl grid-cols-5 gap-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={active ? 'page' : undefined}
                onClick={() => handleSelectView(item.id)}
                className={cn(
                  'relative flex flex-col items-center justify-center gap-0.5 rounded-lg px-1.5 py-1.5 text-[11px] font-semibold transition-colors',
                  active
                    ? 'bg-[#FDF1EB] text-[#C86432]'
                    : 'text-[#586360] hover:bg-[#F7F6F5]',
                )}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span className="truncate">{item.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E8C5B5] bg-[#F7F6F5] px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-2.5">
            {compareCount > 0 && (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenCompare();
                }}
                className="inline-flex items-center justify-between rounded-lg border border-[#DCD5CE] bg-white px-4 py-2.5 text-sm font-semibold text-[#161B1A]"
              >
                <span>Tabel Bandingkan Kontraktor</span>
                <span className="font-mono text-xs">{compareCount}/4</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenBrief();
              }}
              className="rounded-lg bg-[#C86432] px-4 py-3 text-sm font-semibold text-white"
            >
              Mulai Rencana Proyek
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
