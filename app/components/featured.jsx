import Image from 'next/image';
import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';

const defaultPrograms = [
  {
    title: 'Digital Skills Bootcamp',
    description: 'Upskilling citizens through coding, data literacy and technology adoption initiatives.',
    image: '/images/kogi-cbt.jpeg',
    status: 'Active',
    status_color: 'bg-emerald-500 text-slate-950',
  },
  {
    title: 'Strategic Visit to Stockholm',
    description: 'A working visit to study global best practices in innovation, education technology and digital transformation.',
    image: '/images/sweden.jpeg',
    status: 'Ongoing',
    status_color: 'bg-amber-400 text-slate-950',
  },
  {
    title: 'AI Capacity Training',
    description: 'A practical program that equips participants with tools for AI-driven productivity and innovation.',
    image: '/images/capacity-training.jpeg',
    status: 'New',
    status_color: 'bg-sky-500 text-white',
  },
];

export default function Featured({ programs = defaultPrograms }) {
  return (
    <section className="bg-[#020617] px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-400">Featured initiatives</p>
            <h2 className="mt-4 text-3xl font-black sm:text-4xl lg:text-5xl">Programs designed to accelerate digital transformation.</h2>
            <p className="mt-4 text-lg leading-8 text-slate-300">Discover the key actions improving access, capability and visibility across Kogi State.</p>
          </div>
          <Link href="/services" className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.25em] text-slate-200 transition hover:text-emerald-400">
            View all services <FiArrowRight />
          </Link>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {programs.map((program) => (
            <div key={program.title} className="overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/5">
              <div className="relative h-56">
                <Image src={program.image} alt={program.title} fill className="object-cover" />
                <span className={`absolute bottom-4 right-4 rounded-full px-3 py-1 text-xs font-semibold ${program.status_color}`}>
                  {program.status}
                </span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-white">{program.title}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-300">{program.description}</p>
                <Link href="/services" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-emerald-400">
                  Learn more <FiArrowRight />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
