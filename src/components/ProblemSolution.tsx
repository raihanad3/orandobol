import { ArrowRight, Check, X } from 'lucide-react';
import { STOCK_PHOTOS } from '../data/stockPhotos';
import type { AppView } from '../types/contractor';

interface ProblemSolutionProps {
  onOpenBrief: () => void;
  onNavigateView: (view: AppView) => void;
}

const COMPARISON_ROWS: Array<{
  feature: string;
  withOrandobol: boolean;
  withoutOrandobol: boolean;
}> = [
  {
    feature: 'Hitung estimasi biaya SNI secara langsung sebelum menghubungi kontraktor',
    withOrandobol: true,
    withoutOrandobol: false,
  },
  {
    feature: 'Terima rekomendasi 3 kontraktor Solo Raya yang lulus audit lapangan',
    withOrandobol: true,
    withoutOrandobol: false,
  },
  {
    feature: 'Bandingkan penawaran RAB per paket kerja untuk menandai item yang hilang',
    withOrandobol: true,
    withoutOrandobol: false,
  },
  {
    feature: 'Didampingi kurator sipil lokal untuk cek merek besi SNI dan mutu beton',
    withOrandobol: true,
    withoutOrandobol: false,
  },
  {
    feature: 'Batasi biaya tambahan lewat gerbang persetujuan Addendum tertulis',
    withOrandobol: true,
    withoutOrandobol: false,
  },
  {
    feature: 'Cairkan termin via escrow berbasis foto progres, ditambah retensi 90 hari',
    withOrandobol: true,
    withoutOrandobol: false,
  },
];

