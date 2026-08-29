'use client';

import { useEffect, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

type SubItem = {
  label: string;
  href: string;
  desc: string;
};

type MenuItem = {
  label: string;
  href: string;
  children?: SubItem[];
};

const MENU: MenuItem[] = [
  { label: 'Beranda', href: '/' },
  {
    label: 'Layanan',
    href: '/layanan',
    children: [
      {
        label: 'Aplikasi mobile',
        href: '/layanan/aplikasi-mobile',
        desc: 'Android, iOS, cross-platform',
      },
      {
        label: 'Sistem ERP',
        href: '/layanan/erp',
        desc: 'Operasional dan keuangan terpadu',
      },
      {
        label: 'IoT dan monitoring',
        href: '/layanan/iot',
        desc: 'Sensor, dashboard, kendali jarak jauh',
      },
      {
        label: 'AI dan machine learning',
        href: '/layanan/ai',
        desc: 'Model, deployment, MLOps',
      },
    ],
  },
  { label: 'Tentang kami', href: '/tentang' },
  { label: 'Blog', href: '/blog' },
];

const CTA = { label: 'Konsultasi gratis', href: '/kontak' };

const slug = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, '-');

const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-dark';

function ChevronIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function ArrowBadge() {
  return (
    <span
      aria-hidden="true"
      className="bg-primary-950 text-secondary ml-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4"
      >
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </span>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  // Harus membungkus pill DAN panel mobile. Panel mobile adalah saudara
  // dari <nav>, bukan anaknya, jadi ref di <nav> menganggapnya "di luar".
  const shellRef = useRef<HTMLDivElement>(null);
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  // Pill mengambang butuh bayangan lebih tegas begitu lepas dari hero,
  // kalau tidak dia lenyap di atas konten yang sama-sama terang.
  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 8);
    }
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    function handlePointerDown(event: PointerEvent) {
      if (shellRef.current && !shellRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    }
    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, []);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    return () => {
      if (hoverTimer.current) clearTimeout(hoverTimer.current);
    };
  }, []);

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

  function clearHoverTimer() {
    if (hoverTimer.current) {
      clearTimeout(hoverTimer.current);
      hoverTimer.current = null;
    }
  }

  // Wajib pakai bentuk fungsi. Membaca `open` dari closure render bikin
  // klik memakai nilai basi kalau ada setState lain di rentetan event
  // yang sama, dan menu jadi tidak pernah mau tertutup.
  function toggleMenu(label: string) {
    clearHoverTimer();
    setOpenMenu((prev) => (prev === label ? null : label));
  }

  // Hover hanya untuk mouse asli. Sentuhan dan pen mengirim mouseenter
  // tiruan tepat sebelum click, jadi kalau tidak disaring, satu tap
  // terbaca sebagai buka lalu buka lagi.
  function handlePointerEnter(event: ReactPointerEvent<HTMLLIElement>, label: string) {
    if (event.pointerType !== 'mouse') return;
    clearHoverTimer();
    setOpenMenu(label);
  }

  function handlePointerLeave(event: ReactPointerEvent<HTMLLIElement>) {
    if (event.pointerType !== 'mouse') return;
    clearHoverTimer();
    hoverTimer.current = setTimeout(() => setOpenMenu(null), 120);
  }

  return (
    <header className="fixed top-0 right-0 left-0 z-50 pt-3 tablet:pt-5">
      <div ref={shellRef} className="container-page">
        <nav
          aria-label="Navigasi utama"
          className={`bg-surface/90 flex h-16 items-center gap-4 rounded-full pr-2 pl-5 backdrop-blur-md transition-shadow tablet:gap-6 tablet:pl-7 ${
            scrolled ? 'shadow-foreground/12 shadow-lg' : 'shadow-foreground/5 shadow-md'
          }`}
        >
          <Link href="/" className={`inline-flex shrink-0 items-center rounded-full ${focusRing}`}>
            <Image
              src="/images/code-leaf-logo.svg"
              alt="Code Leaf"
              width={44}
              height={44}
              priority
              className="h-11 w-auto"
            />
          </Link>

          {/* Navigasi desktop, didorong ke tengah */}
          <ul className="tablet:flex hidden flex-1 items-center justify-center gap-1">
            {MENU.map((item) => {
              const active = isActive(item.href);

              if (!item.children) {
                return (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      aria-current={active ? 'page' : undefined}
                      className={`rounded-full px-3 py-2 text-base transition-colors ${focusRing} ${
                        active
                          ? 'text-primary-text font-medium'
                          : 'text-muted hover:text-foreground'
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              }

              const open = openMenu === item.label;
              const panelId = `submenu-${slug(item.label)}`;

              return (
                <li
                  key={item.label}
                  className="relative"
                  onPointerEnter={(event) => handlePointerEnter(event, item.label)}
                  onPointerLeave={handlePointerLeave}
                >
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => toggleMenu(item.label)}
                    className={`flex items-center gap-1.5 rounded-full px-3 py-2 text-base transition-colors ${focusRing} ${
                      active ? 'text-primary-text font-medium' : 'text-muted hover:text-foreground'
                    }`}
                  >
                    {item.label}
                    <ChevronIcon
                      className={`h-4 w-4 transition-transform duration-150 ${
                        open ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {open && (
                    <div
                      id={panelId}
                      className="absolute top-full left-1/2 w-80 -translate-x-1/2 pt-4"
                    >
                      <ul className="border-border bg-surface shadow-foreground/12 rounded-2xl border p-2 shadow-lg">
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              className={`hover:bg-surface-green focus-visible:bg-surface-green block rounded-xl px-3 py-2.5 transition-colors ${focusRing} focus-visible:outline-offset-[-2px]`}
                            >
                              <span className="text-foreground block text-base">{child.label}</span>
                              <span className="text-subtle mt-0.5 block text-sm">{child.desc}</span>
                            </Link>
                          </li>
                        ))}
                        <li className="border-border mt-1 border-t pt-1">
                          <Link
                            href={item.href}
                            className={`text-primary-text hover:bg-surface-yellow focus-visible:bg-surface-yellow block rounded-xl px-3 py-2 text-base transition-colors ${focusRing} focus-visible:outline-offset-[-2px]`}
                          >
                            Lihat semua layanan
                          </Link>
                        </li>
                      </ul>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          <Link
            href={CTA.href}
            className={`bg-secondary text-foreground hover:bg-secondary-dark tablet:inline-flex ml-auto hidden h-12 shrink-0 items-center rounded-full pr-2 pl-5 text-base font-medium transition-colors tablet:ml-0 ${focusRing}`}
          >
            {CTA.label}
            <ArrowBadge />
          </Link>

          {/* Tombol menu mobile */}
          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="menu-mobile"
            aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`text-foreground tablet:hidden ml-auto rounded-full p-3 ${focusRing}`}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              aria-hidden="true"
              className="h-6 w-6"
            >
              {mobileOpen ? (
                <path d="M18 6 6 18M6 6l12 12" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </nav>

        {/* Panel mobile: kartu mengambang terpisah, bukan bar penuh */}
        {mobileOpen && (
          <div
            id="menu-mobile"
            className="border-border bg-surface shadow-foreground/12 tablet:hidden mt-2 max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-3xl border p-3 shadow-lg"
          >
            <ul className="flex flex-col gap-1">
              {MENU.map((item) => {
                const active = isActive(item.href);

                if (!item.children) {
                  return (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        aria-current={active ? 'page' : undefined}
                        className={`block rounded-xl px-3 py-2.5 text-base ${
                          active ? 'text-primary-text font-medium' : 'text-muted'
                        }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                }

                const open = openMenu === item.label;
                const panelId = `submenu-mobile-${slug(item.label)}`;

                return (
                  <li key={item.label}>
                    <button
                      type="button"
                      aria-expanded={open}
                      aria-controls={panelId}
                      onClick={() => toggleMenu(item.label)}
                      className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-base ${
                        active ? 'text-primary-text font-medium' : 'text-muted'
                      }`}
                    >
                      {item.label}
                      <ChevronIcon
                        className={`h-4 w-4 transition-transform duration-150 ${
                          open ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {open && (
                      <ul id={panelId} className="border-border ml-3 border-l pl-3">
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              className="text-muted block rounded-xl px-3 py-2 text-base"
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                        <li>
                          <Link
                            href={item.href}
                            className="text-primary-text block rounded-xl px-3 py-2 text-base"
                          >
                            Lihat semua layanan
                          </Link>
                        </li>
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>

            <Link
              href={CTA.href}
              className="bg-secondary text-foreground mt-3 flex h-12 items-center justify-center rounded-full text-base font-medium"
            >
              {CTA.label}
              <ArrowBadge />
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
