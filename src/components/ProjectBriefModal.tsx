import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { CONTRACTORS, SOLO_RAYA_AREAS } from '../data/contractors';
import type { CityArea, ProjectCategory } from '../types/contractor';

interface ProjectBriefModalProps {
  isOpen: boolean;
  preselectedContractorId: string | null;
  defaultCategory?: ProjectCategory;
  defaultCity?: CityArea;
  onClose: () => void;
}

const CATEGORIES: ProjectCategory[] = [
  'Rumah Tinggal',
  'Kafe & Resto',
  'Ruko & Kantor',
  'Kos & Villa',
  'Renovasi',
];

export function ProjectBriefModal({
  isOpen,
  preselectedContractorId,
  defaultCategory = 'Rumah Tinggal',
  defaultCity = 'Kota Surakarta (Solo)',
  onClose,
}: ProjectBriefModalProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [submittedCode, setSubmittedCode] = useState<string | null>(null);

  // Step 1 fields
  const [category, setCategory] = useState<ProjectCategory>(defaultCategory);
  const [city, setCity] = useState<CityArea>(defaultCity);
  const [areaM2, setAreaM2] = useState<string>('150');
  const [targetStart, setTargetStart] = useState<string>('1–2 Bulan ke Depan');
  const [notes, setNotes] = useState<string>('');

  // Step 2 fields
  const [curatorAutoPick, setCuratorAutoPick] = useState<boolean>(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  // Step 3 fields
  const [ownerName, setOwnerName] = useState<string>('');
  const [whatsapp, setWhatsapp] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [agreedStandard, setAgreedStandard] = useState<boolean>(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const eligibleContractors = CONTRACTORS.filter(
    (c) => c.qualityTier !== 'buruk',
  );

  useEffect(() => {
    if (!isOpen) return;
    setStep(1);
    setSubmittedCode(null);
    setErrorMsg(null);
    setCategory(defaultCategory);
    setCity(defaultCity);
    if (
      preselectedContractorId &&
      eligibleContractors.some((c) => c.id === preselectedContractorId)
    ) {
      setCuratorAutoPick(false);
      setSelectedIds([preselectedContractorId]);
    } else {
      setCuratorAutoPick(true);
      setSelectedIds([]);
    }
  }, [isOpen, preselectedContractorId, defaultCategory, defaultCity]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const toggleContractor = (id: string) => {
    setCuratorAutoPick(false);
    setSelectedIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 3) return prev;
      return [...prev, id];
    });
  };

  const handleNext = () => {
    setErrorMsg(null);
    if (step === 1) {
      const numericArea = Number(areaM2);
      if (!numericArea || numericArea < 12) {
        setErrorMsg('Mohon masukkan perkiraan luas bangunan minimal 12 m².');
        return;
      }
      setStep(2);
      return;
    }

    if (step === 2) {
      if (!curatorAutoPick && selectedIds.length === 0) {
        setErrorMsg(
          'Pilih minimal 1 kontraktor atau aktifkan opsi rekomendasi kurator.',
        );
        return;
      }
      setStep(3);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (ownerName.trim().length < 2) {
      setErrorMsg('Mohon isi nama lengkap Anda.');
      return;
    }
    if (whatsapp.trim().length < 9) {
      setErrorMsg('Mohon isi nomor WhatsApp aktif yang dapat dihubungi.');
      return;
    }
    if (!agreedStandard) {
      setErrorMsg('Mohon setujui standar transparansi RAB OraNdobol.');
      return;
    }

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setSubmittedCode(`OND-REQ-2026-${randomCode}`);
  };

  const selectedContractorNames = eligibleContractors
    .filter((c) => selectedIds.includes(c.id))
    .map((c) => c.name);

  return (
    <div
      className="animate-backdrop fixed inset-0 z-50 flex items-end justify-center bg-[#0F2C26]/65 p-0 backdrop-blur-xs sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="brief-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-modal flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl border border-[#E6E2D8] bg-white shadow-2xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-blueprint-dark flex items-center justify-between px-6 py-5 text-white">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C86432] text-white">
              <ClipboardList className="h-5 w-5" />
            </div>
            <div>
              <h2 id="brief-modal-title" className="text-lg font-extrabold">
                {submittedCode
                  ? 'Permintaan Proyek Terdaftar'
                  : 'Ajukan Kebutuhan Proyek Solo Raya'}
              </h2>
              <p className="text-xs text-[#EAF3F0]/80">
                {submittedCode
                  ? 'Kurator OraNdobol Solo Raya akan mendampingi penawaran Anda.'
                  : 'Gratis tanpa komitmen · Standar RAB itemized transparan'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup formulir pengajuan"
            className="cursor-pointer rounded-full border border-white/20 bg-white/10 p-2 text-white hover:bg-white/20"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Stepper Bar */}
        {!submittedCode && (
          <div className="grid grid-cols-3 border-b border-[#E6E2D8] bg-[#F8F7F4] px-6 py-3 text-xs">
            {[
              { num: 1, label: '1. Detail Proyek' },
              { num: 2, label: '2. Pilih Kontraktor' },
              { num: 3, label: '3. Data Kontak' },
            ].map((item) => {
              const isCurrent = step === item.num;
              const isDone = step > item.num;
              return (
                <div
                  key={item.num}
                  className={`flex items-center gap-1.5 font-bold ${
                    isCurrent
                      ? 'text-[#C86432]'
                      : isDone
                        ? 'text-[#0D8A62]'
                        : 'text-[#586360]/70'
                  }`}
                >
                  <span
                    className={`inline-flex h-5 w-5 items-center justify-center rounded-full font-mono text-[11px] ${
                      isCurrent
                        ? 'bg-[#C86432] text-white'
                        : isDone
                          ? 'bg-[#0D8A62] text-white'
                          : 'bg-[#E6E2D8] text-[#586360]'
                    }`}
                  >
                    {isDone ? '✓' : item.num}
                  </span>
                  <span className="truncate">{item.label}</span>
                </div>
              );
            })}
          </div>
        )}

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {submittedCode ? (
            <div className="space-y-5 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#EAF3F0] text-[#0D8A62]">
                <CheckCircle2 className="h-9 w-9" />
              </div>

              <div>
                <span className="rounded-full bg-[#F8F7F4] px-3 py-1 font-mono text-xs font-bold text-[#0F2C26]">
                  Kode Tiket: {submittedCode}
                </span>
                <h3 className="mt-3 text-2xl font-extrabold text-[#161B1A]">
                  Brief Proyek Solo Raya Siap Diproses!
                </h3>
                <p className="mx-auto mt-1.5 max-w-md text-sm text-[#586360]">
                  Terima kasih, <strong>{ownerName}</strong>. Kurator teknik Solo Raya kami
                  akan menghubungi WhatsApp <strong>{whatsapp}</strong> dalam 1×24 jam
                  kerja.
                </p>
              </div>

              <div className="rounded-2xl border border-[#E6E2D8] bg-[#F8F7F4] p-4 text-left text-xs">
                <div className="font-bold text-[#0F2C26] uppercase">
                  Ringkasan Pengajuan
                </div>
                <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                  <div>
                    <span className="text-[#586360]">Tipe &amp; Luas: </span>
                    <strong className="text-[#161B1A]">
                      {category} · {areaM2} m²
                    </strong>
                  </div>
                  <div>
                    <span className="text-[#586360]">Area Solo Raya: </span>
                    <strong className="text-[#161B1A]">{city}</strong>
                  </div>
                  <div>
                    <span className="text-[#586360]">Target Mulai: </span>
                    <strong className="text-[#161B1A]">{targetStart}</strong>
                  </div>
                  <div>
                    <span className="text-[#586360]">Tujuan Kontraktor: </span>
                    <strong className="text-[#161B1A]">
                      {curatorAutoPick
                        ? 'Pilihan Terbaik Kurator (Maks. 3)'
                        : selectedContractorNames.join(', ')}
                    </strong>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-[#0D8A62]/20 bg-[#EAF3F0]/60 p-4 text-left text-xs text-[#0F2C26]">
                <strong>Langkah selanjutnya:</strong> (1) Verifikasi kondisi lahan /
                gambar via konsultasi singkat → (2) Jadwalkan survei lokasi gratis di{' '}
                {city} → (3) Terima dokumen RAB pembanding bebas biaya tersembunyi.
              </div>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex cursor-pointer items-center justify-center rounded-xl bg-[#0F2C26] px-6 py-3 text-xs font-bold text-white hover:bg-[#174037]"
              >
                Kembali ke Direktori
              </button>
            </div>
          ) : (
            <form id="brief-wizard-form" onSubmit={handleSubmit} className="space-y-4">
              {errorMsg && (
                <div className="rounded-xl border border-[#C23B3B]/30 bg-[#FDF2F2] px-4 py-2.5 text-xs font-semibold text-[#C23B3B]">
                  {errorMsg}
                </div>
              )}

              {step === 1 && (
                <div className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="text-xs font-bold text-[#161B1A]">
                        Jenis Bangunan
                      </span>
                      <select
                        value={category}
                        onChange={(e) =>
                          setCategory(e.target.value as ProjectCategory)
                        }
                        className="mt-1.5 w-full rounded-xl border border-[#E6E2D8] bg-[#F8F7F4] px-3.5 py-2.5 text-sm font-semibold text-[#161B1A] focus:border-[#0F2C26] focus:outline-none"
                      >
                        {CATEGORIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label className="block">
                      <span className="text-xs font-bold text-[#161B1A]">
                        Lokasi / Kabupaten Solo Raya
                      </span>
                      <select
                        value={city}
                        onChange={(e) => setCity(e.target.value as CityArea)}
                        className="mt-1.5 w-full rounded-xl border border-[#E6E2D8] bg-[#F8F7F4] px-3.5 py-2.5 text-sm font-semibold text-[#161B1A] focus:border-[#0F2C26] focus:outline-none"
                      >
                        {SOLO_RAYA_AREAS.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="text-xs font-bold text-[#161B1A]">
                        Perkiraan Luas Bangunan (m²)
                      </span>
                      <input
                        type="number"
                        min={12}
                        max={2000}
                        value={areaM2}
                        onChange={(e) => setAreaM2(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#E6E2D8] bg-[#F8F7F4] px-3.5 py-2.5 font-mono text-sm font-bold text-[#161B1A] focus:border-[#0F2C26] focus:outline-none"
                      />
                    </label>

                    <label className="block">
                      <span className="text-xs font-bold text-[#161B1A]">
                        Target Mulai Pengerjaan
                      </span>
                      <select
                        value={targetStart}
                        onChange={(e) => setTargetStart(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#E6E2D8] bg-[#F8F7F4] px-3.5 py-2.5 text-sm font-semibold text-[#161B1A] focus:border-[#0F2C26] focus:outline-none"
                      >
                        <option value="Bulan Ini (Segera)">Bulan Ini (Segera)</option>
                        <option value="1–2 Bulan ke Depan">1–2 Bulan ke Depan</option>
                        <option value="3–6 Bulan ke Depan">3–6 Bulan ke Depan</option>
                        <option value="Masih Konsultasi RAB">
                          Masih Konsultasi RAB
                        </option>
                      </select>
                    </label>
                  </div>

                  <label className="block">
                    <span className="text-xs font-bold text-[#161B1A]">
                      Catatan Kebutuhan Khusus (Opsional)
                    </span>
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Contoh: Tanah kavling 10x16m di Colomadu, ingin 3 kamar tidur + garasi 2 mobil, sudah ada denah kasar."
                      className="mt-1.5 w-full rounded-xl border border-[#E6E2D8] bg-[#F8F7F4] px-3.5 py-2.5 text-sm text-[#161B1A] placeholder:text-[#586360]/70 focus:border-[#0F2C26] focus:outline-none"
                    />
                  </label>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-4">
                  <button
                    type="button"
                    onClick={() => {
                      setCuratorAutoPick((prev) => !prev);
                      if (!curatorAutoPick) setSelectedIds([]);
                    }}
                    className={`flex w-full cursor-pointer items-start justify-between gap-3 rounded-2xl border p-4 text-left transition-all ${
                      curatorAutoPick
                        ? 'border-[#0D8A62] bg-[#EAF3F0]'
                        : 'border-[#E6E2D8] bg-[#F8F7F4]'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-[#0D8A62]" />
                      <div>
                        <div className="text-sm font-extrabold text-[#0F2C26]">
                          Pilihkan 3 Kontraktor Unggul untuk Saya (Direkomendasikan)
                        </div>
                        <p className="mt-0.5 text-xs text-[#586360]">
                          Kurator Solo Raya akan mencocokkan proyek Anda dengan maksimal 3
                          kontraktor berstatus Unggul yang slotnya tersedia.
                        </p>
                      </div>
                    </div>
                    <input
                      type="checkbox"
                      checked={curatorAutoPick}
                      onChange={() => {}}
                      className="mt-1 h-4 w-4 accent-[#0D8A62]"
                      aria-label="Pilihkan 3 kontraktor terbaik secara otomatis"
                    />
                  </button>

                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#586360] uppercase">
                        Atau Pilih Sendiri (Maksimal 3 Kontraktor)
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#C23B3B]">
                        <ShieldAlert className="h-3.5 w-3.5" />4 kontraktor Risiko Ndobol
                        otomatis dikecualikan
                      </span>
                    </div>

                    <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
                      {eligibleContractors.map((c) => {
                        const checked = selectedIds.includes(c.id);
                        return (
                          <button
                            key={c.id}
                            type="button"
                            onClick={() => toggleContractor(c.id)}
                            className={`flex cursor-pointer items-start justify-between gap-2 rounded-2xl border p-3 text-left transition-all ${
                              checked
                                ? 'border-[#0F2C26] bg-[#EAF3F0]/60 ring-1 ring-[#0F2C26]'
                                : 'border-[#E6E2D8] bg-white hover:border-[#0F2C26]/40'
                            }`}
                          >
                            <div>
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className="text-xs font-extrabold text-[#161B1A]">
                                  {c.name}
                                </span>
                                <span
                                  className={`rounded px-1.5 py-0.5 text-[9px] font-bold uppercase ${
                                    c.qualityTier === 'unggul'
                                      ? 'bg-[#EAF3F0] text-[#0D8A62]'
                                      : 'bg-[#FEF3C7] text-[#92400E]'
                                  }`}
                                >
                                  {c.qualityTier === 'unggul' ? 'Unggul' : 'B Aja'}
                                </span>
                              </div>
                              <div className="mt-0.5 text-[11px] text-[#586360]">
                                {c.headquarters} · Skor{' '}
                                <strong className="font-mono text-[#0F2C26]">
                                  {c.antiNdobolScore}
                                </strong>
                              </div>
                            </div>
                            <span
                              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border text-[11px] font-bold ${
                                checked
                                  ? 'border-[#0F2C26] bg-[#0F2C26] text-white'
                                  : 'border-[#E6E2D8] bg-[#F8F7F4]'
                              }`}
                            >
                              {checked ? '✓' : ''}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-4">
                  <label className="block">
                    <span className="text-xs font-bold text-[#161B1A]">
                      Nama Lengkap Pemilik Proyek *
                    </span>
                    <input
                      type="text"
                      value={ownerName}
                      onChange={(e) => setOwnerName(e.target.value)}
                      placeholder="Contoh: Budi Santoso"
                      className="mt-1.5 w-full rounded-xl border border-[#E6E2D8] bg-[#F8F7F4] px-3.5 py-2.5 text-sm text-[#161B1A] focus:border-[#0F2C26] focus:outline-none"
                    />
                  </label>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="text-xs font-bold text-[#161B1A]">
                        Nomor WhatsApp Aktif *
                      </span>
                      <input
                        type="tel"
                        value={whatsapp}
                        onChange={(e) => setWhatsapp(e.target.value)}
                        placeholder="0812-xxxx-xxxx"
                        className="mt-1.5 w-full rounded-xl border border-[#E6E2D8] bg-[#F8F7F4] px-3.5 py-2.5 font-mono text-sm text-[#161B1A] focus:border-[#0F2C26] focus:outline-none"
                      />
                    </label>

                    <label className="block">
                      <span className="text-xs font-bold text-[#161B1A]">
                        Email (Untuk Kirim PDF RAB)
                      </span>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="nama@email.com"
                        className="mt-1.5 w-full rounded-xl border border-[#E6E2D8] bg-[#F8F7F4] px-3.5 py-2.5 text-sm text-[#161B1A] focus:border-[#0F2C26] focus:outline-none"
                      />
                    </label>
                  </div>

                  <label className="flex cursor-pointer items-start gap-2.5 rounded-2xl border border-[#E6E2D8] bg-[#F8F7F4] p-3.5 text-xs">
                    <input
                      type="checkbox"
                      checked={agreedStandard}
                      onChange={(e) => setAgreedStandard(e.target.checked)}
                      className="mt-0.5 h-4 w-4 accent-[#0D8A62]"
                    />
                    <span className="leading-relaxed text-[#586360]">
                      Saya menyetujui bahwa data ini hanya digunakan untuk penyusunan
                      penawaran RAB itemized dan pencocokan kontraktor terverifikasi di
                      ekosistem <strong className="text-[#161B1A]">OraNdobol</strong>.
                    </span>
                  </label>

                  <div className="flex items-center gap-2 text-[11px] font-semibold text-[#0D8A62]">
                    <ShieldCheck className="h-4 w-4 shrink-0" />
                    <span>
                      Privasi terjaga: nomor Anda tidak disebar ke broker atau
                      kontraktor berstatus Risiko Ndobol.
                    </span>
                  </div>
                </div>
              )}
            </form>
          )}
        </div>

        {/* Footer Controls */}
        {!submittedCode && (
          <div className="flex items-center justify-between border-t border-[#E6E2D8] bg-[#F8F7F4] px-6 py-4">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => {
                  setErrorMsg(null);
                  setStep((prev) => (prev === 3 ? 2 : 1));
                }}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#E6E2D8] bg-white px-4 py-2.5 text-xs font-bold text-[#161B1A] hover:border-[#0F2C26]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Sebelumnya</span>
              </button>
            ) : (
              <span className="text-[11px] font-medium text-[#586360]">
                Langkah 1 dari 3
              </span>
            )}

            {step < 3 ? (
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#0F2C26] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#174037]"
              >
                <span>Lanjut</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            ) : (
              <button
                type="submit"
                form="brief-wizard-form"
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#C86432] px-5 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-[#B05326]"
              >
                <span>Kirim Permintaan RAB</span>
                <CheckCircle2 className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
