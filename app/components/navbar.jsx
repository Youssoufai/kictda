'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FiMenu, FiPhone, FiMail, FiX } from 'react-icons/fi';

const links = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'News', href: '/news' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-50 w-full shadow-sm">
      <div className="bg-slate-950 text-slate-300">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 text-xs sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-2">
              <FiMail size={14} /> info@kictda.kg.gov.ng
            </span>
            <span className="inline-flex items-center gap-2">
              <FiPhone size={14} /> +234 800 0748 00
            </span>
          </div>
          <div className="text-slate-400">
            Open Mon-Fri: 08:30am - 04:30pm
          </div>
        </div>
      </div>

      <div className="border-b border-slate-200 bg-white/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3 transition hover:-translate-y-0.5">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-600 bg-emerald-50">
              <Image src="/images/logo.jpeg" alt="KICTDA Logo" width={40} height={40} className="rounded-lg" />
            </div>
            <div>
              <p className="text-base font-semibold tracking-[0.25em] text-slate-900">KICTDA</p>
              <p className="text-[10px] uppercase tracking-[0.3em] text-slate-500">Kogi State Government</p>
            </div>
          </Link>

          <div className="hidden items-center gap-8 text-sm font-semibold text-slate-700 md:flex">
            {links.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`transition ${isActive ? 'text-emerald-700' : 'text-slate-700 hover:text-emerald-700'}`}>
                  {link.label}
                </Link>
              );
            })}
          </div>

          <div className="hidden items-center gap-4 md:flex">
            <Link href="/contact" className="rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-emerald-200/30 transition hover:bg-emerald-700">
              Contact Agency
            </Link>
          </div>

          <button
            type="button"
            className="rounded-full border border-slate-200 p-2.5 text-slate-700 transition hover:border-slate-300 md:hidden"
            aria-label="Toggle navigation"
            onClick={() => setOpen((value) => !value)}>
            {open ? <FiX size={18} /> : <FiMenu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-b border-slate-200 bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-2xl px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 hover:text-emerald-700"
                onClick={() => setOpen(false)}>
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="inline-flex justify-center rounded-full bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-sm shadow-emerald-200/30"
              onClick={() => setOpen(false)}>
              Contact Agency
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
