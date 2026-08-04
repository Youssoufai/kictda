import { FiCpu, FiGlobe, FiUsers, FiZap } from 'react-icons/fi';

const stats = [
  { value: '24+', label: 'Digital programs', icon: FiCpu },
  { value: '50k+', label: 'Citizens trained', icon: FiUsers },
  { value: '120', label: 'ICT projects', icon: FiGlobe },
  { value: '35', label: 'Strategic partners', icon: FiZap },
];

export default function Stats() {
  return (
    <section className="bg-[#020617] px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="section-shell rounded-[1.5rem] border border-white/10 bg-white/5 p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-400">
                <Icon size={20} />
              </div>
              <h2 className="mt-6 text-4xl font-bold text-white">{item.value}</h2>
              <p className="mt-3 text-sm uppercase tracking-[0.25em] text-slate-400">{item.label}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
