'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';

interface NavItem {
  label: string;
  href: string;
  soon?: boolean;
}

const BASE_NAV: NavItem[] = [
  { label: 'Dashboard', href: '/admin' },
  { label: 'İçerik', href: '/admin/content' },
  { label: "Lead'ler", href: '/admin/leads' },
];

const APPOINTMENT_NAV: NavItem = { label: 'Randevular', href: '/admin/appointments' };
const SETTINGS_NAV: NavItem = { label: 'Ayarlar', href: '/admin/settings' };

export function Sidebar({ showAppointments }: { showAppointments: boolean }) {
  const nav: NavItem[] = [
    ...BASE_NAV,
    ...(showAppointments ? [APPOINTMENT_NAV] : []),
    SETTINGS_NAV,
  ];
  const pathname = usePathname();
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);

  async function handleLogout() {
    if (loggingOut) return;
    setLoggingOut(true);
    try {
      await fetch('/api/admin/logout', { method: 'POST' });
      router.push('/admin/login');
      router.refresh();
    } catch {
      setLoggingOut(false);
    }
  }

  return (
    <aside className="flex w-[240px] shrink-0 flex-col border-r border-slate-200 bg-white">
      <div className="border-b border-slate-200 px-6 py-5">
        <div className="text-xs uppercase tracking-widest text-slate-500">Admin</div>
        <div className="mt-1 text-base font-semibold text-slate-900">Studio</div>
      </div>

      <nav className="flex-1 p-3">
        <ul className="space-y-1">
          {nav.map((item) => {
            if (item.soon) {
              return (
                <li key={item.href}>
                  <div className="flex cursor-not-allowed items-center justify-between rounded px-3 py-2 text-sm text-slate-400">
                    <span>{item.label}</span>
                    <span className="rounded-full border border-slate-200 px-2 py-0.5 text-[10px] uppercase tracking-wide">
                      Yakında
                    </span>
                  </div>
                </li>
              );
            }
            const active =
              item.href === '/admin'
                ? pathname === '/admin'
                : pathname.startsWith(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`block rounded px-3 py-2 text-sm transition-colors ${
                    active
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="border-t border-slate-200 p-3">
        <button
          type="button"
          onClick={handleLogout}
          disabled={loggingOut}
          className="w-full rounded px-3 py-2 text-left text-sm text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 disabled:opacity-60"
        >
          {loggingOut ? 'Çıkılıyor…' : 'Çıkış'}
        </button>
      </div>
    </aside>
  );
}
