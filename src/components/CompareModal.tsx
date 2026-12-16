import {
  AlertTriangle,
  Award,
  BadgeCheck,
  CheckCircle2,
  MinusCircle,
  Scale,
  ShieldAlert,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import type { Contractor } from '../types/contractor';
import { formatRupiahShort } from '../utils/format';
import { NativeDialog } from './ui/NativeDialog';

interface CompareModalProps {
  isOpen: boolean;
  contractors: Contractor[];
  onClose: () => void;
  onRemove: (id: string) => void;
  onRequestQuote: (contractor: Contractor) => void;
}

export function CompareModal({
  isOpen,
  contractors,
  onClose,
  onRemove,
  onRequestQuote,
}: CompareModalProps) {
  const maxScore = Math.max(...contractors.map((c) => c.antiNdobolScore), 0);
  const maxRab = Math.max(...contractors.map((c) => c.rabAccuracyPct), 0);
  const maxOnTime = Math.max(...contractors.map((c) => c.onTimePct), 0);
  const maxWarranty = Math.max(...contractors.map((c) => c.warrantyYears), 0);

  return (
    <NativeDialog
      open={isOpen}
      onClose={onClose}
      ariaLabelledBy="compare-modal-title"
      className="max-w-6xl"
    >
      <div className="flex max-h-[90dvh] w-full flex-col overflow-hidden rounded-3xl border border-[#E6E2D8] bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E6E2D8] bg-[#F8F7F4] px-5 py-4 sm:px-7">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0F2C26] text-white">
              <Scale className="h-4 w-4" aria-hidden="true" />
            </div>
            <div>
              <h1
                id="compare-modal-title"
                className="text-lg font-extrabold text-[#161B1A]"
              >
                Perbandingan Head-to-Head Kontraktor Solo Raya
              </h1>
              <p className="text-xs text-[#586360]">
                Sorotan hijau menandai metrik unggul, sementara sorotan merah menandai
                indikator risiko tinggi / ndobol.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup perbandingan"
            className="rounded-full border border-[#E6E2D8] bg-white p-2 text-[#161B1A] hover:bg-[#F8F7F4]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-auto p-5 sm:p-7">
          {contractors.length === 0 ? (
            <div className="py-12 text-center text-sm text-[#586360]">
              Belum ada kontraktor yang dipilih untuk dibandingkan.
            </div>
          ) : (
            <>
              {contractors.length === 1 && (
                <div className="mb-4 rounded-2xl border border-[#C86432]/30 bg-[#FDF1EB] px-4 py-3 text-xs font-semibold text-[#B05326]">
                  Baru 1 kontraktor dipilih. Tutup jendela ini dan klik tombol{' '}
                  <strong>&ldquo;Bandingkan&rdquo;</strong> pada 1–3 kontraktor lain di
                  direktori agar perbandingan terlihat jelas.
                </div>
              )}

              <div className="orandobol-table-wrapper">
                <table className="w-full min-w-[680px] text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#E6E2D8]">
                      <th className="w-48 py-3 pr-4 font-bold text-[#586360] uppercase">
                        Metrik Audit
                      </th>
                      {contractors.map((c) => (
                        <th key={c.id} className="min-w-[200px] px-4 py-3 align-top">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <span className="font-mono text-[10px] font-bold text-[#586360]">
                                {c.verificationId}
                              </span>
                              <div className="mt-0.5 text-sm font-extrabold text-[#161B1A]">
                                {c.name}
                              </div>
                              <div className="mt-0.5 text-[11px] font-medium text-[#586360]">
                                {c.headquarters}
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => onRemove(c.id)}
                              title="Hapus dari perbandingan"
                              className="rounded-lg p-1.5 text-[#586360] hover:bg-[#FDF2F2] hover:text-[#C23B3B]"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E6E2D8]">
                    <tr>
                      <td className="py-3.5 pr-4 font-bold text-[#161B1A]">
                        Status &amp; Kualitas Audit
                      </td>
                      {contractors.map((c) => (
                        <td key={c.id} className="px-4 py-3.5">
                          {c.qualityTier === 'unggul' && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#EAF3F0] px-2.5 py-1 text-[11px] font-bold text-[#0D8A62]">
                              <BadgeCheck className="h-3.5 w-3.5" />
                              Sangat Bagus (Unggul)
                            </span>
                          )}
                          {c.qualityTier === 'cukup' && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF3C7] px-2.5 py-1 text-[11px] font-bold text-[#92400E]">
                              <MinusCircle className="h-3.5 w-3.5" />
                              Cukup (B Aja)
                            </span>
                          )}
                          {c.qualityTier === 'buruk' && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#FDF2F2] px-2.5 py-1 text-[11px] font-bold text-[#C23B3B]">
                              <ShieldAlert className="h-3.5 w-3.5" />
                              Risiko Ndobol (Jelek)
                            </span>
                          )}
                        </td>
                      ))}
                    </tr>

                    <tr>
                      <td className="py-3.5 pr-4 font-bold text-[#161B1A]">
                        Skor Anti-Ndobol
                      </td>
                      {contractors.map((c) => {
                        const isBest =
                          contractors.length > 1 &&
                          c.antiNdobolScore === maxScore &&
                          c.antiNdobolScore >= 80;
                        const isRisk = c.antiNdobolScore < 50;
                        return (
                          <td
                            key={c.id}
                            className={`px-4 py-3.5 ${
                              isRisk
                                ? 'bg-[#FDF2F2]/80'
                                : isBest
                                  ? 'bg-[#EAF3F0]/60'
                                  : ''
                            }`}
                          >
                            <div className="flex flex-wrap items-center gap-2">
                              <span
                                className={`font-mono text-base font-extrabold tabular-nums ${
                                  isRisk ? 'text-[#C23B3B]' : 'text-[#0F2C26]'
                                }`}
                              >
                                {c.antiNdobolScore}/100
                              </span>
                              {isBest && (
                                <span className="inline-flex items-center gap-1 rounded-full bg-[#0D8A62] px-2 py-0.5 text-[10px] font-bold text-white">
                                  <Award className="h-3 w-3" />
                                  Unggul
                                </span>
                              )}
                              {isRisk && (
                                <span className="inline-flex items-center gap-1 rounded-full bg-[#C23B3B] px-2 py-0.5 text-[10px] font-bold text-white">
                                  <AlertTriangle className="h-3 w-3" />
                                  Waspada
                                </span>
                              )}
                            </div>
                          </td>
                        );
                      })}
                    </tr>

                    <tr>
                      <td className="py-3.5 pr-4 font-bold text-[#161B1A]">
                        Akurasi RAB Awal vs Akhir
                      </td>
                      {contractors.map((c) => {
                        const isBest =
                          contractors.length > 1 &&
                          c.rabAccuracyPct === maxRab &&
                          c.rabAccuracyPct >= 90;
                        const isRisk = c.rabAccuracyPct < 75;
                        return (
                          <td
                            key={c.id}
                            className={`px-4 py-3.5 font-mono font-bold tabular-nums ${
                              isRisk
                                ? 'bg-[#FDF2F2]/80 text-[#C23B3B]'
                                : isBest
                                  ? 'bg-[#EAF3F0]/60 text-[#0D8A62]'
                                  : 'text-[#161B1A]'
                            }`}
                          >
                            {c.rabAccuracyPct.toFixed(1).replace('.', ',')}%
                          </td>
                        );
                      })}
                    </tr>

                    <tr>
                      <td className="py-3.5 pr-4 font-bold text-[#161B1A]">
                        Ketepatan Waktu Jadwal
                      </td>
                      {contractors.map((c) => {
                        const isBest =
                          contractors.length > 1 &&
                          c.onTimePct === maxOnTime &&
                          c.onTimePct >= 85;
                        const isRisk = c.onTimePct < 55;
                        return (
                          <td
                            key={c.id}
                            className={`px-4 py-3.5 font-mono font-bold tabular-nums ${
                              isRisk
                                ? 'bg-[#FDF2F2]/80 text-[#C23B3B]'
                                : isBest
                                  ? 'bg-[#EAF3F0]/60 text-[#0D8A62]'
                                  : 'text-[#161B1A]'
                            }`}
                          >
                            {c.onTimePct}%
                          </td>
                        );
                      })}
                    </tr>

                    <tr>
                      <td className="py-3.5 pr-4 font-bold text-[#161B1A]">
                        Kisaran Biaya / m²
                      </td>
                      {contractors.map((c) => (
                        <td key={c.id} className="px-4 py-3.5">
                          <div
                            className={`font-mono font-bold tabular-nums ${
                              c.qualityTier === 'buruk'
                                ? 'text-[#C23B3B]'
                                : 'text-[#161B1A]'
                            }`}
                          >
                            {formatRupiahShort(c.priceMinPerM2)} –{' '}
                            {formatRupiahShort(c.priceMaxPerM2)}
                          </div>
                          {c.qualityTier === 'buruk' && (
                            <span className="text-[10px] font-semibold text-[#C23B3B]">
                              *Harga pancingan di bawah standar SNI
                            </span>
                          )}
                        </td>
                      ))}
                    </tr>

                    <tr>
                      <td className="py-3.5 pr-4 font-bold text-[#161B1A]">
                        Garansi Struktur Tertulis
                      </td>
                      {contractors.map((c) => {
                        const isBest =
                          contractors.length > 1 &&
                          c.warrantyYears === maxWarranty &&
                          c.warrantyYears >= 5;
                        const isRisk = c.warrantyYears === 0;
                        return (
                          <td
                            key={c.id}
                            className={`px-4 py-3.5 font-mono font-bold tabular-nums ${
                              isRisk
                                ? 'bg-[#FDF2F2]/80 text-[#C23B3B]'
                                : isBest
                                  ? 'bg-[#EAF3F0]/60 text-[#0D8A62]'
                                  : 'text-[#161B1A]'
                            }`}
                          >
                            {c.warrantyYears === 0
                              ? 'Tidak Ada (0 Thn)'
                              : `${c.warrantyYears} Tahun`}
                          </td>
                        );
                      })}
                    </tr>

                    <tr>
                      <td className="py-3.5 pr-4 font-bold text-[#161B1A]">
                        Rating &amp; Sengketa
                      </td>
                      {contractors.map((c) => (
                        <td key={c.id} className="px-4 py-3.5">
                          <div className="flex items-center gap-2">
                            <span className="inline-flex items-center gap-1 font-mono font-bold">
                              <Star className="h-3.5 w-3.5 fill-[#C86432] text-[#C86432]" />
                              {c.rating.toFixed(1)}
                            </span>
                            {c.disputeCount === 0 ? (
                              <span className="inline-flex items-center gap-1 font-bold text-[#0D8A62]">
                                <CheckCircle2 className="h-3.5 w-3.5" />0 Kasus
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 font-bold text-[#C23B3B]">
                                <AlertTriangle className="h-3.5 w-3.5" />
                                {c.disputeCount} Sengketa
                              </span>
                            )}
                          </div>
                        </td>
                      ))}
                    </tr>

                    <tr>
                      <td className="py-4 pr-4 font-bold text-[#161B1A]">
                        Langkah Lanjut
                      </td>
                      {contractors.map((c) => (
                        <td key={c.id} className="px-4 py-4">
                          {c.qualityTier === 'buruk' ? (
                            <span className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#C23B3B]/35 bg-[#FDF2F2] px-3 py-2.5 text-center text-[11px] font-bold text-[#C23B3B]">
                              <ShieldAlert className="h-3.5 w-3.5 shrink-0" />
                              Pengajuan Diblokir
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={() => onRequestQuote(c)}
                              className="w-full rounded-xl bg-[#C86432] px-3.5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#B05326]"
                            >
                              Minta Penawaran
                            </button>
                          )}
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      </div>
    </NativeDialog>
  );
}
