import { BadgeCheck, ShieldCheck } from 'lucide-react';
import { VERIFICATION_STAGES } from '../data/contractors';

interface VerificationProcessProps {
  onOpenBrief: () => void;
}

export function VerificationProcess({ onOpenBrief }: VerificationProcessProps) {
  return (
    <section
      id="standar-verifikasi"
      className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
    >
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0D8A62]/25 bg-[#EAF3F0] px-3 py-1 text-xs font-bold text-[#0F2C26]">
            <ShieldCheck className="h-3.5 w-3.5 text-[#0D8A62]" />
            Standar Kurasi 5 Lapis Solo Raya
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#161B1A] sm:text-4xl">
            Cara Kami Memilah Kontraktor{' '}
            <span className="font-serif font-normal italic text-[#C86432]">
              Unggul, B Aja, &amp; Berisiko
            </span>
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#586360] sm:text-base">
            Setiap kontraktor di 7 kabupaten/kota Solo Raya diaudit lewat 5 tahapan
            lapangan—yang bagus lolos rekomendasi penuh, yang standar diberi catatan,
            dan yang nakal diberi label peringatan merah.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenBrief}
          className="inline-flex shrink-0 cursor-pointer items-center gap-2 self-start rounded-xl border border-[#0F2C26] bg-white px-4 py-2.5 text-xs font-bold text-[#0F2C26] transition-colors hover:bg-[#0F2C26] hover:text-white lg:self-auto"
        >
          <BadgeCheck className="h-4 w-4" />
          <span>Konsultasi Kebutuhan Proyek</span>
        </button>
      </div>

      {/* 5-Stage Stepper Grid */}
      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
        {VERIFICATION_STAGES.map((stage) => (
          <div
            key={stage.step}
            className="relative flex flex-col justify-between rounded-3xl border border-[#E6E2D8] bg-white p-5 shadow-xs transition-all hover:border-[#0F2C26]/40"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#0F2C26] font-mono text-sm font-extrabold text-[#6EE7B7]">
                  {stage.step}
                </span>
                <span className="ml-3 h-px flex-1 bg-[#E6E2D8]" />
              </div>

              <h3 className="mt-4 text-base font-extrabold leading-snug text-[#161B1A]">
                {stage.title}
              </h3>
              <p className="mt-1 text-xs font-semibold text-[#C86432]">
                {stage.subtitle}
              </p>
              <p className="mt-2.5 text-xs leading-relaxed text-[#586360]">
                {stage.description}
              </p>
            </div>

            <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[#E6E2D8] pt-3">
              {stage.evidenceTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg bg-[#F8F7F4] px-2 py-1 font-mono text-[10px] font-semibold text-[#0F2C26]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