export function ProblemSolution({
  onOpenBrief,
  onNavigateView,
}: ProblemSolutionProps) {
  return (
    <>
      {/* 1. Block Renovation Oversized Trust Metrics (2 White Cards x 2 Warm-Stone Inset Tiles) */}
      <section className="border-b border-[#E8C5B5] bg-[#F7F6F5]">
        <div className="block-rail-frame px-4 py-14 sm:px-9 sm:py-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#C86432] uppercase">
                Terukur di Lapangan Solo Raya
              </span>
              <h2 className="mt-2 text-2xl font-normal tracking-tight text-[#161B1A] sm:text-4xl">
                Dipercaya ratusan pemilik rumah &amp; usaha
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigateView('bids')}
              className="inline-flex shrink-0 self-start rounded-lg bg-[#DCD5CE] px-4 py-2.5 text-xs font-semibold text-[#161B1A] transition-colors hover:bg-[#CDC3B9] sm:self-auto"
            >
              Lihat studi kasus audit RAB
            </button>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {/* Left White Metric Card */}
            <div className="rounded-2xl border border-[#DCD5CE]/80 bg-white p-6 sm:p-8">
              <h3 className="text-lg font-medium text-[#161B1A]">
                Kepastian anggaran sebelum mulai
              </h3>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col justify-between rounded-xl bg-[#EFEBE9] p-6">
                  <div className="text-4xl font-normal tracking-tight text-[#C86432] tabular-nums sm:text-5xl">
                    88%
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#586360]">
                    proyek OraNdobol selesai dengan nol biaya tambahan di luar addendum
                    tertulis
                  </p>
                </div>

                <div className="flex flex-col justify-between rounded-xl bg-[#EFEBE9] p-6">
                  <div className="text-4xl font-normal tracking-tight text-[#C86432] tabular-nums sm:text-5xl">
                    96%
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#586360]">
                    proyek bertahan dalam deviasi kurang dari 5% dari RAB awal terkunci
                  </p>
                </div>
              </div>
            </div>

            {/* Right White Metric Card */}
            <div className="rounded-2xl border border-[#DCD5CE]/80 bg-white p-6 sm:p-8">
              <h3 className="text-lg font-medium text-[#161B1A]">
                Jaringan kontraktor teraudit &amp; akuntabel
              </h3>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col justify-between rounded-xl bg-[#EFEBE9] p-6">
                  <div className="text-4xl font-normal tracking-tight text-[#C86432] tabular-nums sm:text-5xl">
                    94%
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#586360]">
                    pemilik rumah memberi rating 4 hingga 5 bintang untuk mitra terverifikasi
                  </p>
                </div>

                <div className="flex flex-col justify-between rounded-xl bg-[#EFEBE9] p-6">
                  <div className="text-4xl font-normal tracking-tight text-[#C86432] tabular-nums sm:text-5xl">
                    90 Hr
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#586360]">
                    masa retensi dana 5% pasca serah terima untuk jaminan bocor &amp; retak
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Block Renovation Centered Razor-Clean With vs Without Comparison Table */}
      <section className="border-b border-[#E8C5B5] bg-[#F7F6F5]">
        <div className="block-rail-frame px-4 py-14 sm:px-9 sm:py-20">
          <h2 className="text-2xl font-normal tracking-tight text-[#161B1A] sm:text-4xl">
            Mengapa pemilik properti memilih OraNdobol
          </h2>

          <div className="mx-auto mt-10 max-w-4xl">
            <div className="grid grid-cols-12 items-end border-b border-[#DCD5CE] pb-4 text-center">
              <div className="col-span-6 text-left text-xs font-semibold tracking-wider text-[#586360] uppercase sm:col-span-8">
                Standar Pengamanan Proyek
              </div>
              <div className="col-span-3 text-sm font-semibold text-[#161B1A] sm:col-span-2">
                Dengan
                <br />
                OraNdobol
              </div>
              <div className="col-span-3 text-sm font-medium text-[#586360] sm:col-span-2">
                Tanpa
                <br />
                OraNdobol
              </div>
            </div>

            <ul className="divide-y divide-[#DCD5CE]">
              {COMPARISON_ROWS.map((row) => (
                <li
                  key={row.feature}
                  className="grid grid-cols-12 items-center py-5 text-sm"
                >
                  <div className="col-span-6 pr-3 leading-relaxed font-medium text-[#161B1A] sm:col-span-8 sm:pr-6">
                    {row.feature}
                  </div>
                  <div className="col-span-3 flex justify-center sm:col-span-2">
                    <span
                      className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#FDF1EB] text-[#C86432]"
                      aria-label="Tersedia dengan OraNdobol"
                    >
                      <Check className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="col-span-3 flex justify-center sm:col-span-2">
                    <span
                      className="inline-flex h-7 w-7 items-center justify-center text-[#9A958F]"
                      aria-label="Tidak tersedia tanpa OraNdobol"
                    >
                      <X className="h-4 w-4 stroke-[2]" aria-hidden="true" />
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 3. BuildZoom Asymmetric Editorial Consultant Callout */}
      <section className="border-b border-[#E8C5B5] bg-white">
        <div className="block-rail-frame px-4 py-14 sm:px-9 sm:py-20">
          <div className="mx-auto grid max-w-5xl items-center gap-6 lg:grid-cols-12">
            {/* Left Overlapping Editorial Typography Card */}
            <div className="relative z-10 rounded-xl border border-[#EFEBE9] bg-white p-7 shadow-[0_20px_48px_-20px_rgba(15,44,38,0.18)] sm:p-10 lg:col-span-6 lg:-mr-16">
              <p className="text-2xl leading-snug font-normal tracking-tight text-[#161B1A] sm:text-3xl">
                Membangun rumah sering menjadi pengeluaran terbesar seumur hidup. Jangan
                jalan sendiri tanpa pendamping teknik yang memihak Anda.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#586360]">
                Kurator teknik sipil OraNdobol membantu membaca celah RAB, mengecek
                diameter besi SNI dan mutu beton di lokasi, serta mendampingi hingga masa
                retensi selesai.
              </p>
              <button
                type="button"
                onClick={onOpenBrief}
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#C86432] transition-colors hover:text-[#B05326]"
              >
                <span>Jadwalkan konsultasi gratis dengan Kurator</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Right Architectural Photography */}
            <div className="overflow-hidden rounded-xl bg-[#EFEBE9] lg:col-span-6">
              <img
                src={STOCK_PHOTOS.modernHouseTwoStorey}
                alt="Konsultasi proyek rumah tinggal Solo Raya"
                loading="lazy"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
