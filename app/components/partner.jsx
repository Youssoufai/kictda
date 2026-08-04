import Link from 'next/link';

export default function Partner() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-emerald-600 via-emerald-500 to-amber-400 px-4 py-24 sm:px-6 lg:px-8">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute left-10 top-10 h-72 w-72 rounded-full bg-white blur-[120px]" />
        <div className="absolute bottom-6 right-12 h-80 w-80 rounded-full bg-slate-950 blur-[140px]" />
      </div>
      <div className="relative mx-auto max-w-6xl text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-950/70">Partnerships</p>
        <h2 className="mt-4 text-4xl font-black leading-tight text-slate-950 sm:text-5xl lg:text-7xl">Partner with KICTDA to build a smarter digital future.</h2>
        <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-900">We welcome collaborations with innovators, institutions and private sector leaders to expand digital access and accelerate impact.</p>
        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <Link href="/contact" className="rounded-full bg-slate-950 px-7 py-3.5 font-semibold text-white transition hover:-translate-y-0.5">Become a partner</Link>
          <Link href="/services" className="rounded-full border border-slate-950/20 bg-white/70 px-7 py-3.5 font-semibold text-slate-950 transition hover:bg-white">Explore services</Link>
        </div>
      </div>
    </section>
  );
}
