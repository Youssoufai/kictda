import Image from 'next/image';
import Link from 'next/link';
import {
  FiArrowRight,
  FiBriefcase,
  FiCalendar,
  FiMapPin,
} from 'react-icons/fi';

const heroSlides = [
  {
    eyebrow: 'IT Regulation',
    title: 'Fostering Digital Economy development through regulatory interventions',
    primaryCta: { label: 'IT Developments', href: '/services' },
    secondaryCta: { label: 'Regulations', href: '/regulations' },
  },
  {
    eyebrow: 'Incubating Startups',
    title: 'Leading Kogi State in IT Innovation and entrepreneurship',
    primaryCta: { label: 'KICTDA Academy', href: '#' },
    secondaryCta: { label: 'Innovation Hub', href: '#' },
  },
  {
    eyebrow: 'Developing Local IT Industry',
    title: 'Building an effective and inclusive digital economy for every LGA',
    primaryCta: { label: 'Digital Economy Centres', href: '#' },
    secondaryCta: { label: 'Cyber Security', href: '#' },
  },
];

const services = [
  {
    title: 'Software Testing',
    description:
      'As part of its regulatory duties, the Agency sought an end to the huge financial losses experienced by both corporate',
  },
  {
    title: 'IT Clearance',
    description: 'KICTDA as the clearing House of IT Projects in Kogi State has been mandated to clear all IT Projects',
  },
  {
    title: 'Licensing of OEMs',
    description: 'KICTDA, as the regulator of the state IT sector, is empowered by section 6 of its enabling Act',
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
    description:
      'The Vulnerability Assessment and Penetration Testing (VAPT) Service offered by the KICTDA is a free cybersecurity service',
  },
];

