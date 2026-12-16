import { useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, Clock, X } from 'lucide-react';
import { STOCK_PHOTOS } from '../data/stockPhotos';
import type { AppView } from '../types/contractor';
import { NativeDialog } from './ui/NativeDialog';

interface ProjectGuidesSectionProps {
  onNavigateView: (view: AppView) => void;
}

interface EditorialGuide {
  id: string;
  topic: string;
  readTime: string;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  summaryLead: string;
  sections: Array<{
    heading: string;
    body: string;
  }>;
  checklist: string[];
  ctaLabel: string;
  ctaTarget: AppView;
}

const SOLO_RAYA_GUIDES: EditorialGuide[] = [
  {
    id: 'guide-celah-rab',
    topic: 'Panduan RAB',
    readTime: '4 menit baca',
    title: 'Cara membaca celah RAB sebelum menyetor uang muka',
    excerpt:
      'Tiga paket pekerjaan yang paling sering dihilangkan dari penawaran murah di Solo Raya, dan cara mengeceknya sebelum menandatangani SPK.',
    image: STOCK_PHOTOS.constructionHousesScaffold,
    imageAlt: 'Pemeriksaan struktur dan RAB bangunan di lapangan',
    summaryLead:
      'Penawaran borongan yang tampak 20% lebih murah dari harga pasar jarang berasal dari efisiensi kerja. Biasanya ada pos penting yang sengaja dikosongkan lalu ditagih terpisah saat bangunan sudah setengah jadi.',
    sections: [
      {
        heading: '1. Waspadai 3 pos yang sering hilang di kertas RAB',
        body: 'Di wilayah Solo Raya, tiga item yang paling kerap tidak dicantumkan adalah waterproofing dak dan kamar mandi lantai atas, paket instalasi listrik plus bio-septictank, serta pekerjaan drainase keliling dan buang puing. Jika ketiganya absen, pemilik rumah biasanya harus menambah dana Rp 60 juta hingga Rp 100 juta di luar kontrak.',
      },
      {
        heading: '2. Pastikan merek dan ukuran tertulis eksplisit',
        body: 'Hindari frasa seperti "besi setara 12 mm" atau "cat eksterior kualitas baik". Di dokumen RAB, merek material, ketebalan, serta tipe produk harus tertulis jelas (misalnya besi ulir Krakatau Steel Ø13, baja ringan 0,75 mm, atau kabel NYM Supreme) agar mudah dicek saat material tiba di lokasi.',
      },
      {
        heading: '3. Kenali ambang batas harga wajar SNI',
        body: 'Untuk rumah tinggal 2 lantai di Surakarta, Sukoharjo, atau Karanganyar, harga wajar tahun 2026 berada di kisaran Rp 4,7 juta sampai Rp 6,3 juta per m² tergantung finishing. Tawaran di bawah 82% dari batas bawah hampir selalu memicu pengurangan diameter besi atau permintaan biaya tambahan di tengah proyek.',
      },
    ],
    checklist: [
      'Minta seluruh penawaran dipecah minimal ke 8 paket kerja yang sama agar bisa dibandingkan setara.',
      'Pastikan pos waterproofing, instalasi MEP, dan pembersihan puing sudah masuk total anggaran.',
      'Tolak permintaan DP tunai di atas 25% sebelum gambar kerja dan jadwal termin disepakati tertulis.',
      'Cantumkan klausul bahwa perubahan harga hanya berlaku lewat Addendum yang Anda setujui.',
    ],
    ctaLabel: 'Lihat Contoh Audit 3 Penawaran RAB',
    ctaTarget: 'bids',
  },
  {
    id: 'guide-material-sni',
    topic: 'Standar Material',
    readTime: '5 menit baca',
    title: 'Memahami standar besi SNI dan beton untuk rumah 2 lantai',
    excerpt:
      'Panduan ringkas membedakan besi ulir SNI dari besi banci, serta kapan beton ready-mix lebih aman daripada adukan manual di lapangan.',
    image: STOCK_PHOTOS.modernHouseWhiteBalcony,
    imageAlt: 'Rumah tinggal 2 lantai berstruktur SNI di Solo Raya',
    summaryLead:
      'Finishing lantai atau cat dinding selalu bisa diperbarui beberapa tahun kemudian. Sebaliknya, kesalahan pada besi tulangan dan mutu beton bersifat permanen dan sangat mahal jika harus diperbaiki.',
    sections: [
      {
        heading: '1. Mengapa diameter besi harus diukur langsung dengan sigmat',
        body: 'Besi "banci" sering dijual dengan label 12 mm padahal diameter aslinya hanya 9,8 mm sampai 10,2 mm. Selisih sekitar 2 mm mengurangi luas penampang baja hingga lebih dari 30%. Minta kontraktor mengirim besi berlogo SNI jelas dan ukur langsung beberapa batang secara acak sebelum dirakit.',
      },
      {
        heading: '2. Beton Ready-Mix K-250 vs adukan manual (site-mix)',
        body: 'Untuk pengecoran plat dak lantai 2 dan balok bentang lebar di atas 4 meter, beton ready-mix K-250 jauh lebih konsisten dibanding adukan molen manual yang takaran airnya kerap tidak seragam. Di area tengah kota Solo yang jalannya sempit, pastikan akses truk mini-mixer sudah disurvei sejak awal.',
      },
      {
        heading: '3. Cara mengatur prioritas anggaran material',
        body: 'Jika anggaran terbatas, pertahankan kelas Menengah atau Premium pada struktur pondasi, kolom, atap baja ringan 0,75 mm, dan pipa air bersih. Penghematan jauh lebih aman dilakukan pada pilihan keramik, profil plafon, atau sanitair yang kelak mudah diganti tanpa membongkar struktur.',
      },
    ],
    checklist: [
      'Gunakan minimal besi ulir Ø13 SNI untuk tulangan utama kolom rumah 2 lantai.',
      'Simpan surat jalan resmi pabrik ready-mix dan nota asli toko bangunan tiap pengiriman.',
      'Lakukan uji tekan pipa air bersih (4 bar) sebelum dinding diplester dan ditutup keramik.',
      'Pastikan ketebalan baja ringan rangka atap minimal 0,75 mm dengan pelapis anti-karat.',
    ],
    ctaLabel: 'Simulasikan Komposisi Material di Studio RAB',
    ctaTarget: 'studio',
  },
  {
    id: 'guide-pbg-escrow',
    topic: 'Kontrak & Escrow',
    readTime: '3 menit baca',
    title: 'Aturan PBG, pembayaran 5 termin, dan retensi 90 hari',
    excerpt:
      'Bagaimana mengurus izin bangunan, membagi termin pembayaran berbasis bukti foto, dan memanfaatkan dana jaminan 5% saat musim hujan tiba.',
    image: STOCK_PHOTOS.modernVillaSerene,
    imageAlt: 'Hunian keluarga selesai serah terima di Solo Raya',
    summaryLead:
      'Banyak konflik proyek terjadi bukan karena niat buruk sejak hari pertama, melainkan karena jadwal pembayaran terlalu longgar dan tidak ada kesepakatan tertulis saat serah terima kunci.',
    sections: [
      {
        heading: '1. Pentingnya catatan PBG untuk legalitas aset',
        body: 'Persetujuan Bangunan Gedung (PBG) menggantikan IMB sebagai bukti bahwa desain struktur dan tata ruang bangunan mematuhi aturan daerah. Memiliki PBG sejak awal melindungi nilai jual rumah, mempermudah pengajuan KPR di kemudian hari, dan memastikan kontraktor bertanggung jawab atas gambar kerja.',
      },
      {
        heading: '2. Membagi pembayaran dalam 5 termin berbasis progres fisik',
        body: 'Alih-alih membayar berdasarkan tanggal kalender, bagi pembayaran sesuai capaian nyata: persiapan dan pondasi (20%), struktur lantai 2 (25%), dinding atap dan MEP kasar (25%), finishing hingga serah terima (25%), serta retensi pemeliharaan (5%). Kontraktor tetap lancar arus kasnya, sementara dana pemilik tidak pernah mendahului progres fisik.',
      },
      {
        heading: '3. Apa yang dicek selama masa retensi 90 hari',
        body: 'Cacat halus seperti rembesan talang, retak rambut pada acian, atau pintu yang memuai biasanya baru muncul setelah rumah ditempati dan terkena hujan lebat. Menahan 5% dana retensi selama 90 hari memastikan kontraktor kembali membereskan temuan tersebut tanpa biaya tambahan.',
      },
    ],
    checklist: [
      'Pastikan kontraktor menyerahkan gambar As-Built jalur pipa dan kabel saat serah terima kunci.',
      'Lakukan tes genangan air 48 jam di kamar mandi lantai 2 dan dak sebelum melepas termin 4.',
      'Cek fungsi ELCB panel listrik dan aliran seluruh saluran pembuangan hujan.',
      'Lepaskan dana retensi 5% hanya setelah seluruh daftar perbaikan (punch list) dinyatakan tuntas.',
    ],
    ctaLabel: 'Lihat Contoh Alur Escrow & Retensi',
    ctaTarget: 'workspace',
  },
];

