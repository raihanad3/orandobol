import { useState } from 'react';
import {
  Calculator,
  Compass,
  FolderKanban,
  Menu,
  Scale,
  X,
} from 'lucide-react';
import { motion } from 'motion/react';
import type { AppView } from '../types/contractor';
import { cn } from '../utils/cn';

interface NavbarProps {
  activeView: AppView;
  onNavigate: (view: AppView) => void;
  compareCount: number;
  onOpenCompare: () => void;
  onOpenBrief: () => void;
}

const NAV_ITEMS: Array<{
  id: AppView;
  label: string;
  shortLabel: string;
  icon: typeof Compass;
  liveDot?: boolean;
}> = [
  { id: 'discover', label: 'Direktori & Peta', shortLabel: 'Direktori', icon: Compass },
  { id: 'studio', label: 'Studio RAB', shortLabel: 'Studio RAB', icon: Calculator },
  { id: 'bids', label: 'Audit Penawaran', shortLabel: 'Audit RAB', icon: Scale },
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

  const handleSelectView = (view: AppView) => {
    setMobileOpen(false);
    onNavigate(view);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E8C5B5] bg-white">
      <div className="mx-auto flex h-[76px] max-w-[1400px] items-center justify-between gap-6 px-4 sm:px-9">
        {/* Left: Block-style Crisp Wordmark + Nav Links */}
        <div className="flex items-center gap-9">
          <button
            type="button"
            onClick={() => handleSelectView('discover')}
            className="group flex shrink-0 items-center gap-2.5 text-left focus-visible:ring-2 focus-visible:ring-[#0F2C26] focus-visible:outline-none"
            aria-label="Beranda OraNdobol Solo Raya"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0F2C26]">
              <svg
                viewBox="0 0 36 36"
                className="h-5 w-5"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M18 4L30 9.5V18.5C30 25.7 24.8 31.3 18 33C11.2 31.3 6 25.7 6 18.5V9.5L18 4Z"
                  stroke="#F7F6F5"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <line
                  x1="18"
                  y1="8.5"
                  x2="18"
                  y2="21.5"
                  stroke="#C86432"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <path d="M14 21.5L18 27L22 21.5H14Z" fill="#C86432" />
              </svg>
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-xl font-extrabold tracking-[0.06em] text-[#161B1A] uppercase">
                ORAN<span className="text-[#0F2C26]">DOBOL</span>
              </span>
              <span className="hidden text-xs font-medium text-[#586360] sm:inline">
                by <strong className="font-semibold text-[#C86432]">Solo Raya</strong>
              </span>
            </div>
          </button>

          {/* Desktop Flat Nav Links with Block's 2px Terracotta Active Underline */}
          <nav
            className="hidden h-[76px] items-stretch gap-6 lg:flex"
            aria-label="Navigasi Workspace OraNdobol"
          >
            {NAV_ITEMS.map((item) => {
              const active = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={active ? 'page' : undefined}
                  onClick={() => handleSelectView(item.id)}
                  className={cn(
                    'relative inline-flex items-center gap-1.5 text-sm font-medium transition-colors focus-visible:outline-none',
                    active
                      ? 'font-semibold text-[#161B1A]'
                      : 'text-[#586360] hover:text-[#161B1A]',
                  )}
                >
                  <span>{item.label}</span>
                  {item.liveDot && (
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-[#0D8A62]"
                      title="Simulasi escrow aktif"
                    />
                  )}
                  {item.id === 'bids' && compareCount > 0 && (
                    <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[#EFEBE9] px-1 font-mono text-[10px] font-bold text-[#161B1A]">
                      {compareCount}
                    </span>
                  )}
                  {active && (
                    <motion.span
                      layoutId="orandobol-block-nav-underline"
                      transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-[#C86432]"
                    />
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Right: Utility Actions + Crisp Block-Style Primary Rectangular CTA */}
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
            onClick={() => handleSelectView('discover')}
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
      <div className="border-t border-[#EFEBE9] bg-white px-2 py-1.5 lg:hidden">
        <div className="mx-auto grid max-w-2xl grid-cols-4 gap-1">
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
              Mulai Proyek Gratis
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
