import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeftRight,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { BEFORE_AFTER_CASES } from '../data/contractors';
import type { BeforeAfterCase } from '../types/contractor';
import { cn } from '../utils/cn';
import { formatRabDelta, formatRupiahShort } from '../utils/format';

interface BeforeAfterShowcaseProps {
  onOpenContractorById: (contractorId: string) => void;
}

type ViewMode = 'after' | 'before' | 'slider';

interface SlideCardProps {
  item: BeforeAfterCase;
  slideNumber: number;
  totalSlides: number;
  isActive: boolean;
  viewMode: ViewMode;
  sliderPos: number;
  onChangeMode: (caseId: string, mode: ViewMode) => void;
  onChangeSliderPos: (caseId: string, pos: number) => void;
  onOpenContractorById: (contractorId: string) => void;
}

function BeforeAfterSlideCard({
  item,
  slideNumber,
  totalSlides,
  isActive,
  viewMode,
  sliderPos,
  onChangeMode,
  onChangeSliderPos,
  onOpenContractorById,
}: SlideCardProps) {
  const [isDragging, setIsDragging] = useState(false);
  const photoRef = useRef<HTMLDivElement>(null);
  const delta = formatRabDelta(item.rabInitial, item.rabActual);

  const updatePositionFromClientX = (clientX: number) => {
    const rect = photoRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const rawPct = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.min(94, Math.max(6, Math.round(rawPct)));
    onChangeSliderPos(item.id, clamped);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (viewMode !== 'slider') return;
    e.stopPropagation();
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
    <div
      role="group"
      aria-roledescription="slide"
      aria-label={`${slideNumber} dari ${totalSlides}: ${item.projectTitle}`}
      style={{ flex: '0 0 var(--slide-w)', width: 'var(--slide-w)' }}
      className={cn(
        'shrink-0 transition-opacity duration-500 ease-out',
        isActive ? 'opacity-100' : 'opacity-40 hover:opacity-75',
      )}
    >
      {/* Independent Per-Panel BEFORE / AFTER / GESER Bar (never shifts carousel) */}
      <div className="mb-2.5 flex items-center justify-between gap-2">
        <div
          className="inline-flex overflow-hidden rounded-[3px] border border-[#EFEBE9] bg-white text-[11px] font-bold tracking-wider uppercase shadow-[0_4px_14px_-4px_rgba(15,44,38,0.12)]"
          role="tablist"
          aria-label={`Mode tampilan foto ${item.projectTitle}`}
        >
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'before'}
            onClick={(e) => {
              e.stopPropagation();
              onChangeMode(item.id, 'before');
            }}
            className={cn(
              'px-3.5 py-2 transition-colors focus-visible:ring-2 focus-visible:ring-[#0F2C26] focus-visible:outline-none focus-visible:ring-inset',
              viewMode === 'before'
                ? 'bg-[#0F2C26] text-white'
                : 'text-[#586360] hover:bg-[#F7F6F5] hover:text-[#161B1A]',
            )}
          >
            Sebelum
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'after'}
            onClick={(e) => {
              e.stopPropagation();
              onChangeMode(item.id, 'after');
            }}
            className={cn(
              'px-3.5 py-2 transition-colors focus-visible:ring-2 focus-visible:ring-[#0F2C26] focus-visible:outline-none focus-visible:ring-inset',
              viewMode === 'after'
                ? 'bg-[#C86432] text-white'
                : 'text-[#586360] hover:bg-[#F7F6F5] hover:text-[#161B1A]',
            )}
          >
            Sesudah
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'slider'}
            onClick={(e) => {
              e.stopPropagation();
              onChangeMode(item.id, 'slider');
            }}
            className={cn(
              'inline-flex items-center gap-1.5 border-l border-[#EFEBE9] px-3.5 py-2 transition-colors focus-visible:ring-2 focus-visible:ring-[#0F2C26] focus-visible:outline-none focus-visible:ring-inset',
              viewMode === 'slider'
                ? 'bg-[#161B1A] text-white'
                : 'text-[#586360] hover:bg-[#F7F6F5] hover:text-[#161B1A]',
            )}
          >
            <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Geser</span>
          </button>
        </div>
      </div>

      {/* BuildZoom Split Project Card */}
      <article
        className={cn(
          'overflow-hidden rounded-lg border border-[#EFEBE9] bg-white transition-shadow duration-500',
          isActive
            ? 'shadow-[0_22px_54px_-18px_rgba(15,44,38,0.18)]'
            : 'shadow-[0_10px_28px_-14px_rgba(15,44,38,0.12)]',
        )}
      >
        <div className="grid lg:h-[370px] lg:grid-cols-12">
          {/* Left: Architectural Photo or Interactive Drag Slider */}
          <div className="relative flex flex-col bg-[#161B1A] lg:col-span-7">
            <div
              ref={photoRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className={cn(
                'relative aspect-[16/11] w-full flex-1 overflow-hidden select-none lg:aspect-auto',
                viewMode === 'slider' && 'cursor-ew-resize touch-none',
              )}
            >
              {viewMode === 'after' && (
                <img
                  src={item.afterImage}
                  alt={`${item.projectTitle} sesudah selesai`}
                  className="h-full w-full object-cover"
                  draggable={false}
                />
              )}

              {viewMode === 'before' && (
                <img
                  src={item.beforeImage}
                  alt={`${item.projectTitle} tahap konstruksi`}
                  className="h-full w-full object-cover"
                  draggable={false}
                />
              )}

              {viewMode === 'slider' && (
                <>
                  <img
                    src={item.afterImage}
                    alt={`${item.projectTitle} sesudah selesai`}
                    className="pointer-events-none h-full w-full object-cover"
                    draggable={false}
                  />
                  <img
                    src={item.beforeImage}
                    alt={`${item.projectTitle} tahap konstruksi`}
                    style={{
                      clipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
                    }}
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                    draggable={false}
                  />
                  <div
                    style={{ left: `${sliderPos}%` }}
                    className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_12px_rgba(0,0,0,0.45)]"
                  >
                    <div className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#C86432] text-white shadow-lg">
                      <ArrowLeftRight
                        className="h-4 w-4"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Compact Range Slider Bar Only in 'Geser' Mode */}
            {viewMode === 'slider' && (
              <div className="flex items-center justify-between gap-3 bg-[#161B1A]/95 px-4 py-2 text-[11px] text-white/85">
                <span>Konstruksi ({sliderPos}%)</span>
                <input
                  type="range"
                  min={6}
                  max={94}
                  value={sliderPos}
                  onChange={(e) =>
                    onChangeSliderPos(item.id, Number(e.target.value))
                  }
                  aria-label={`Geser pembanding foto ${item.projectTitle}`}
                  className="orandobol-range max-w-[160px] flex-1"
                />
                <span>Hasil Jadi</span>
              </div>
            )}
          </div>

          {/* Right: Clean BuildZoom Metadata + Client Quote */}
          <div className="flex flex-col justify-between p-6 sm:p-7 lg:col-span-5">
            <div>
              <h3 className="text-lg leading-snug font-bold text-[#161B1A]">
                {item.projectTitle}
              </h3>

              <dl className="mt-3.5 space-y-1 text-xs leading-relaxed">
                <div className="flex flex-wrap gap-1">
                  <dt className="font-semibold text-[#161B1A]">Klien:</dt>
                  <dd className="text-[#586360]">
                    {item.clientName.split(' (')[0]}
                  </dd>
                </div>
                <div className="flex flex-wrap gap-1">
                  <dt className="font-semibold text-[#161B1A]">Kontraktor:</dt>
                  <dd>
                    <button
                      type="button"
                      onClick={() => onOpenContractorById(item.contractorId)}
                      className="text-left font-semibold text-[#C86432] hover:underline"
                    >
                      {item.contractorName}
                    </button>
                  </dd>
                </div>
                <div className="flex flex-wrap gap-1">
                  <dt className="font-semibold text-[#161B1A]">Lokasi:</dt>
                  <dd className="text-[#586360]">{item.location}</dd>
                </div>
                <div className="flex flex-wrap gap-1">
                  <dt className="font-semibold text-[#161B1A]">Anggaran:</dt>
                  <dd className="font-mono font-semibold text-[#0F2C26] tabular-nums">
                    {formatRupiahShort(item.rabActual)}{' '}
                    <span className="font-sans text-[11px] font-medium text-[#0D8A62]">
                      ({delta.label})
                    </span>
                  </dd>
                </div>
              </dl>

              <blockquote className="mt-4 text-xs leading-relaxed text-[#586360] sm:text-[13px]">
                &ldquo;{item.clientQuote}&rdquo;
              </blockquote>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-[#EFEBE9] pt-3.5 text-[11px] text-[#586360]">
              <span>
                {item.areaM2} m² · {item.actualMonths} bln
              </span>
              <button
                type="button"
                onClick={() => onOpenContractorById(item.contractorId)}
                className="font-semibold text-[#C86432] hover:underline"
              >
                Lihat Dossier →
              </button>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}

export function BeforeAfterShowcase({
  onOpenContractorById,
}: BeforeAfterShowcaseProps) {
  const total = BEFORE_AFTER_CASES.length;
  // Tripled track [copy0, copy1, copy2] allows continuous looping glide in both directions
  const trackSlides = [
    ...BEFORE_AFTER_CASES,
    ...BEFORE_AFTER_CASES,
    ...BEFORE_AFTER_CASES,
  ];

  const [trackIndex, setTrackIndex] = useState(total);
  const [isInstant, setIsInstant] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [panelModes, setPanelModes] = useState<Record<string, ViewMode>>({});
  const [panelSliders, setPanelSliders] = useState<Record<string, number>>({});
  const trackRef = useRef<HTMLDivElement>(null);

  const activeCaseIndex = ((trackIndex % total) + total) % total;

  // Re-enable smooth glide right after an invisible boundary normalization snap
  useEffect(() => {
    if (!isInstant) return;
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        setIsInstant(false);
      });
    });
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, [isInstant]);

  const handleStep = (direction: -1 | 1) => {
    setHasInteracted(true);
    setIsInstant(false);
    setTrackIndex((prev) => {
      const next = prev + direction;
      // Guard against rapid-clicking past the outer buffer before transitionEnd runs
      if (next < 1 || next > trackSlides.length - 2) {
        return (((next % total) + total) % total) + total;
      }
      return next;
    });
  };

  const handleJumpToSlide = (targetLogicalIndex: number) => {
    setHasInteracted(true);
    setIsInstant(false);
    setTrackIndex(total + targetLogicalIndex);
  };

  const handleTrackTransitionEnd = (e: React.TransitionEvent<HTMLDivElement>) => {
    if (e.target !== trackRef.current || e.propertyName !== 'transform') return;
    if (trackIndex < total || trackIndex >= total * 2) {
      const normalized = (((trackIndex % total) + total) % total) + total;
      setIsInstant(true);
      setTrackIndex(normalized);
    }
  };

  const handleChangePanelMode = (caseId: string, mode: ViewMode) => {
    setPanelModes((prev) => ({ ...prev, [caseId]: mode }));
  };

  const handleChangePanelSlider = (caseId: string, pos: number) => {
    setPanelSliders((prev) => ({ ...prev, [caseId]: pos }));
  };

  return (
    <section
      id="portofolio-terbukti"
      aria-roledescription="carousel"
      aria-label="Proyek selesai bersama OraNdobol"
      className="relative overflow-x-clip border-b border-[#E8C5B5] bg-white py-14 sm:py-20"
    >
      {/* Centered BuildZoom Heading */}
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
        <h2 className="text-2xl font-normal tracking-tight text-[#161B1A] sm:text-4xl">
          Proyek selesai bersama <strong className="font-bold">OraNdobol</strong>
        </h2>
      </div>

      {/* True Continuous Horizontal Sliding Carousel Track */}
      <div className="bz-carousel-viewport relative mt-10 overflow-hidden pt-2 pb-10">
        {/* Edge-Pinned BuildZoom Dark Square Prev/Next Controls */}
        <button
          type="button"
          onClick={() => handleStep(-1)}
          aria-label="Proyek sebelumnya"
          className="absolute top-[54%] left-0 z-30 flex h-12 w-10 -translate-y-1/2 touch-manipulation items-center justify-center bg-[#161B1A]/75 text-white transition-colors hover:bg-[#161B1A] focus-visible:ring-2 focus-visible:ring-[#C86432] focus-visible:outline-none"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => handleStep(1)}
          aria-label="Proyek berikutnya"
          className="absolute top-[54%] right-0 z-30 flex h-12 w-10 -translate-y-1/2 touch-manipulation items-center justify-center bg-[#161B1A]/75 text-white transition-colors hover:bg-[#161B1A] focus-visible:ring-2 focus-visible:ring-[#C86432] focus-visible:outline-none"
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>

        {/* Sliding Flex Track Centered on trackIndex */}
        <div
          ref={trackRef}
          onTransitionEnd={handleTrackTransitionEnd}
          style={{
            gap: 'var(--slide-gap)',
            paddingLeft: 'calc(50% - var(--slide-w) / 2)',
            transform: `translate3d(calc(-1 * ${trackIndex} * (var(--slide-w) + var(--slide-gap))), 0, 0)`,
            transition: isInstant
              ? 'none'
              : 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1)',
            willChange: 'transform',
          }}
          className="flex items-end"
        >
          {trackSlides.map((item, slotIdx) => {
            const logicalIdx = slotIdx % total;
            const copyIdx = Math.floor(slotIdx / total);
            const isActive = slotIdx === trackIndex;
            const viewMode = panelModes[item.id] ?? 'after';
            const sliderPos = panelSliders[item.id] ?? 52;

            return (
              <BeforeAfterSlideCard
                key={`${item.id}-copy-${copyIdx}`}
                item={item}
                slideNumber={logicalIdx + 1}
                totalSlides={total}
                isActive={isActive}
                viewMode={viewMode}
                sliderPos={sliderPos}
                onChangeMode={handleChangePanelMode}
                onChangeSliderPos={handleChangePanelSlider}
                onOpenContractorById={onOpenContractorById}
              />
            );
          })}
        </div>
      </div>

      {/* Accessible Slide Markers + Slide Counter */}
      <div className="mx-auto flex max-w-4xl items-center justify-center gap-4 px-4">
        <nav
          aria-label="Pilih proyek selesai"
          className="flex items-center gap-2"
        >
          {BEFORE_AFTER_CASES.map((item, idx) => {
            const isCurrent = idx === activeCaseIndex;
            return (
              <button
                key={item.id}
                type="button"
                aria-label={`Tampilkan proyek ${idx + 1}: ${item.projectTitle}`}
                aria-current={isCurrent ? 'true' : undefined}
                onClick={() => handleJumpToSlide(idx)}
                className="flex h-7 items-center justify-center px-1 focus-visible:ring-2 focus-visible:ring-[#0F2C26] focus-visible:outline-none"
              >
                <span
                  className={cn(
                    'block h-2 rounded-full transition-all duration-300',
                    isCurrent
                      ? 'w-7 bg-[#C86432]'
                      : 'w-2 bg-[#DCD5CE] hover:bg-[#B8AFA6]',
                  )}
                />
              </button>
            );
          })}
        </nav>

        <span className="font-mono text-xs text-[#586360] tabular-nums">
          0{activeCaseIndex + 1} / 0{total}
        </span>
      </div>

      {/* Visually Hidden Polite Live Announcement */}
      <p className="sr-only" role="status" aria-live="polite">
        {hasInteracted
          ? `Proyek ${activeCaseIndex + 1} dari ${total}: ${BEFORE_AFTER_CASES[activeCaseIndex].projectTitle}`
          : ''}
      </p>
    </section>
  );
}
