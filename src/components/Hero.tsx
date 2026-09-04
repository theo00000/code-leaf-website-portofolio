import { waLink } from '../lib/site';

const CHIPS = ['Aplikasi mobile', 'Sistem ERP', 'IoT', 'Machine learning'];

export function Hero() {
  return (
    <section
      id="atas"
      className="surface-dark pt-32 pb-20 tablet:pt-40 tablet:pb-28 desktop:pt-44 desktop:pb-32"
    >
      <div className="container-page">
        <div className="grid-page">
          <div className="enter col-span-4 tablet:col-span-8 desktop:col-span-10 desktop:col-start-2 text-center">
            <h1 className="font-sora text-foreground text-5xl text-balance">
              Kami bikin software <span className="text-secondary">jadi beres</span>
            </h1>

            <p className="text-muted mx-auto mt-6 max-w-[52ch] text-lg text-pretty">
              Butuh sistem custom tapi takut ribet? Kami ubah kebutuhan kompleks kamu jadi aplikasi
              yang rapi dan siap tumbuh.
            </p>

            <ul className="mt-10 flex flex-wrap justify-center gap-2">
              {CHIPS.map((chip) => (
                <li key={chip} className="chip">
                  {chip}
                </li>
              ))}
            </ul>

            <div className="mt-10">
              <a
                className="btn btn-invert"
                href={waLink('Halo Code Leaf, saya mau konsultasi soal kebutuhan sistem.')}
                target="_blank"
                rel="noopener noreferrer"
              >
                Konsultasi gratis via WhatsApp
                <span aria-hidden="true">&rarr;</span>
              </a>
            </div>

            <p className="text-muted mt-6 text-sm">
              Balasan dalam 1 hari kerja. Tanpa biaya di awal.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
