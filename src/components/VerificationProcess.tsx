import { useState } from 'react';
import {
  ArrowRight,
  Building2,
  Calculator,
  Coffee,
  Hammer,
  Home,
  Plus,
  Store,
} from 'lucide-react';
import type { AppView, ProjectCategory } from '../types/contractor';
import { cn } from '../utils/cn';

interface VerificationProcessProps {
  onOpenBrief: () => void;
  onOpenStudio: (preset?: { category?: ProjectCategory }) => void;
  onNavigateView: (view: AppView) => void;
}

interface FaqItem {
  question: string;
  answer: string;
  actionLabel?: string;
  actionType?: 'studio' | 'directory' | 'bids' | 'workspace' | 'brief';
}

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

const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Bagaimana cara kerja OraNdobol?',
    answer:
      'Anda cukup menceritakan rencana bangunan atau menghitung kisaran biaya awal di Studio RAB. Kurator teknik sipil kami kemudian membantu merapikan spesifikasi material SNI, mencocokkan Anda dengan 3 kontraktor Solo Raya yang lulus audit lapangan, menyamakan format penawaran RAB secara berdampingan, dan menjaga pembayaran termin lewat rekening escrow hingga serah terima.',
    actionLabel: 'Hitung estimasi awal di Studio RAB',
    actionType: 'studio',
  },
  {
    question: 'Di wilayah mana saja OraNdobol beroperasi?',
    answer:
      'OraNdobol melayani seluruh 7 kabupaten dan kota di eks-Karesidenan Surakarta (Solo Raya): Kota Surakarta, Kabupaten Sukoharjo (termasuk Solo Baru dan Kartasura), Karanganyar (termasuk Colomadu dan Tawangmangu), Boyolali, Klaten, Sragen, serta Wonogiri.',
  },
  {
    question: 'Jenis renovasi dan pekerjaan bangunan apa saja yang dilayani?',
    answer:
      'Kami menangani renovasi total, penambahan lantai, perombakan ruang keluarga, dapur, dan kamar mandi, perbaikan atap serta struktur, hingga penataan ulang fasad dan interior hunian agar anggaran tetap terukur.',
  },
  {
    question:
      'Apakah OraNdobol melayani bangun rumah baru, kos-kosan, atau proyek komersial?',
    answer:
      'Ya. Selain renovasi hunian, mitra kontraktor kami mencakup pembangunan rumah tinggal 1 hingga 3 lantai dari nol, kos eksklusif dekat kampus, villa, kafe dan resto, hingga ruko dan kantor bertingkat dengan dukungan struktur beton bertulang.',
  },
  {
    question: 'Apa peran Kurator Sipil OraNdobol dan bagaimana mereka membantu?',
    answer:
      'Kurator Sipil adalah pendamping teknik independen yang memihak pemilik proyek. Mereka memeriksa kewajaran harga satuan Solo Raya, menandai item pekerjaan yang sengaja dihilangkan pada penawaran kontraktor, mengecek kesesuaian diameter besi SNI serta mutu beton cor di lokasi, dan meninjau setiap usulan kerja tambah sebelum Anda menyetujuinya.',
    actionLabel: 'Lihat cara audit 3 penawaran RAB',
    actionType: 'bids',
  },
  {
    question: 'Bagaimana standar kurasi 5 lapis untuk menyeleksi kontraktor?',
    answer:
      'Setiap kontraktor melewati 5 lapis pemeriksaan berkala: (1) audit legalitas NIB/OSS RBA, SBUJK aktif, dan rekening resmi badan usaha, (2) survei langsung kantor serta gudang alat di Solo Raya, (3) inspeksi fisik bangunan terdahulu termasuk uji mutu beton dan ukur besi, (4) wawancara klien lama beserta audit selisih RAB awal vs akhir, serta (5) pemantauan kepatuhan termin. Kontraktor dengan catatan Risiko Ndobol diblokir dari pencocokan proyek.',
    actionLabel: 'Buka direktori 14 kontraktor Solo Raya',
    actionType: 'directory',
  },
  {
    question: 'Berapa lama waktu pencocokan hingga menerima penawaran kontraktor?',
    answer:
      'Estimasi RAB indikatif bisa langsung Anda susun dalam hitungan menit di Studio RAB. Setelah berkonsultasi singkat dengan Kurator, kami memperkenalkan 3 kontraktor paling relevan dalam 2 hingga 3 hari kerja, lalu penawaran RAB rinci disiapkan segera setelah survei lokasi selesai.',
  },
  {
    question:
      'Bagaimana perlindungan dana Escrow, gerbang addendum, dan retensi 90 hari bekerja?',
    answer:
      'Dana pembangunan disimpan di rekening bersama (escrow) dan baru cair per termin setelah foto progres lapangan serta bukti merek material SNI Anda setujui. RAB terkunci sejak awal sehingga tidak ada tagihan tambah sepihak tanpa persetujuan addendum tertulis. Sebesar 5% nilai kontrak juga ditahan selama 90 hari pasca serah terima kunci sebagai dana retensi perbaikan bocor atau retak rambut.',
    actionLabel: 'Lihat simulasi Workspace Escrow',
    actionType: 'workspace',
  },
  {
    question:
      'Di mana saya bisa melihat proyek selesai dan rekam jejak audit sebelumnya?',
    answer:
      'Anda dapat meninjau perbandingan foto sebelum dan sesudah pada bagian Proyek Selesai, membuka peta persebaran proyek Solo Raya, atau mengecek dossier lengkap tiap kontraktor yang memuat riwayat PBG/IMB, skor akurasi RAB, dan ulasan pemilik proyek terdahulu.',
    actionLabel: 'Jelajahi direktori & dossier audit',
    actionType: 'directory',
  },
  {
    question:
      'Saya arsitek, desainer interior, atau kontraktor. Bagaimana cara bekerja sama dengan OraNdobol?',
    answer:
      'Arsitek dan konsultan dapat merujuk klien untuk pendampingan lelang RAB serta pengawasan eksekusi lapangan. Kontraktor berbadan usaha di Solo Raya juga dapat mengajukan jadwal audit fisik 5 lapis agar masuk dalam jaringan mitra terverifikasi OraNdobol.',
    actionLabel: 'Hubungi tim kurator OraNdobol',
    actionType: 'brief',
  },
];

