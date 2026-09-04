import Link from 'next/link';
import type { ReactNode } from 'react';
import { SERVICES, type ServiceIcon } from '../data/services';

const iconProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  className: 'h-7 w-7',
  'aria-hidden': true,
};

// Jembatan antara kunci teks di data/services.ts dan elemen SVG-nya.
// Record<ServiceIcon, ...> bikin TypeScript menolak build kalau ada
// ikon baru di data yang lupa didaftarkan di sini.
const ICONS: Record<ServiceIcon, ReactNode> = {
  mobile: (
    <svg {...iconProps}>
      <rect x="6" y="2.5" width="12" height="19" rx="2.5" />
      <path d="M10.5 18.5h3" />
    </svg>
  ),
  erp: (
    <svg {...iconProps}>
      <path d="M3 21h18M5 21V8l7-5 7 5v13" />
      <path d="M9.5 21v-5h5v5" />
    </svg>
  ),
  iot: (
    <svg {...iconProps}>
      <rect x="8" y="8" width="8" height="8" rx="1.5" />
      <path d="M12 2v3M12 19v3M2 12h3M19 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" />
    </svg>
  ),
  ai: (
    <svg {...iconProps}>
      <path d="M12 3a3.5 3.5 0 0 0-3.5 3.5A3 3 0 0 0 6 12a3 3 0 0 0 2.5 3v1.5a3.5 3.5 0 0 0 7 0V15A3 3 0 0 0 18 12a3 3 0 0 0-2.5-5.5A3.5 3.5 0 0 0 12 3Z" />
      <path d="M12 3v18" />
    </svg>
  ),
};

export function Services() {
  return (
    <section id="layanan" className="bg-surface py-20 tablet:py-24 desktop:py-28">
      <div className="container-page">
        <div className="grid-page">
          <div className="col-full">
            <p className="tag">Layanan kami</p>
            <h2 className="font-sora text-foreground mt-5 max-w-[18ch] text-3xl text-balance">
              Solusi software sesuai kebutuhan bisnis
            </h2>
          </div>
        </div>

        <ul className="grid-page mt-12">
          {SERVICES.map((service) => (
            <li key={service.slug} className="col-span-4 tablet:col-span-4 desktop:col-span-3">
              <article className={`service-card ${service.tone}`}>
                <h3 className="font-sora text-xl">{service.title}</h3>

                <span className="service-badge mt-6">{ICONS[service.icon]}</span>

                <p className="mt-6 text-base">{service.desc}</p>

                {/* mt-auto mendorong tombol ke dasar kartu dan pt-8 menjaga
                    jarak minimumnya, jadi semua tombol sejajar walau panjang
                    deskripsinya berbeda-beda */}
                <div className="mt-auto pt-8">
                  <Link href={`/layanan/${service.slug}`} className="service-link">
                    Selengkapnya
                  </Link>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
