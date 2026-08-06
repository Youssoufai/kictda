import Image from 'next/image';
import Link from 'next/link';

function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 border-b border-white/10 pb-12 lg:grid-cols-[1.2fr_0.8fr_0.8fr_0.9fr]">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-600/15">
                <Image src="/images/logo.jpeg" alt="KICTDA Logo" width={42} height={42} className="rounded-lg" />
              </div>
              <div>
                <p className="text-lg font-semibold tracking-[0.25em] text-white">KICTDA</p>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Kogi State Government</p>
              </div>
            </div>
            <p className="mt-6 max-w-md text-sm leading-7 text-slate-400">
              KICTDA is committed to delivering trusted digital services, infrastructure, policy support and capacity development for Nigeria&apos;s Kogi State.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white">Key Links</h3>
            <ul className="mt-6 space-y-3 text-sm text-slate-400">
              <li><Link href="/about" className="transition hover:text-white">About Us</Link></li>
              <li><Link href="/services" className="transition hover:text-white">Our Services</Link></li>
              <li><Link href="/news" className="transition hover:text-white">News & Updates</Link></li>
              <li><Link href="/contact" className="transition hover:text-white">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white">Subsidiaries & Offices</h3>
            <ul className="mt-6 space-y-3 text-sm text-slate-400">
              <li><a href="/contact" className="transition hover:text-white">Lokoja Office</a></li>
              <li><a href="/contact" className="transition hover:text-white">Okene Office</a></li>
              <li><a href="/contact" className="transition hover:text-white">Kabba Office</a></li>
              <li><a href="/contact" className="transition hover:text-white">Idah Office</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white">Contact</h3>
            <ul className="mt-6 space-y-3 text-sm leading-7 text-slate-400">
              <li>State Secretariat Complex, Lokoja</li>
              <li>info@kictda.kg.gov.ng</li>
              <li>+234 800 0748 00</li>
              <li>Mon-Fri: 08:30am - 04:30pm</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Kogi State Information and Communication Technology Development Agency. All rights reserved.</p>
          <div className="flex flex-wrap gap-5">
            <a href="/contact" className="transition hover:text-white">Privacy</a>
            <a href="/contact" className="transition hover:text-white">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer
