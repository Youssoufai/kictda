import Image from 'next/image';
import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';

export default function News() {
  return (
    <section className="bg-[#030712] px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-400">Agency updates</p>
            <h2 className="mt-4 text-3xl font-black sm:text-4xl lg:text-5xl">Fresh insights from KICTDA’s work across the state.</h2>
          </div>
          <Link href="/news" className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.25em] text-slate-200 transition hover:text-emerald-400">
            View newsroom <FiArrowRight />
          </Link>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/5">
            <div className="grid md:grid-cols-[0.9fr_1.1fr]">
              <div className="relative min-h-64 md:min-h-full">
                <Image src="/images/NITDA-MEETING.jpeg" alt="KICTDA leadership meeting" fill className="object-cover" />
              </div>
              <div className="p-8">
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-400">Press release</p>
                <h3 className="mt-4 text-2xl font-semibold leading-tight">Strategic engagement with NITDA on data sovereignty and national digital growth.</h3>
                <p className="mt-4 text-sm leading-7 text-slate-300">The agency is strengthening collaboration around digital infrastructure, data governance and public-sector innovation to build stronger foundations for the future.</p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            {[
              {
                title: 'What Kogi’s digital future could look like by 2056',
                detail: 'Perspectives from the state’s infrastructure development summit.',
              },
              {
                title: 'Latest innovation and education technology partnerships',
                detail: 'Expanding access to practical learning and emerging technologies.',
              },
            ].map((item) => (
              <div key={item.title} className="rounded-[1.5rem] border border-white/10 bg-white/5 p-6">
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-400">Latest</p>
                <h4 className="mt-3 text-xl font-semibold text-white">{item.title}</h4>
                <p className="mt-3 text-sm leading-7 text-slate-300">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
