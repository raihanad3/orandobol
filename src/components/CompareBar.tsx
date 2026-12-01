import { ArrowRight, Scale, Trash2, X } from 'lucide-react';
import type { Contractor } from '../types/contractor';

interface CompareBarProps {
  contractors: Contractor[];
  onRemove: (id: string) => void;
  onClear: () => void;
  onOpenCompare: () => void;
}

export function CompareBar({
  contractors,
  onRemove,
  onClear,
  onOpenCompare,
}: CompareBarProps) {
  if (contractors.length === 0) return null;

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-4 z-40 px-3 sm:px-4"
      role="region"
      aria-label="Panel perbandingan kontraktor"
    >
      <div className="animate-tray pointer-events-auto mx-auto w-full max-w-5xl rounded-2xl border border-white/15 bg-[#0F2C26] p-3.5 text-white shadow-[0_20px_48px_-12px_rgba(15,44,38,0.65)] sm:px-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1.5 pr-1 text-xs font-bold text-[#6EE7B7]">
              <Scale className="h-4 w-4" />
              <span>Bandingkan ({contractors.length}/4):</span>
            </div>

            {contractors.map((item) => {
              const dotColor =
                item.qualityTier === 'unggul'
                  ? 'bg-[#4ADE80]'
                  : item.qualityTier === 'cukup'
                    ? 'bg-[#FBBF24]'
                    : 'bg-[#F87171]';

              return (
                <span
                  key={item.id}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-2.5 py-1.5 text-xs font-semibold text-white"
                >
                  <span className={`h-2 w-2 shrink-0 rounded-full ${dotColor}`} />
                  <span className="max-w-[145px] truncate">{item.name}</span>
                  <button
                    type="button"
                    onClick={() => onRemove(item.id)}
                    aria-label={`Hapus ${item.name} dari perbandingan`}
                    className="cursor-pointer rounded-full p-0.5 text-white/70 hover:bg-white/15 hover:text-white"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              );
            })}
          </div>

          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClear}
              className="inline-flex cursor-pointer items-center gap-1 rounded-xl px-3 py-2 text-xs font-semibold text-[#EAF3F0]/80 hover:bg-white/10 hover:text-white"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>

            <button
              type="button"
              onClick={onOpenCompare}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#C86432] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#B05326]"
            >
              <span>
                {contractors.length === 1
                  ? 'Lihat Tabel (Pilih 1 Lagi)'
                  : 'Bandingkan Detail'}
              </span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
