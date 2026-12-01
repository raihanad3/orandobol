import { useState } from 'react';
import { ArrowRight, Menu, Scale, X } from 'lucide-react';

interface NavbarProps {
  compareCount: number;
  onOpenCompare: () => void;
  onOpenBrief: () => void;
}

const NAV_LINKS = [
  { href: '#direktori', label: 'Direktori Solo Raya' },
  { href: '#portofolio-terbukti', label: 'Portofolio Terbukti' },
  { href: '#kalkulator-rab', label: 'Kalkulator RAB' },
  { href: '#standar-verifikasi', label: 'Standar Verifikasi' },
];

export function Navbar({
  compareCount,
  onOpenCompare,
  onOpenBrief,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E6E2D8] bg-[#F8F7F4]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a
          href="#"
          className="group flex items-center gap-2.5 focus:outline-none"
          aria-label="Beranda OraNdobol Solo Raya"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0F2C26] shadow-sm transition-transform duration-200 group-hover:scale-[1.03]">
            <svg
              viewBox="0 0 36 36"
              className="h-6 w-6"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M18 4L30 9.5V18.5C30 25.7 24.8 31.3 18 33C11.2 31.3 6 25.7 6 18.5V9.5L18 4Z"
                stroke="#F8F7F4"
                strokeWidth="1.9"
                strokeLinejoin="round"
              />
              <line
                x1="18"
                y1="8.5"
                x2="18"
                y2="21.5"
                stroke="#C86432"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path d="M14 21.5L18 27L22 21.5H14Z" fill="#C86432" />
              <circle cx="18" cy="10" r="1.4" fill="#F8F7F4" />
            </svg>
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="text-lg font-extrabold tracking-tight text-[#0F2C26]">
                OraNdobol
              </span>
              <span className="hidden rounded-full border border-[#0D8A62]/25 bg-[#EAF3F0] px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-[#0D8A62] uppercase sm:inline-flex">
                Solo Raya
              </span>
            </div>
            <span className="text-[11px] font-medium text-[#586360]">
              Audit Fisik &amp; Kepastian RAB
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Navigasi Utama">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-[#161B1A]/80 transition-colors hover:text-[#0F2C26]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          {compareCount > 0 && (
            <button
              type="button"
              onClick={onOpenCompare}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#0F2C26]/20 bg-[#EAF3F0] px-3 py-2 text-xs font-bold text-[#0F2C26] transition-colors hover:bg-[#dcebe6]"
            >
              <Scale className="h-3.5 w-3.5 text-[#0D8A62]" />
              <span>Bandingkan</span>
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#0F2C26] font-mono text-[11px] text-white">
                {compareCount}
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenBrief}
            className="hidden cursor-pointer items-center gap-2 rounded-xl bg-[#C86432] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-[#B05326] active:scale-[0.98] sm:inline-flex"
          >
            <span>Ajukan Proyek</span>
            <ArrowRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-[#E6E2D8] bg-white p-2 text-[#161B1A] lg:hidden"
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E6E2D8] bg-[#F8F7F4] px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-2" aria-label="Navigasi Seluler">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-semibold text-[#161B1A] hover:bg-white"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenBrief();
              }}
              className="mt-2 inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#C86432] px-4 py-3 text-sm font-bold text-white"
            >
              <span>Ajukan Proyek Gratis</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
