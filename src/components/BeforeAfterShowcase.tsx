import { useRef, useState } from 'react';
import {
  ArrowLeftRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { BEFORE_AFTER_CASES } from '../data/contractors';
import { cn } from '../utils/cn';
import { formatRabDelta, formatRupiahShort } from '../utils/format';

interface BeforeAfterShowcaseProps {
  onOpenContractorById: (contractorId: string) => void;
}

type ViewMode = 'after' | 'before' | 'slider';

export function BeforeAfterShowcase({
  onOpenContractorById,
}: BeforeAfterShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewMode, setViewMode] = useState<ViewMode>('after');
  const [sliderPos, setSliderPos] = useState(52);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const activeCase = BEFORE_AFTER_CASES[activeIndex];
  const delta = formatRabDelta(activeCase.rabInitial, activeCase.rabActual);

  const handleStepCase = (direction: -1 | 1) => {
    setActiveIndex(
      (prev) => (prev + direction + BEFORE_AFTER_CASES.length) % BEFORE_AFTER_CASES.length,
    );
    setSliderPos(52);
  };

  const updatePositionFromClientX = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const rawPct = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.min(94, Math.max(6, Math.round(rawPct)));
    setSliderPos(clamped);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (viewMode !== 'slider') return;
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || viewMode !== 'slider') return;
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setIsDragging(false);
    e.currentTarget.releasePointerCapture(e.pointerId);
  };

  return (
    <section
      id="portofolio-terbukti"
      className="border-b border-[#E8C5B5] bg-white"
    >
      <div className="block-rail-frame px-4 py-14 sm:px-9 sm:py-20">
        {/* BuildZoom-Style Header with Carousel Arrows */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#C86432] uppercase">
              Bukti Lapangan &amp; Audit Fisik
            </span>
            <h2 className="mt-2 text-2xl font-normal tracking-tight text-[#161B1A] sm:text-4xl">
              Proyek selesai bersama <strong className="font-bold">OraNdobol</strong>
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <span className="mr-2 font-mono text-xs font-semibold text-[#586360] tabular-nums">
              0{activeIndex + 1} / 0{BEFORE_AFTER_CASES.length}
            </span>
            <button
              type="button"
              onClick={() => handleStepCase(-1)}
              aria-label="Proyek sebelumnya"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#DCD5CE] bg-white text-[#161B1A] transition-colors hover:border-[#0F2C26] hover:bg-[#F7F6F5]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => handleStepCase(1)}
              aria-label="Proyek berikutnya"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#DCD5CE] bg-white text-[#161B1A] transition-colors hover:border-[#0F2C26] hover:bg-[#F7F6F5]"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* BuildZoom Top-Left BEFORE / AFTER / SLIDER Segmented Control Directly Above Card */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
          <div
            className="inline-flex overflow-hidden rounded-lg border border-[#DCD5CE] bg-[#F7F6F5] p-0.5 text-xs font-bold tracking-wider uppercase"
            role="tablist"
            aria-label="Mode tampilan foto proyek"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'before'}
              onClick={() => setViewMode('before')}
              className={cn(
                'rounded-md px-4 py-2 transition-colors',
                viewMode === 'before'
                  ? 'bg-[#0F2C26] text-white'
                  : 'text-[#586360] hover:text-[#161B1A]',
              )}
            >
              Sebelum (Audit)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'after'}
              onClick={() => setViewMode('after')}
              className={cn(
                'rounded-md px-4 py-2 transition-colors',
                viewMode === 'after'
                  ? 'bg-[#C86432] text-white'
                  : 'text-[#586360] hover:text-[#161B1A]',
              )}
            >
              Sesudah (Jadi)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'slider'}
              onClick={() => setViewMode('slider')}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-md px-4 py-2 transition-colors',
                viewMode === 'slider'
                  ? 'bg-[#161B1A] text-white'
                  : 'text-[#586360] hover:text-[#161B1A]',
              )}
            >
              <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Geser</span>
            </button>
          </div>

          {/* Quick Project Dots / Names */}
          <div className="flex flex-wrap gap-2">
            {BEFORE_AFTER_CASES.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveIndex(idx);
                  setSliderPos(52);
                }}
                className={cn(
                  'rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors',
                  idx === activeIndex
                    ? 'border-[#0F2C26] bg-[#0F2C26] text-white'
                    : 'border-[#DCD5CE] bg-white text-[#586360] hover:border-[#0F2C26] hover:text-[#161B1A]',
                )}
              >
                {item.category}
              </button>
            ))}
          </div>
        </div>

        {/* Main Split Showcase Card (BuildZoom Clean Layout, Zero Cluttered Badges on Photo) */}
        <article className="mt-3 overflow-hidden rounded-xl border border-[#DCD5CE] bg-white shadow-[0_18px_40px_-20px_rgba(15,44,38,0.14)]">
          <div className="grid lg:grid-cols-12">
            {/* Left: Crisp Architectural Photo or Drag Slider */}
            <div className="flex flex-col border-b border-[#EFEBE9] lg:col-span-7 lg:border-r lg:border-b-0">
              <div
                ref={containerRef}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                className={cn(
                  'relative aspect-[16/10] w-full overflow-hidden bg-[#161B1A] select-none',
                  viewMode === 'slider' && 'cursor-ew-resize touch-none',
                )}
              >
                {viewMode === 'after' && (
                  <img
                    src={activeCase.afterImage}
                    alt={`${activeCase.projectTitle} hasil jadi terverifikasi`}
                    className="h-full w-full object-cover"
                    draggable={false}
                  />
                )}

                {viewMode === 'before' && (
                  <img
                    src={activeCase.beforeImage}
                    alt={`${activeCase.projectTitle} tahap konstruksi lapangan`}
                    className="h-full w-full object-cover"
                    draggable={false}
                  />
                )}

                {viewMode === 'slider' && (
                  <>
                    <img
                      src={activeCase.afterImage}
                      alt={`${activeCase.projectTitle} setelah selesai`}
                      className="pointer-events-none h-full w-full object-cover"
                      draggable={false}
                    />
                    <img
                      src={activeCase.beforeImage}
                      alt={`${activeCase.projectTitle} saat audit konstruksi lapangan`}
                      style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                      className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                      draggable={false}
                    />
                    <div
                      style={{ left: `${sliderPos}%` }}
                      className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_12px_rgba(0,0,0,0.45)]"
                    >
                      <div className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#C86432] text-white shadow-lg">
                        <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Clean Footer Strip Below Photo (Never Overlaps Image) */}
              <div className="flex flex-col justify-between gap-2 bg-[#F7F6F5] px-5 py-3 text-xs text-[#586360] sm:flex-row sm:items-center">
                <span>
                  {viewMode === 'before'
                    ? activeCase.beforeCaption
                    : viewMode === 'after'
                      ? activeCase.afterCaption
                      : `Kiri: Konstruksi (${sliderPos}%) · Kanan: Hasil Jadi`}
                </span>
                {viewMode === 'slider' ? (
                  <input
                    type="range"
                    min={6}
                    max={94}
                    value={sliderPos}
                    onChange={(e) => setSliderPos(Number(e.target.value))}
                    aria-label="Geser pembanding foto konstruksi dan hasil akhir"
                    className="orandobol-range w-36"
                  />
                ) : (
                  <span className="shrink-0 font-mono text-[11px] font-semibold text-[#0F2C26]">
                    Audit ID: {activeCase.auditId}
                  </span>
                )}
              </div>
            </div>

            {/* Right: BuildZoom Clean Project Metadata + Client Quote */}
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
              <div>
                <h3 className="text-xl font-bold text-[#161B1A]">
                  {activeCase.projectTitle}
                </h3>

                {/* Structured BuildZoom Key-Value Specs */}
                <dl className="mt-4 space-y-1.5 border-b border-[#EFEBE9] pb-4 text-sm">
                  <div className="flex flex-wrap gap-1.5">
                    <dt className="font-semibold text-[#161B1A]">Klien:</dt>
                    <dd className="text-[#586360]">{activeCase.clientName}</dd>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    <dt className="font-semibold text-[#161B1A]">Kontraktor:</dt>
                    <dd>
                      <button
                        type="button"
                        onClick={() => onOpenContractorById(activeCase.contractorId)}
                        className="font-semibold text-[#C86432] underline decoration-[#C86432]/50 underline-offset-4 hover:text-[#B05326]"
                      >
                        {activeCase.contractorName}
                      </button>
                    </dd>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    <dt className="font-semibold text-[#161B1A]">Lokasi:</dt>
                    <dd className="text-[#586360]">
                      {activeCase.location} ({activeCase.areaM2} m² ·{' '}
                      {activeCase.yearCompleted})
                    </dd>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    <dt className="font-semibold text-[#161B1A]">Anggaran:</dt>
                    <dd className="font-mono font-bold text-[#0F2C26] tabular-nums">
                      {formatRupiahShort(activeCase.rabActual)}{' '}
                      <span className="font-sans text-xs font-semibold text-[#0D8A62]">
                        ({delta.label} dari RAB {formatRupiahShort(activeCase.rabInitial)})
                      </span>
                    </dd>
                  </div>
                </dl>

                {/* Client Testimonial Quote */}
                <blockquote className="mt-4 text-sm leading-relaxed text-[#586360]">
                  &ldquo;{activeCase.clientQuote}&rdquo;
                </blockquote>

                {/* Compact Verified Material Specs */}
                <div className="mt-5 space-y-1.5">
                  <div className="text-[11px] font-bold tracking-wider text-[#586360] uppercase">
                    Material Terverifikasi Lapangan
                  </div>
                  {activeCase.materialAudits.map((mat) => (
                    <div
                      key={mat.component}
                      className="flex items-start gap-2 text-xs text-[#586360]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0D8A62]"
                        aria-hidden="true"
                      />
                      <span>
                        <strong className="text-[#161B1A]">{mat.component}:</strong>{' '}
                        {mat.spec}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Clean Footer Action */}
              <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#EFEBE9] pt-4">
                <span className="text-xs text-[#586360]">
                  Kurator: <strong className="text-[#161B1A]">{activeCase.inspectorName}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => onOpenContractorById(activeCase.contractorId)}
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-[#0F2C26] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#174037]"
                >
                  <span>Buka Dossier</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
