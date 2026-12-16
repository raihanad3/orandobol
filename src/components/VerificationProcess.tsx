import { useState } from 'react';
import {
  ArrowRight,
  Building2,
  Calculator,
  CheckCircle2,
  Coffee,
  Hammer,
  Home,
  Store,
} from 'lucide-react';
import { VERIFICATION_STAGES } from '../data/contractors';
import type { AppView, ProjectCategory } from '../types/contractor';
import { cn } from '../utils/cn';

interface VerificationProcessProps {
  onOpenBrief: () => void;
  onOpenStudio: (preset?: { category?: ProjectCategory }) => void;
  onNavigateView: (view: AppView) => void;
}

const PROTECTIONS_ROWS = [
  {
    title: 'Escrow Termin Berbasis Bukti Foto',
    desc: 'Dana disimpan aman di rekening bersama dan baru cair ke kontraktor setelah foto progres dan cek material SNI Anda setujui.',
  },
  {
    title: 'Jaminan Harga & Gerbang Addendum',
    desc: 'RAB terkunci di awal kontrak. Kontraktor tidak dapat menagih biaya tambah sepihak tanpa audit kewajaran harga kurator dan persetujuan tertulis Anda.',
  },
  {
    title: 'Kurasi Fisik 5 Lapis Solo Raya',
    desc: 'Verifikasi legalitas NIB/SIUJK, wawancara klien lama, kunjungan proyek sedang berjalan, serta pengecekan merek material terpasang.',
  },
  {
    title: 'Dana Retensi Pemeliharaan 90 Hari',
    desc: 'Sebesar 5% nilai kontrak ditahan selama 3 bulan pasca serah terima kunci untuk menjamin perbaikan gratis bila muncul bocor atau retak rambut.',
  },
];

const SERVICE_TILES: Array<{
  label: string;
  promptText: string;
  category?: ProjectCategory;
  target: 'studio' | 'bids';
  icon: typeof Home;
}> = [
  {
    label: 'Bangun Rumah',
    promptText: 'Bangun Rumah 2 Lantai SNI',
    category: 'Rumah Tinggal',
    target: 'studio',
    icon: Home,
  },
  {
    label: 'Renovasi Total',
    promptText: 'Renovasi Total & Tambah Lantai',
    category: 'Renovasi',
    target: 'studio',
    icon: Hammer,
  },
  {
    label: 'Kafe & Resto',
    promptText: 'Bangun Kafe & Interior Komersial',
    category: 'Kafe & Resto',
    target: 'studio',
    icon: Coffee,
  },
  {
    label: 'Ruko & Kantor',
    promptText: 'Pembangunan Ruko & Kantor 3 Lantai',
    category: 'Ruko & Kantor',
    target: 'studio',
    icon: Store,
  },
  {
    label: 'Kos & Villa',
    promptText: 'Bangun Kos Eksklusif Dekat Kampus',
    category: 'Kos & Villa',
    target: 'studio',
    icon: Building2,
  },
  {
    label: 'Audit RAB Luar',
    promptText: 'Cek Celah RAB & Bandingkan 3 Tawaran',
    target: 'bids',
    icon: Calculator,
  },
];

