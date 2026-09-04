import { site } from '../lib/site';

/**
 * Bagian ini yang memikul beban kredibilitas selama portofolio masih kosong.
 * Isinya sengaja soal cara kerja, bukan klaim pengalaman, karena cara kerja
 * bisa ditulis hari ini dan bisa diverifikasi calon klien lewat percakapan.
 */
const STEPS = [
  {
    title: 'Kami cari tahu dulu',
    desc: 'Sesi awal untuk memahami alur kerja lo sekarang, termasuk yang masih manual. Gratis, tanpa komitmen.',
  },
  {
    title: 'Lingkup dan harga di depan',
    desc: 'Lo dapat rincian fitur, estimasi waktu, dan angka sebelum ada yang dikerjakan. Tidak ada tagihan kejutan.',
  },
  {
    title: 'Kirim bertahap, bukan sekali di akhir',
    desc: 'Ada yang bisa lo coba setiap dua minggu. Salah arah ketahuan lebih cepat dan lebih murah diperbaiki.',
  },
  {
    title: 'Serah terima yang sebenarnya',
    desc: 'Kode, dokumentasi, dan akses jadi milik lo. Kalau mau pindah vendor, lo tidak perlu izin kami.',
  },
];

export function About() {
  return (
    <section id="tentang" className="py-20 tablet:py-24 desktop:py-28">
      <div className="container-page">
        <div className="grid-page">
          <div className="col-span-4 tablet:col-span-8 desktop:col-span-5">
            <p className="tag">Tentang kami</p>

            <h2 className="font-sora text-foreground mt-5 text-3xl text-balance">
              Tim kecil yang mengangkat telepon sendiri
            </h2>

            <p className="text-muted mt-6 text-lg text-pretty">
              {site.name} berbasis di {site.city}. Kami membangun sistem internal, aplikasi mobile,
              perangkat IoT, dan model machine learning untuk perusahaan yang sudah kehabisan akal
              dengan spreadsheet.
            </p>

            <p className="text-muted mt-4 text-base text-pretty">
              Kami perusahaan baru, dan kami tidak berpura-pura sebaliknya. Yang bisa kami janjikan
              adalah lo bicara langsung dengan orang yang menulis kodenya, bukan lewat manajer akun,
              dan balasan datang dalam {site.responseTime}.
            </p>
          </div>

          <div className="col-span-4 tablet:col-span-8 desktop:col-span-6 desktop:col-start-7 mt-12 desktop:mt-0">
            <ol className="border-border divide-border divide-y rounded-2xl border">
              {STEPS.map((step, index) => (
                <li key={step.title} className="flex gap-5 p-6">
                  <span
                    className="bg-surface-green text-primary-text-strong flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-base font-medium"
                    aria-hidden="true"
                  >
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="text-foreground text-base font-medium">{step.title}</h3>
                    <p className="text-muted mt-1.5 text-base text-pretty">{step.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
