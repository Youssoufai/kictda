import Image from 'next/image';
import Link from 'next/link';
import { FiArrowRight, FiBriefcase } from 'react-icons/fi';

const services = [
  {
    title: 'Software Testing',
    description: 'As part of its regulatory duties, the Agency sought an end to the huge financial losses experienced by both corporate',
  },
  {
    title: 'IT Clearance',
    description: 'KICTDA as the clearing House of IT Projects in Nigeria has been mandated to clear all IT Projects',
  },
  {
    title: 'Licensing of OEMs',
    description: 'KICTDA, as the regulator of the Nigerian IT sector, is empowered by section 6 of its enabling Act',
  },
  {
    title: 'IT Service Provider Registration',
    description: 'KICTDA is mandated by its Act to provide standards for IT and to develop local capacity in ICT',
  },
  {
    title: 'Domain Registration',
    description: 'All websites/portal of Government constituents at all levels or specialized projects of Government',
  },
  {
    title: 'VAPT',
    description: 'The Vulnerability Assessment and Penetration Testing (VAPT) Service offered by the KICTDA is a free cybersecurity service',
  },
];

const portals = [
  'Digital Literacy for ALL',
  'IICP Registration',
  'IT Project Clearance',
  'OEM Licensing',
  'Domain Registration',
  'Device Type Approval',
  'Public Internet Access',
  'Data Centre Operators',
];

const metrics = [
  { value: '1,748', label: 'IT Centers Established' },
  { value: '651', label: 'Scholarships Awarded' },
  { value: '330', label: 'Disability Training' },
  { value: '36,705', label: 'Digital Literacy Training' },
];

export default function Home() {
  return (
    <main className="bg-white text-slate-900">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-950 text-white pt-8 pb-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(16,185,129,0.12),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(16,185,129,0.08),transparent_20%)]" />
        
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-emerald-200 mb-6">
                Official Kogi State ICT Agency
              </div>

              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-tight tracking-tight text-white mb-6">
                Fostering Digital Economy development through regulatory interventions
              </h1>

              <p className="text-lg leading-8 text-slate-300 mb-10 max-w-2xl">
                KICTDA drives digital transformation in Kogi State through policy, infrastructure, skills development, cybersecurity, partnerships and inclusive technology adoption.
              </p>

              <div className="flex flex-wrap gap-4 mb-12">
                <Link href="/services" className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-700">
                  IT Developments <FiArrowRight />
                </Link>
                <Link href="/contact" className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10">
                  Regulations <FiArrowRight />
                </Link>
              </div>

              <div className="grid grid-cols-3 gap-4 sm:grid-cols-4">
                {metrics.map((item) => (
                  <div key={item.label} className="rounded-lg border border-white/10 bg-white/5 p-4 backdrop-blur">
                    <p className="text-xl sm:text-2xl font-black text-white">{item.value}</p>
                    <p className="mt-1 text-xs uppercase tracking-[0.2em] text-slate-300 line-clamp-2">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative rounded-[2rem] overflow-hidden shadow-2xl h-[420px] sm:h-[500px]">
              <Image 
                src="/images/NITDA-ecosystem.jpeg" 
                alt="KICTDA Digital Transformation" 
                fill
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* Our Services Section */}
      <section className="bg-slate-50 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-black text-slate-900 mb-4">Our Services</h2>
            <div className="flex justify-center items-center gap-4">
              <div className="w-12 h-0.5 bg-emerald-600" />
              <div className="w-3 h-3 rounded-full bg-emerald-600" />
              <div className="w-12 h-0.5 bg-emerald-600" />
            </div>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div key={service.title} className="rounded-[1.5rem] border border-slate-200 bg-white p-8 shadow-sm hover:shadow-md transition">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700 mb-6">
                  <FiBriefcase size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">{service.title}</h3>
                <p className="text-sm leading-7 text-slate-600 mb-6">{service.description}</p>
                <Link href="#" className="text-sm font-semibold text-slate-900 hover:text-emerald-700 transition">
                  Read More
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Portals Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-900 to-slate-950 text-white px-4 py-20 sm:px-6 lg:px-8">
        <div className="absolute inset-0 opacity-5 bg-[linear-gradient(45deg,#fff_1px,transparent_1px)] bg-[size:40px_40px]" />
        <div className="relative mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-black mb-4">Service Portals and Forms</h2>
            <div className="flex justify-center items-center gap-4">
              <div className="w-12 h-0.5 bg-emerald-600" />
              <div className="w-3 h-3 rounded-full bg-emerald-600" />
              <div className="w-12 h-0.5 bg-emerald-600" />
            </div>
          </div>

          <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr_1fr]">
            <div className="space-y-4">
              {portals.slice(0, 4).map((portal) => (
                <div key={portal} className="rounded-lg border border-emerald-600/50 bg-emerald-600/10 px-5 py-4 backdrop-blur-sm hover:bg-emerald-600/20 transition cursor-pointer">
                  <p className="font-semibold text-white flex items-center gap-2">
                    {portal} <FiArrowRight size={16} />
                  </p>
                </div>
              ))}
            </div>

            <div className="rounded-2xl overflow-hidden shadow-2xl h-[400px] lg:h-[500px]">
              <Image 
                src="/images/capacity-training.jpeg" 
                alt="Service Portal" 
                fill
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-4">
              {portals.slice(4, 8).map((portal) => (
                <div key={portal} className="rounded-lg border border-emerald-600/50 bg-emerald-600/10 px-5 py-4 backdrop-blur-sm hover:bg-emerald-600/20 transition cursor-pointer">
                  <p className="font-semibold text-white flex items-center gap-2">
                    {portal} <FiArrowRight size={16} />
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
