import { ArrowRight, MapPin, ShieldCheck } from 'lucide-react';
import { SOLO_RAYA_AREAS } from '../data/contractors';

interface FooterProps {
  onOpenBrief: () => void;
}

export function Footer({ onOpenBrief }: FooterProps) {
  return (
    <footer className="bg-blueprint-dark border-t border-[#0F2C26] text-[#F8F7F4]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {/* Top CTA Banner */}
        <div className="flex flex-col justify-between gap-6 rounded-3xl border border-white/15 bg-white/5 p-6 backdrop-blur-xs md:flex-row md:items-center md:p-8">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold tracking-wider text-[#6EE7B7] uppercase">
              <ShieldCheck className="h-4 w-4" />
              Siap Membangun di Solo Raya Tanpa Drama?
            </span>
            <h2 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">
              Kirim Detail Rencana Bangunan, Dapatkan RAB Pembanding Terkurasi.
            </h2>
            <p className="mt-1.5 text-sm text-[#EAF3F0]/80">
              Gratis konsultasi awal dan rekomendasi maksimal 3 kontraktor berstatus
              Unggul di wilayah Surakarta, Sukoharjo, Karanganyar, Boyolali, Klaten,
              Sragen, maupun Wonogiri.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenBrief}
            className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#C86432] px-6 py-3.5 text-sm font-bold text-white shadow-md transition-colors hover:bg-[#B05326]"
          >
            <span>Ajukan Proyek Sekarang</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* Footer Grid */}
        <div className="mt-12 grid gap-8 border-t border-white/15 pt-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="text-xl font-extrabold tracking-tight text-white">
                OraNdobol
              </span>
              <span className="rounded-full border border-[#6EE7B7]/30 bg-[#0D8A62]/30 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#6EE7B7] uppercase">
                Edisi Solo Raya
              </span>
            </div>
            <p className="mt-3 max-w-md text-xs leading-relaxed text-[#EAF3F0]/75">
              Platform direktori kontraktor terkurasi dan portofolio bangunan terverifikasi
              untuk transparansi kualitas konstruksi dan kepastian anggaran di wilayah
              Solo Raya. Membantu pemilik rumah &amp; tempat usaha memilih mitra bangun
              yang amanah.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-medium text-[#EAF3F0]/85">
              <span>Prototipe Startup Solo Raya · 14 Data Dummy Simulasi 2026</span>
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-bold tracking-wider text-white uppercase">
              Navigasi
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-[#EAF3F0]/80">
              <li>
                <a href="#direktori" className="hover:text-white">
                  Direktori Solo Raya (14 Kontraktor)
                </a>
              </li>
              <li>
                <a href="#portofolio-terbukti" className="hover:text-white">
                  Portofolio &amp; Audit Fisik
                </a>
              </li>
              <li>
                <a href="#kalkulator-rab" className="hover:text-white">
                  Kalkulator RAB SNI
                </a>
              </li>
              <li>
                <a href="#standar-verifikasi" className="hover:text-white">
                  Standar Verifikasi 5 Lapis
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-bold tracking-wider text-white uppercase">
              Cakupan 7 Wilayah Solo Raya
            </h3>
            <ul className="mt-3 grid grid-cols-1 gap-2 text-xs text-[#EAF3F0]/80 sm:grid-cols-2">
              {SOLO_RAYA_AREAS.map((city) => (
                <li key={city} className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[#C86432]" />
                  <span>{city}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-white/10 pt-6 text-[11px] text-[#EAF3F0]/60 sm:flex-row">
          <span>
            © 2026 OraNdobol Solo Raya. Transparansi Kualitas &amp; Kepastian RAB.
          </span>
          <span>Data kontraktor pada prototipe ini bersifat simulasi/dummy.</span>
        </div>
      </div>
    </footer>
  );
}