const events = [
  {
    day: '18',
    month: 'Sept',
    tag: 'Conference',
    title: 'Kogi State Digital Economy Summit 2026',
    time: '09:00am – 04:00pm',
  },
  {
    day: '02',
    month: 'Oct',
    tag: 'Workshop',
    title: 'Cybersecurity Awareness Workshop for MDAs',
    time: '10:00am – 02:00pm',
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
  { value: '8,430', label: 'Jobs Created' },
  { value: '₦4.2B', label: 'IT Clearance Savings' },
];

const news = [
  {
    image: '/images/news-1.jpg',
    category: 'KICTDA News',
    title: 'KICTDA Deepens Digital Inclusion Drive Across Kogi LGAs',
    date: '04.08.2026',
  },
  {
    image: '/images/news-2.jpg',
    category: 'Press Release',
    title: 'KICTDA Calls for Unified Cybersecurity Action Across State MDAs',
    date: '04.08.2026',
  },
  {
    image: '/images/news-3.jpg',
    category: 'KICTDA News',
    title: 'KICTDA Partners Local Startups on Digital Skills Bootcamp',
    date: '16.07.2026',
  },
];

export default function Home() {
  return (
    <main className="bg-white text-slate-900">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(16,185,129,0.14),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(16,185,129,0.10),transparent_25%)]" />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div className="max-w-3xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-emerald-200">
                {heroSlides[0].eyebrow}
              </div>

              <h1 className="mb-6 text-5xl font-black leading-tight tracking-tight text-white sm:text-6xl lg:text-7xl">
                {heroSlides[0].title}
              </h1>

              <p className="mb-10 max-w-2xl text-lg leading-8 text-slate-300">
                KICTDA drives digital transformation in Kogi State through policy, infrastructure, skills development,
                cybersecurity, partnerships and inclusive technology adoption.
              </p>

              <div className="mb-12 flex flex-wrap gap-4">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-700"
                >
                  {heroSlides[0].primaryCta.label} <FiArrowRight />
                </Link>
                <Link
                  href="/regulations"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  {heroSlides[0].secondaryCta.label} <FiArrowRight />
                </Link>
              </div>

              {/* Slide indicators */}
              <div className="flex items-center gap-2">
                {heroSlides.map((slide, i) => (
                  <span
                    key={slide.title}
                    className={`h-1.5 rounded-full transition-all ${
                      i === 0 ? 'w-8 bg-emerald-500' : 'w-4 bg-white/20'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="relative h-[420px] overflow-hidden rounded-[2rem] shadow-2xl sm:h-[500px]">
              <Image
                src="/images/hero-ecosystem.jpeg"
                alt="KICTDA Digital Transformation"
                fill
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* From the ED's Desk */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="relative">
            <div className="relative h-[420px] overflow-hidden rounded-[2rem] bg-slate-100 shadow-xl">
              <Image src="/images/executive-director.jpg" alt="Executive Director, KICTDA" fill className="object-cover" />
            </div>
            <div className="absolute -bottom-6 -right-6 hidden rounded-2xl bg-emerald-600 px-6 py-5 text-white shadow-xl sm:block">
              <p className="max-w-[220px] text-sm font-semibold leading-snug">
                "My highest priority is fostering the development and effective IT regulation in Kogi State."
              </p>
            </div>
          </div>

          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-emerald-700">
              From the Executive Director&apos;s Desk
            </p>
            <h2 className="mb-6 text-3xl font-black leading-tight text-slate-900 sm:text-4xl">
              Coordinating IT development across Kogi State
            </h2>
            <p className="mb-4 text-base leading-8 text-slate-600">
              The Kogi State Information and Communications Technology Development Agency (KICTDA) was established to
              implement state IT policy and coordinate general digital development across all local government areas.
            </p>
            <p className="mb-8 text-base leading-8 text-slate-600">
              Our strategic priorities are centered around fostering digital literacy, strengthening policy
              implementation, promoting inclusive access to digital infrastructure, and cultivating an innovative and
              entrepreneurial ecosystem for the people of Kogi State.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              More About Us <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* Our Services Section */}
      <section className="bg-slate-50 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-4xl font-black text-slate-900 sm:text-5xl">Our Services</h2>
            <div className="flex items-center justify-center gap-4">
              <div className="h-0.5 w-12 bg-emerald-600" />
              <div className="h-3 w-3 rounded-full bg-emerald-600" />
              <div className="h-0.5 w-12 bg-emerald-600" />
            </div>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.title}
                className="rounded-[1.5rem] border border-slate-200 bg-white p-8 shadow-sm transition hover:shadow-md"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
                  <FiBriefcase size={24} />
                </div>
                <h3 className="mb-4 text-xl font-bold text-slate-900">{service.title}</h3>
                <p className="mb-6 text-sm leading-7 text-slate-600">{service.description}</p>
                <Link href="#" className="text-sm font-semibold text-slate-900 transition hover:text-emerald-700">
                  Read More
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Activities & Events */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="mb-4 text-4xl font-black text-slate-900 sm:text-5xl">Upcoming Activities &amp; Events</h2>
              <div className="flex items-center gap-4">
                <div className="h-0.5 w-12 bg-emerald-600" />
                <div className="h-3 w-3 rounded-full bg-emerald-600" />
              </div>
            </div>
            <Link
              href="#"
              className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 hover:text-emerald-800"
            >
              Explore Our Service Departments <FiArrowRight />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {events.map((event) => (
              <div
                key={event.title}
                className="flex gap-6 rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md"
              >
                <div className="flex h-20 w-20 flex-shrink-0 flex-col items-center justify-center rounded-2xl bg-emerald-600 text-white">
                  <span className="text-2xl font-black leading-none">{event.day}</span>
                  <span className="text-xs font-semibold uppercase tracking-wide">{event.month}</span>
                </div>
                <div>
                  <p className="mb-1 text-xs font-bold uppercase tracking-[0.2em] text-emerald-700">{event.tag}</p>
                  <h3 className="mb-2 text-lg font-bold text-slate-900">{event.title}</h3>
                  <p className="mb-3 flex items-center gap-2 text-sm text-slate-500">
                    <FiCalendar size={14} /> {event.time}
                  </p>
                  <Link href="#" className="text-sm font-semibold text-slate-900 hover:text-emerald-700">
                    Read More
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Portals Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-900 to-slate-950 px-4 py-20 text-white sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-[linear-gradient(45deg,#fff_1px,transparent_1px)] bg-[size:40px_40px] opacity-5" />
        <div className="relative mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-4xl font-black sm:text-5xl">Service Portals and Forms</h2>
            <div className="flex items-center justify-center gap-4">
              <div className="h-0.5 w-12 bg-emerald-600" />
              <div className="h-3 w-3 rounded-full bg-emerald-600" />
              <div className="h-0.5 w-12 bg-emerald-600" />
            </div>
          </div>

          <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr_1fr]">
            <div className="space-y-4">
              {portals.slice(0, 4).map((portal) => (
                <div
                  key={portal}
                  className="cursor-pointer rounded-lg border border-emerald-600/50 bg-emerald-600/10 px-5 py-4 backdrop-blur-sm transition hover:bg-emerald-600/20"
                >
                  <p className="flex items-center gap-2 font-semibold text-white">
                    {portal} <FiArrowRight size={16} />
                  </p>
                </div>
              ))}
            </div>

            <div className="h-[400px] overflow-hidden rounded-2xl shadow-2xl lg:h-[500px]">
              <div className="relative h-full w-full">
                <Image src="/images/capacity-training.jpeg" alt="Service Portal" fill className="h-full w-full object-cover" />
              </div>
            </div>

            <div className="space-y-4">
              {portals.slice(4, 8).map((portal) => (
                <div
                  key={portal}
                  className="cursor-pointer rounded-lg border border-emerald-600/50 bg-emerald-600/10 px-5 py-4 backdrop-blur-sm transition hover:bg-emerald-600/20"
                >
                  <p className="flex items-center gap-2 font-semibold text-white">
                    {portal} <FiArrowRight size={16} />
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Metrics / Impact strip */}
      <section className="bg-emerald-700 px-4 py-14 text-white sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-6">
          {metrics.map((item) => (
            <div key={item.label} className="text-center">
              <p className="text-3xl font-black sm:text-4xl">{item.value}</p>
              <p className="mt-2 text-xs uppercase tracking-[0.15em] text-emerald-100">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* News and Updates */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-4xl font-black text-slate-900 sm:text-5xl">News and Updates</h2>
            <div className="flex items-center justify-center gap-4">
              <div className="h-0.5 w-12 bg-emerald-600" />
              <div className="h-3 w-3 rounded-full bg-emerald-600" />
              <div className="h-0.5 w-12 bg-emerald-600" />
            </div>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {news.map((item) => (
              <article key={item.title} className="group overflow-hidden rounded-[1.5rem] border border-slate-200 shadow-sm transition hover:shadow-md">
                <div className="relative h-52 overflow-hidden bg-slate-100">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-emerald-700">{item.category}</p>
                  <h3 className="mb-3 text-lg font-bold leading-snug text-slate-900">
                    <Link href="#" className="hover:text-emerald-700">
                      {item.title}
                    </Link>
                  </h3>
                  <p className="text-xs text-slate-500">{item.date}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
}