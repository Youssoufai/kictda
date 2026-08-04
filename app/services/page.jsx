import Link from 'next/link';
import { FiBarChart2, FiBookOpen, FiCpu, FiDatabase, FiHardDrive, FiLayers, FiShield, FiUsers } from 'react-icons/fi';

const services = [
  { title: 'ICT Governance & Strategy', description: 'Providing policy direction, strategic planning and coordinated oversight for technology initiatives across Kogi State.', icon: FiLayers },
  { title: 'Needs Assessment & Procurement', description: 'Supporting public institutions with technology needs analysis, procurement guidance and value-based digital investments.', icon: FiBarChart2 },
  { title: 'Capacity Building & Training', description: 'Delivering practical training programmes that strengthen digital skills for citizens, civil servants and entrepreneurs.', icon: FiUsers },
  { title: 'Infrastructure Management & Oversight', description: 'Monitoring and supporting the development of resilient digital infrastructure and technology-enabled public systems.', icon: FiHardDrive },
  { title: 'Data Governance', description: 'Promoting responsible data management, classification, protection and policy alignment across agencies.', icon: FiDatabase },
  { title: 'Innovation & Collaboration', description: 'Facilitating partnerships with institutions, innovators and industry to accelerate digital growth in the state.', icon: FiCpu },
  { title: 'Reporting & Advocacy', description: 'Advancing transparent reporting, performance accountability and public awareness around Kogi’s digital agenda.', icon: FiBookOpen },
];

const otherServices = ['Report Generation'];

const initiatives = [
  'Kogi Digital Bridge',
  'Kogi Smart Government House',
  'HealthCloud Kogi',
  'Data Science Fellowship',
  'Kogi Data Revolution',
  'Invest in Kogi',
  'AMP Kogi',
];

export default function ServicesPage() {
  return (
    <main className="bg-slate-50 text-slate-800">
      <section className="relative overflow-hidden bg-[linear-gradient(135deg,#0f2a4b_0%,#1d4ed8_60%,#2563eb_100%)] px-4 py-24 text-white sm:px-6 lg:px-8">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-cyan-400 blur-[140px]" />
          <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-white blur-[140px]" />
        </div>
        <div className="relative mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-blue-200">Services</p>
            <h1 className="mt-4 text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">Practical services that strengthen Kogi’s digital future.</h1>
            <p className="mt-6 text-lg leading-8 text-blue-50/90">KICTDA provides strategic and operational support for governance, infrastructure, talent, data and innovation across the state.</p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <div key={service.title} className="rounded-[1.5rem] border border-white/15 bg-white/10 p-7 shadow-lg backdrop-blur">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-white">
                    <Icon size={20} />
                  </div>
                  <h2 className="mt-6 text-xl font-semibold">{service.title}</h2>
                  <p className="mt-3 text-sm leading-7 text-blue-50/85">{service.description}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-16 grid gap-8 lg:grid-cols-[0.65fr_1.35fr]">
            <div className="rounded-[1.5rem] border border-white/15 bg-white/10 p-8 backdrop-blur">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-200">Other Services</p>
              <ul className="mt-6 space-y-3">
                {otherServices.map((item) => (
                  <li key={item} className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-sm font-medium text-white">{item}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-[1.5rem] border border-slate-200 bg-white p-8 shadow-sm">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">Projects & Initiatives</p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {initiatives.map((item) => (
                  <div key={item} className="rounded-[1.25rem] border border-slate-200 bg-slate-50 px-5 py-4 text-sm font-medium text-slate-700">{item}</div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-16 flex flex-wrap gap-4">
            <Link href="/contact" className="rounded-full bg-white px-6 py-3 font-semibold text-blue-700 transition hover:bg-blue-50">Request a consultation</Link>
            <Link href="/news" className="rounded-full border border-white/20 bg-white/10 px-6 py-3 font-semibold text-white transition hover:bg-white/15">View latest updates</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
