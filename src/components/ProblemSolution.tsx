import { AlertTriangle, CheckCircle2, ShieldAlert, ShieldCheck } from 'lucide-react';

const RISK_ITEMS = [
  {
    title: 'Janji Harga Miring di Awal ("Banting Harga")',
    desc: 'Menawarkan Rp 2,9 jt/m² di awal agar Anda langsung setor DP, padahal tidak masuk akal untuk spek SNI.',
  },
  {
    title: 'Biaya Siluman & Membengkak di Tengah Jalan',
    desc: 'Pekerjaan belum 50% sudah minta tambah dana hingga +30% dengan alasan material naik atau gambar kurang jelas.',
  },
  {
    title: 'Downgrade Diam-Diam Saat Pemilik Tidak di Lokasi',
    desc: 'Besi tulangan Ø13 ditukar Ø10 banci, semen curah, atau pipa tipis yang baru terasa rusaknya 1 tahun kemudian.',
  },
  {
    title: 'Susah Dihubungi & Tidak Ada Bukti Proyek Nyata',
    desc: 'Hanya bermodal portofolio gambar 3D comotan internet; saat komplain pasca-serah terima, mandor dan pemilik usaha menghilang.',
  },
];

const GUARANTEE_ITEMS = [
  {
    title: 'RAB Itemized Terkunci Sebelum Teken Kontrak',
    desc: 'Setiap merek besi, ketebalan hebel, tipe kabel, dan volume kerja tercantum detail sejak hari pertama tanpa celah biaya tersembunyi.',
  },
  {
    title: 'Rekam Jejak Bangunan Fisik & Audit Selisih RAB',
    desc: 'Setiap kontraktor menampilkan bangunan yang benar-benar sudah dibangun lengkap dengan foto lapangan dan selisih anggaran riil.',
  },
  {
    title: 'Skor Anti-Ndobol & Testimoni Klien Terverifikasi',
    desc: 'Penilaian dihimpun langsung dari wawancara pemilik rumah/usaha terdahulu yang nomor kontraknya tervalidasi kurator.',
  },
  {
    title: 'Termin Berbasis Bukti Foto & Masa Retensi 90 Hari',
    desc: 'Dana dicairkan per tahap progres yang lulus cek kualitas, ditambah dana jaminan 5% selama 90 hari setelah serah terima kunci.',
  },
];

export function ProblemSolution() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-3xl text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E6E2D8] bg-white px-3 py-1 text-xs font-bold tracking-wide text-[#0F2C26] uppercase">
          Kenapa OraNdobol Hadir
        </span>
        <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#161B1A] sm:text-4xl">
          Akhiri Drama{' '}
          <span className="font-serif font-normal italic text-[#C86432]">
            Kontraktor Nakal
          </span>{' '}
          Sebelum Proyek Dimulai
        </h2>
        <p className="mt-3 text-base text-[#586360]">
          Pemilik rumah dan pelaku usaha seharusnya tinggal memantau hasil yang rapi—bukan
          stres mengurus tukang, nota palsu, atau bangunan mangkrak.
        </p>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {/* Left: Risk Card */}
        <div className="rounded-3xl border border-[#C23B3B]/20 bg-white p-6 shadow-xs sm:p-8">
          <div className="flex items-center gap-3 border-b border-[#E6E2D8] pb-5">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FDF2F2] text-[#C23B3B]">
              <ShieldAlert className="h-6 w-6" />
            </div>
            <div>
              <span className="font-mono text-[11px] font-bold tracking-wider text-[#C23B3B] uppercase">
                Pola Lama Berisiko Tinggi
              </span>
              <h3 className="text-xl font-bold text-[#161B1A]">
                Kontraktor Tanpa Verifikasi
              </h3>
            </div>
          </div>

          <ul className="mt-6 space-y-4">
            {RISK_ITEMS.map((item) => (
              <li key={item.title} className="flex items-start gap-3">
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#C23B3B]" />
                <div>
                  <div className="text-sm font-bold text-[#161B1A]">{item.title}</div>
                  <p className="mt-0.5 text-sm leading-relaxed text-[#586360]">
                    {item.desc}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Right: OraNdobol Ecosystem Card */}
        <div className="bg-blueprint-dark rounded-3xl border border-[#0F2C26] p-6 text-[#F8F7F4] shadow-[0_20px_44px_-16px_rgba(15,44,38,0.35)] sm:p-8">
          <div className="flex items-center gap-3 border-b border-white/15 pb-5">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0D8A62] text-white">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <span className="font-mono text-[11px] font-bold tracking-wider text-[#6EE7B7] uppercase">
                Standar Ekosistem Terkurasi
              </span>
              <h3 className="text-xl font-bold text-white">
                Jaminan Kontraktor OraNdobol
              </h3>
            </div>
          </div>

          <ul className="mt-6 space-y-4">
            {GUARANTEE_ITEMS.map((item) => (
              <li key={item.title} className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#4ADE80]" />
                <div>
                  <div className="text-sm font-bold text-white">{item.title}</div>
                  <p className="mt-0.5 text-sm leading-relaxed text-[#EAF3F0]/80">
                    {item.desc}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