export function VerificationProcess({
  onOpenBrief,
  onOpenStudio,
  onNavigateView,
}: VerificationProcessProps) {
  const [selectedServiceIdx, setSelectedServiceIdx] = useState<number | null>(
    null,
  );
  const [hoveredServiceIdx, setHoveredServiceIdx] = useState<number | null>(
    null,
  );
  const [servicePrompt, setServicePrompt] = useState('');

  const activeTile =
    selectedServiceIdx !== null
      ? SERVICE_TILES[selectedServiceIdx]
      : SERVICE_TILES[0];

  const handleServiceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeTile.target === 'bids') {
      onNavigateView('bids');
    } else {
      onOpenStudio({ category: activeTile.category });
    }
  };

  const handleFaqAction = (actionType: NonNullable<FaqItem['actionType']>) => {
    if (actionType === 'brief') {
      onOpenBrief();
      return;
    }
    if (actionType === 'studio') {
      onOpenStudio();
      return;
    }
    onNavigateView(actionType);
  };

  return (
    <>
      {/* 1. Asymmetric Slanted Service Prompt Band Placed Directly Above FAQ */}
      <section className="relative overflow-hidden border-b border-[#E8C5B5] bg-white py-14 sm:py-20">
        {/* Asymmetric Slanted Trapezoid Backdrop (Left Taller, Gently Tapers Right) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-3 bottom-3 sm:top-5 sm:bottom-5"
          style={{
            clipPath: 'polygon(0% 0%, 42% 1.5%, 100% 10.5%, 100% 88%, 0% 100%)',
            background:
              'linear-gradient(104deg, #FBF6F2 0%, #F5E8DE 58%, #EED9CB 100%)',
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1400px] px-4 py-10 sm:px-9 sm:py-14">
          <form onSubmit={handleServiceSubmit} className="mx-auto max-w-4xl">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:gap-5">
              <label
                htmlFor="service-prompt-input"
                className="shrink-0 text-2xl font-normal tracking-tight text-[#161B1A] sm:text-[28px]"
              >
                Saya butuh bantuan untuk
              </label>
              <input
                id="service-prompt-input"
                type="text"
                value={servicePrompt}
                onChange={(e) => setServicePrompt(e.target.value)}
                placeholder="misal: Bangun Rumah 2 Lantai SNI"
                className="w-full max-w-md border-b-2 border-[#C86432] bg-transparent pb-1 text-2xl font-normal text-[#0F2C26] placeholder:text-[#586360]/60 focus:outline-none sm:text-[28px]"
              />
            </div>

            <p className="mt-5 text-xs text-[#586360]">
              Ketik rencana bangunan Anda atau pilih salah satu layanan di bawah:
            </p>

            {/* Square White Service Tiles with Scale Lift + Luminous Ambient Glow on Hover */}
            <div
              className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6"
              onMouseLeave={() => setHoveredServiceIdx(null)}
            >
              {SERVICE_TILES.map((tile, idx) => {
                const Icon = tile.icon;
                const isHighlighted =
                  hoveredServiceIdx !== null
                    ? hoveredServiceIdx === idx
                    : selectedServiceIdx === idx;
                return (
                  <button
                    key={tile.label}
                    type="button"
                    aria-pressed={selectedServiceIdx === idx}
                    onMouseEnter={() => setHoveredServiceIdx(idx)}
                    onFocus={() => setHoveredServiceIdx(idx)}
                    onBlur={() => setHoveredServiceIdx(null)}
                    onClick={() => {
                      setSelectedServiceIdx(idx);
                      setServicePrompt(tile.promptText);
                    }}
                    className={cn(
                      'relative flex aspect-square flex-col items-center justify-center rounded-md bg-white px-3 py-4 text-center transition-all duration-200 ease-out focus:outline-none',
                      isHighlighted
                        ? 'z-20 -translate-y-1.5 scale-[1.08] shadow-[0_18px_34px_-6px_rgba(200,100,50,0.34),0_4px_16px_-2px_rgba(200,100,50,0.20)]'
                        : 'z-0 shadow-[0_3px_14px_-4px_rgba(15,44,38,0.09)]',
                    )}
                  >
                    <Icon
                      strokeWidth={1.5}
                      className={cn(
                        'h-7 w-7 transition-colors duration-200',
                        isHighlighted ? 'text-[#C86432]' : 'text-[#3F4846]',
                      )}
                      aria-hidden="true"
                    />
                    <span
                      className={cn(
                        'mt-3 text-xs leading-snug transition-colors duration-200',
                        isHighlighted
                          ? 'font-semibold text-[#C86432]'
                          : 'font-medium text-[#3F4846]',
                      )}
                    >
                      {tile.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-8">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-md bg-[#C86432] px-6 py-3 text-sm font-semibold text-white shadow-[0_6px_18px_-6px_rgba(200,100,50,0.55)] transition-colors hover:bg-[#B05326]"
              >
                <span>
                  {activeTile.target === 'bids'
                    ? 'Bandingkan 3 Penawaran RAB'
                    : 'Hitung Estimasi di Studio RAB'}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* 2. Block Renovation Minimalist 2-Column FAQ Section */}
      <section
        id="standar-verifikasi"
        aria-labelledby="faq-heading"
        className="border-b border-[#E8C5B5] bg-[#F7F6F5]"
      >
        <div className="block-rail-frame px-5 py-16 sm:px-9 sm:py-24">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Column: Clean Uncluttered Heading Vertically Balanced Like Block Renovation */}
            <div className="lg:sticky lg:top-28 lg:col-span-5 lg:pt-28">
              <h2
                id="faq-heading"
                className="text-2xl font-normal tracking-tight text-[#161B1A] sm:text-3xl lg:text-[32px]"
              >
                Pertanyaan yang sering diajukan
              </h2>
            </div>

            {/* Right Column: Hairline-Divided Native <details> Accordion */}
            <div className="divide-y divide-[#DCD5CE] border-b border-[#DCD5CE] lg:col-span-7">
              {FAQ_ITEMS.map((item) => (
                <details key={item.question} className="orandobol-faq-item group">
                  <summary className="orandobol-faq-summary flex cursor-pointer items-center justify-between gap-6 py-6 text-left text-[15px] leading-snug font-normal text-[#161B1A] transition-colors hover:text-[#C86432] focus-visible:ring-2 focus-visible:ring-[#0F2C26] focus-visible:outline-none sm:text-[17px]">
                    <span>{item.question}</span>
                    <Plus
                      strokeWidth={1.5}
                      className="orandobol-faq-plus h-5 w-5 shrink-0 text-[#586360] transition-transform duration-200 ease-out"
                      aria-hidden="true"
                    />
                  </summary>

                  <div className="pr-8 pb-6 text-sm leading-relaxed text-[#586360]">
                    <p>{item.answer}</p>
                    {item.actionLabel && item.actionType && (
                      <button
                        type="button"
                        onClick={() => handleFaqAction(item.actionType!)}
                        className="mt-3.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#C86432] transition-colors hover:text-[#B05326] hover:underline"
                      >
                        <span>{item.actionLabel}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
