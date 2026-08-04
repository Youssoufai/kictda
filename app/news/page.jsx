import Image from 'next/image';

const stories = [
  {
    title: 'KICTDA strengthens strategic collaboration for digital growth in Kogi State',
    date: '11 July 2026',
    category: 'Press Release',
    image: '/images/NITDA-MEETING.jpeg',
    summary: 'The agency advanced discussions on data governance, cloud hosting and digital infrastructure partnerships aimed at accelerating public-sector innovation.',
  },
  {
    title: 'Capacity building programme expands access to practical digital skills across Kogi communities',
    date: '22 June 2026',
    category: 'Program Update',
    image: '/images/capacity-training1.jpeg',
    summary: 'A new wave of training sessions equipped citizens, educators and entrepreneurs with practical tools for productivity, digital adoption and entrepreneurship.',
  },
  {
    title: 'KICTDA and partners deepen support for innovation, education technology and smart public services',
    date: '15 May 2026',
    category: 'Partnership',
    image: '/images/sweden.jpeg',
    summary: 'The agency continued to build strong partnerships focused on technology-enabled learning, policy alignment and sustainable state development.',
  },
  {
    title: 'Statewide digital advocacy campaign highlights the value of secure and inclusive technology',
    date: '03 May 2026',
    category: 'News',
    image: '/images/capacity-training.jpeg',
    summary: 'KICTDA’s outreach programme brought together institutions and communities to promote cybersecurity awareness, digital trust and responsible technology use.',
  },
];

export default function NewsPage() {
  return (
    <main className="bg-slate-50 text-slate-800">
      <section className="bg-[linear-gradient(135deg,#0f2a4b_0%,#1d4ed8_60%,#2563eb_100%)] px-4 py-24 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-blue-200">Newsroom</p>
            <h1 className="mt-4 text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">Latest updates from KICTDA.</h1>
            <p className="mt-6 text-lg leading-8 text-blue-50/90">Stay informed with the latest announcements, partnerships and programmes shaping Kogi’s digital future.</p>
          </div>

          <div className="mt-16 grid gap-8 lg:grid-cols-2 xl:grid-cols-4">
            {stories.map((story) => (
              <article key={story.title} className="overflow-hidden rounded-[1.5rem] border border-white/15 bg-white/10 shadow-lg backdrop-blur">
                <div className="relative h-48">
                  <Image src={story.image} alt={story.title} fill className="object-cover" />
                </div>
                <div className="p-6">
                  <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-200">{story.category}</p>
                  <h2 className="mt-4 text-xl font-semibold leading-tight">{story.title}</h2>
                  <p className="mt-4 text-sm leading-7 text-blue-50/85">{story.summary}</p>
                  <p className="mt-5 text-sm font-medium text-blue-100/90">{story.date}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