export function ProjectGuidesSection({
  onNavigateView,
}: ProjectGuidesSectionProps) {
  const [activeGuide, setActiveGuide] = useState<EditorialGuide | null>(null);

  return (
    <section
      id="panduan-proyek"
      className="border-b border-[#E8C5B5] bg-[#F7F6F5]"
    >
      <div className="block-rail-frame px-4 py-14 sm:px-9 sm:py-20">
        {/* Clean Editorial Header Row */}
        <div className="border-b border-[#E8C5B5] pb-7">
          <span className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#C86432] uppercase">
            Panduan Pemilik Proyek Solo Raya
          </span>
          <div className="mt-2 flex flex-col justify-between gap-3 lg:flex-row lg:items-end">
            <h2 className="max-w-2xl text-2xl font-normal tracking-tight text-[#161B1A] sm:text-4xl">
              Bekal praktis sebelum Anda{' '}
              <strong className="font-bold">menandatangani kontrak</strong>
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-[#586360]">
              Catatan lapangan dari kurator teknik sipil kami untuk membantu Anda membaca
              RAB, memeriksa material SNI, dan menjaga arus pembayaran proyek.
            </p>
          </div>
        </div>

        {/* 3-Column Architectural Editorial Strip (Matches Block Renovation Clean 3-Up Grid) */}
        <div className="mt-9 grid gap-7 md:grid-cols-3">
          {SOLO_RAYA_GUIDES.map((guide) => (
            <article key={guide.id} className="group flex flex-col justify-between">
              <div>
                <button
                  type="button"
                  onClick={() => setActiveGuide(guide)}
                  className="block w-full overflow-hidden rounded-xl bg-[#EFEBE9] text-left focus-visible:ring-2 focus-visible:ring-[#0F2C26] focus-visible:outline-none"
                >
                  <img
                    src={guide.image}
                    alt={guide.imageAlt}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </button>

                <div className="mt-4 flex items-center gap-2 font-mono text-[11px] text-[#586360]">
                  <span className="font-bold text-[#0F2C26] uppercase">
                    {guide.topic}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3" aria-hidden="true" />
                    {guide.readTime}
                  </span>
                </div>

                <h3 className="mt-2 text-lg leading-snug font-bold text-[#161B1A]">
                  <button
                    type="button"
                    onClick={() => setActiveGuide(guide)}
                    className="text-left transition-colors hover:text-[#C86432]"
                  >
                    {guide.title}
                  </button>
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[#586360]">
                  {guide.excerpt}
                </p>
              </div>

              <div className="mt-4 pt-1">
                <button
                  type="button"
                  onClick={() => setActiveGuide(guide)}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#C86432] underline decoration-[#C86432]/60 underline-offset-4 transition-colors hover:text-[#B05326]"
                >
                  <span>Baca panduan</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Native <dialog> Editorial Guide Reader */}
      <NativeDialog
        open={Boolean(activeGuide)}
        onClose={() => setActiveGuide(null)}
        ariaLabelledBy="guide-reader-title"
        className="max-w-2xl"
      >
        {activeGuide ? (
          <div className="flex max-h-[90dvh] w-full flex-col overflow-hidden rounded-2xl border border-[#DCD5CE] bg-white shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-[#EFEBE9] bg-[#F7F6F5] px-6 py-5">
              <div>
                <div className="flex items-center gap-2 font-mono text-[11px] text-[#586360]">
                  <BookOpen className="h-3.5 w-3.5 text-[#C86432]" aria-hidden="true" />
                  <span className="font-bold text-[#C86432] uppercase">
                    {activeGuide.topic}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeGuide.readTime}</span>
                </div>
                <h2
                  id="guide-reader-title"
                  className="mt-1.5 text-xl leading-snug font-bold text-[#161B1A]"
                >
                  {activeGuide.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setActiveGuide(null)}
                aria-label="Tutup panduan"
                className="shrink-0 rounded-lg border border-[#DCD5CE] bg-white p-2 text-[#161B1A] hover:bg-[#EFEBE9]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 space-y-5 overflow-y-auto px-6 py-6">
              <p className="border-l-2 border-[#C86432] pl-4 text-sm leading-relaxed font-medium text-[#161B1A]">
                {activeGuide.summaryLead}
              </p>

              <div className="space-y-4">
                {activeGuide.sections.map((sec) => (
                  <div key={sec.heading}>
                    <h3 className="text-sm font-bold text-[#0F2C26]">
                      {sec.heading}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#586360]">
                      {sec.body}
                    </p>
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-[#DCD5CE] bg-[#F7F6F5] p-5">
                <div className="font-mono text-[11px] font-bold tracking-wider text-[#0F2C26] uppercase">
                  Ringkasan Ceklis Lapangan
                </div>
                <ul className="mt-3 space-y-2">
                  {activeGuide.checklist.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-[#161B1A]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#0D8A62]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EFEBE9] bg-[#F7F6F5] px-6 py-4">
              <button
                type="button"
                onClick={() => setActiveGuide(null)}
                className="rounded-lg border border-[#DCD5CE] bg-white px-4 py-2 text-xs font-semibold text-[#161B1A] hover:border-[#0F2C26]"
              >
                Tutup
              </button>
              <button
                type="button"
                onClick={() => {
                  const target = activeGuide.ctaTarget;
                  setActiveGuide(null);
                  onNavigateView(target);
                }}
                className="inline-flex items-center gap-2 rounded-lg bg-[#C86432] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#B05326]"
              >
                <span>{activeGuide.ctaLabel}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        ) : null}
      </NativeDialog>
    </section>
  );
}
