'use client';

import { useEffect, useRef, useState } from 'react';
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

export default function Navbar() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handlePointerDown(event: PointerEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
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

  function handleHoverOpen(label: string) {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    setOpenMenu(label);
  }

  function handleHoverClose() {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => setOpenMenu(null), 120);
  }

  return (
    <header className="border-border bg-surface/90 sticky top-0 z-50 border-b backdrop-blur">
      <nav
        ref={navRef}
        aria-label="Navigasi utama"
        className="container-page flex h-16 items-center justify-between gap-6"
      >
        <Link
          href="/"
          className={`font-sora text-foreground shrink-0 rounded-md text-lg font-semibold tracking-tight ${focusRing} focus-visible:outline-offset-4`}
        >
          <Image
            src="/images/web-app-manifest-512x512.png"
            alt="Logo"
            width={48}
            height={48}
            className="h-12 w-12"
          />
        </Link>

        {/* Navigasi desktop */}
        <ul className="hidden items-center gap-1 tablet:flex">
          {MENU.map((item) => {
            const active = isActive(item.href);

            if (!item.children) {
              return (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={`rounded-md px-3 py-2 text-sm transition-colors ${focusRing} ${
                      active ? 'text-primary-text font-medium' : 'text-muted hover:text-foreground'
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            }

            const open = openMenu === item.label;
            const panelId = `submenu-${item.label.toLowerCase()}`;

            return (
              <li
                key={item.label}
                className="relative"
                onMouseEnter={() => handleHoverOpen(item.label)}
                onMouseLeave={handleHoverClose}
              >
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={panelId}
                  onClick={() => setOpenMenu(open ? null : item.label)}
                  className={`flex items-center gap-1.5 rounded-md px-3 py-2 text-sm transition-colors ${focusRing} ${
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
                  <div id={panelId} className="absolute top-full left-0 w-80 pt-2">
                    <ul className="border-border bg-surface shadow-foreground/10 rounded-xl border p-2 shadow-lg">
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            className={`hover:bg-surface-green focus-visible:bg-surface-green block rounded-lg px-3 py-2.5 transition-colors ${focusRing} focus-visible:outline-offset-[-2px]`}
                          >
                            <span className="text-foreground block text-sm">{child.label}</span>
                            <span className="text-subtle mt-0.5 block text-xs">{child.desc}</span>
                          </Link>
                        </li>
                      ))}
                      <li className="border-border mt-1 border-t pt-1">
                        <Link
                          href={item.href}
                          className={`text-primary-text hover:bg-surface-yellow focus-visible:bg-surface-yellow block rounded-lg px-3 py-2 text-sm transition-colors ${focusRing} focus-visible:outline-offset-[-2px]`}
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
          className={`bg-secondary text-foreground hover:bg-secondary-dark hidden shrink-0 rounded-lg px-4 py-2 text-sm font-medium transition-colors tablet:inline-flex ${focusRing}`}
        >
          {CTA.label}
        </Link>

        {/* Tombol menu mobile */}
        <button
          type="button"
          aria-expanded={mobileOpen}
          aria-controls="menu-mobile"
          aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
          onClick={() => setMobileOpen((prev) => !prev)}
          className={`text-foreground rounded-md p-2 tablet:hidden ${focusRing}`}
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
            {mobileOpen ? <path d="M18 6 6 18M6 6l12 12" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </nav>

      {/* Panel mobile */}
      {mobileOpen && (
        <div id="menu-mobile" className="border-border bg-surface tablet:hidden border-t">
          <div className="container-page max-h-[calc(100dvh-4rem)] overflow-y-auto py-3">
            <ul className="flex flex-col gap-1">
              {MENU.map((item) => {
                const active = isActive(item.href);

                if (!item.children) {
                  return (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        aria-current={active ? 'page' : undefined}
                        className={`block rounded-lg px-3 py-2.5 text-sm ${
                          active ? 'text-primary-text font-medium' : 'text-muted'
                        }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                }

                const open = openMenu === item.label;
                const panelId = `submenu-mobile-${item.label.toLowerCase()}`;

                return (
                  <li key={item.label}>
                    <button
                      type="button"
                      aria-expanded={open}
                      aria-controls={panelId}
                      onClick={() => setOpenMenu(open ? null : item.label)}
                      className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm ${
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
                              className="text-muted block rounded-lg px-3 py-2 text-sm"
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                        <li>
                          <Link
                            href={item.href}
                            className="text-primary-text block rounded-lg px-3 py-2 text-sm"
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
              className="bg-secondary text-foreground mt-3 block rounded-lg px-4 py-2.5 text-center text-sm font-medium"
            >
              {CTA.label}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