export function VerificationProcess({
  onOpenBrief,
  onOpenStudio,
  onNavigateView,
}: VerificationProcessProps) {
  const [selectedServiceIdx, setSelectedServiceIdx] = useState(0);
  const [servicePrompt, setServicePrompt] = useState(SERVICE_TILES[0].promptText);

  const activeTile = SERVICE_TILES[selectedServiceIdx] ?? SERVICE_TILES[0];

  const handleServiceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeTile.target === 'bids') {
      onNavigateView('bids');
    } else {
      onOpenStudio({ category: activeTile.category });
    }
  };

  return (
    <>
      {/* 1. Block Renovation Warm Sand Protections Panel (#E9E6DD) */}
      <section
        id="standar-verifikasi"
        className="border-b border-[#E8C5B5] bg-[#F7F6F5]"
      >
        <div className="block-rail-frame px-4 py-14 sm:px-9 sm:py-20">
          <div className="rounded-2xl bg-[#E9E6DD] p-7 sm:p-11">
            <div className="grid items-start gap-10 lg:grid-cols-12">
              {/* Left 50%: Editorial Intro + Taupe Secondary CTA */}
              <div className="lg:col-span-5">
                <span className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#C86432] uppercase">
                  Proteksi OraNdobol
                </span>
                <h2 className="mt-2.5 text-2xl font-normal tracking-tight text-[#161B1A] sm:text-4xl">
                  Bangun tenang dengan perlindungan dana &amp; kontrak
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#586360]">
                  Kami menggabungkan keterbukaan data lapangan ala BuildZoom dengan
                  eksekusi pembayaran bertahap ala Block Renovation agar Anda memegang
                  kendali penuh atas mutu dan anggaran.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigateView('workspace')}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#CDC3B9] px-5 py-3 text-xs font-semibold text-[#161B1A] transition-colors hover:bg-[#bfb4a8]"
                  >
                    <span>Simulasikan Escrow Proyek</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={onOpenBrief}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C86432] underline decoration-[#C86432]/60 underline-offset-4 hover:text-[#B05326]"
                  >
                    <span>Konsultasi proyek Anda</span>
                  </button>
                </div>
              </div>

              {/* Right 50%: 4 Stacked Hairline-Separated Protection Rows */}
              <div className="divide-y divide-[#CDC3B9] border-t border-[#CDC3B9] lg:col-span-7 lg:border-t-0">
                {PROTECTIONS_ROWS.map((item) => (
                  <div key={item.title} className="py-5 first:pt-0 last:pb-0">
                    <h3 className="text-base font-semibold text-[#161B1A]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#586360]">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 2. Block 2-Card Vetting Standards Summary on Warm Stone */}
          <div className="mt-8 rounded-2xl bg-[#EFEBE9] p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <span className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#C86432] uppercase">
                  Standar Kurasi 5 Lapis
                </span>
                <h3 className="mt-1 text-xl font-medium text-[#161B1A]">
                  Bagaimana kontraktor Solo Raya lolos seleksi OraNdobol
                </h3>
              </div>
              <span className="font-mono text-xs text-[#586360]">
                5 tahap audit · diperbarui berkala
              </span>
            </div>

            <div className="mt-6 grid gap-5 md:grid-cols-2">
              <div className="rounded-xl border border-[#DCD5CE] bg-white p-6">
                <div className="font-mono text-[11px] font-bold tracking-[0.12em] text-[#C86432] uppercase">
                  01–02 · Legalitas &amp; Rekam Jejak Fisik
                </div>
                <div className="mt-4 space-y-4">
                  {VERIFICATION_STAGES.slice(0, 2).map((stage) => (
                    <div key={stage.step} className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#0D8A62]"
                        aria-hidden="true"
                      />
                      <div>
                        <div className="text-sm font-bold text-[#161B1A]">
                          {stage.title}
                        </div>
                        <p className="mt-0.5 text-xs leading-relaxed text-[#586360]">
                          {stage.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-[#DCD5CE] bg-white p-6">
                <div className="font-mono text-[11px] font-bold tracking-[0.12em] text-[#C86432] uppercase">
                  03–05 · Audit RAB, Material SNI &amp; Escrow
                </div>
                <div className="mt-4 space-y-4">
                  {VERIFICATION_STAGES.slice(2).map((stage) => (
                    <div key={stage.step} className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#0D8A62]"
                        aria-hidden="true"
                      />
                      <div>
                        <div className="text-sm font-bold text-[#161B1A]">
                          {stage.title}
                        </div>
                        <p className="mt-0.5 text-xs leading-relaxed text-[#586360]">
                          {stage.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. BuildZoom Interactive Service Prompt Band ("Saya butuh bantuan untuk | ...") */}
      <section className="border-b border-[#E8C5B5] bg-[#EFEBE9]/60">
        <div className="block-rail-frame px-4 py-14 sm:px-9 sm:py-18">
          <form onSubmit={handleServiceSubmit} className="mx-auto max-w-4xl">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline">
              <label
                htmlFor="service-prompt-input"
                className="shrink-0 text-xl font-medium text-[#161B1A] sm:text-2xl"
              >
                Saya butuh bantuan untuk
              </label>
              <input
                id="service-prompt-input"
                type="text"
                value={servicePrompt}
                onChange={(e) => setServicePrompt(e.target.value)}
                placeholder="misal: Bangun Rumah 2 Lantai di Colomadu"
                className="w-full border-b-2 border-[#C86432] bg-transparent pb-1.5 text-xl font-normal text-[#0F2C26] placeholder:text-[#586360]/60 focus:outline-none sm:text-2xl"
              />
            </div>

            <p className="mt-3 text-xs text-[#586360]">
              Ketik rencana bangunan Anda atau pilih salah satu layanan di bawah:
            </p>

            {/* Horizontal Square Service Tiles (BuildZoom Style) */}
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {SERVICE_TILES.map((tile, idx) => {
                const Icon = tile.icon;
                const active = idx === selectedServiceIdx;
                return (
                  <button
                    key={tile.label}
                    type="button"
                    onClick={() => {
                      setSelectedServiceIdx(idx);
                      setServicePrompt(tile.promptText);
                    }}
                    className={cn(
                      'flex flex-col items-center justify-center rounded-xl border bg-white px-3 py-5 text-center transition-all',
                      active
                        ? 'border-[#C86432] shadow-sm ring-1 ring-[#C86432]'
                        : 'border-[#DCD5CE] hover:border-[#0F2C26]',
                    )}
                  >
                    <Icon
                      className={cn(
                        'h-6 w-6',
                        active ? 'text-[#C86432]' : 'text-[#586360]',
                      )}
                      aria-hidden="true"
                    />
                    <span className="mt-2.5 text-xs font-semibold text-[#161B1A]">
                      {tile.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-lg bg-[#C86432] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#B05326]"
              >
                <span>
                  {activeTile.target === 'bids'
                    ? 'Buka Audit 3 Penawaran RAB'
                    : 'Hitung Estimasi di Studio RAB'}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
