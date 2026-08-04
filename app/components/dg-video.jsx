import Link from 'next/link';
import { FiPlayCircle } from 'react-icons/fi';

export default function DGVideo() {
  return (
    <section className="bg-[#020617] px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl rounded-[2rem] border border-white/10 bg-gradient-to-br from-emerald-500/10 via-transparent to-amber-400/10 p-8 shadow-2xl shadow-emerald-500/10 sm:p-12 lg:p-16">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-400">Message from the DG</p>
            <h2 className="mt-4 text-3xl font-black leading-tight sm:text-4xl lg:text-5xl">A bold vision for digital inclusion and public value.</h2>
            <p className="mt-6 text-lg leading-8 text-slate-300">Watch a short introduction from the Director General on how KICTDA is advancing innovation, capacity-building and citizen-first solutions across the state.</p>
            <Link href="/about" className="mt-8 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-5 py-3 font-semibold text-emerald-300 transition hover:bg-emerald-500/20">
              Read the leadership message <span aria-hidden>→</span>
            </Link>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-black/40">
            <div className="aspect-video w-full bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.2),transparent_55%)]" />
            <div className="absolute inset-0 flex items-center justify-center">
              <button className="flex h-20 w-20 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-xl transition hover:scale-105" aria-label="Play DG introduction video">
                <FiPlayCircle size={36} />
              </button>
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#020617] to-transparent p-6">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Introductory video</p>
              <p className="mt-2 text-lg font-semibold text-white">Director General’s message to the people of Kogi State</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
