import Image from 'next/image';
import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';

export default function LeadershipVision({
  image = '/images/dg.jpeg',
  name = 'Dr Bashir Tenuche',
  title = 'Director General KICTDA',
  quote = 'Digital empowerment begins with a clear vision and sustained collaboration.',
  message = 'Our mission is to bridge the digital divide, support local innovation and provide inclusive access to technology for every community in Kogi State.',
}) {
  return (
    <section className="bg-[#030712] px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-3">
          <div className="relative min-h-[420px] overflow-hidden rounded-[1.5rem] sm:min-h-[520px]">
            <Image src={image} alt={name} fill className="object-cover transition duration-700 hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
              <p className="text-sm uppercase tracking-[0.3em] text-emerald-400">Leadership</p>
              <h3 className="mt-2 text-2xl font-semibold text-white">{name}</h3>
              <p className="text-sm text-slate-300">{title}</p>
            </div>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-400">Leadership vision</p>
          <h2 className="mt-4 text-3xl font-black sm:text-4xl lg:text-5xl">{quote}</h2>
          <p className="mt-6 text-lg leading-8 text-slate-300">{message}</p>
          <Link href="/about" className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
            Read full message <FiArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
}
