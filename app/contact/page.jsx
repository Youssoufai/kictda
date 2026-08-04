import Link from 'next/link';
import { FiMail, FiMapPin, FiPhone } from 'react-icons/fi';

export default function ContactPage() {
  return (
    <main className="bg-[#030712] text-white">
      <section className="px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-400">Contact</p>
            <h1 className="mt-4 text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">Let’s build the next chapter of digital Kogi together.</h1>
            <p className="mt-6 text-lg leading-8 text-slate-300">Whether you are a government partner, institution, private sector stakeholder or citizen, we welcome your inquiries and collaboration ideas.</p>

            <div className="mt-10 space-y-5">
              <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-5">
                <FiMail className="mt-1 text-emerald-400" size={20} />
                <div>
                  <p className="font-semibold">Email</p>
                  <a href="mailto:info@kictda.kg.gov.ng" className="text-slate-300">info@kictda.kg.gov.ng</a>
                </div>
              </div>
              <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-5">
                <FiPhone className="mt-1 text-emerald-400" size={20} />
                <div>
                  <p className="font-semibold">Phone</p>
                  <a href="tel:+234800074800" className="text-slate-300">+234 800 0748 00</a>
                </div>
              </div>
              <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-5">
                <FiMapPin className="mt-1 text-emerald-400" size={20} />
                <div>
                  <p className="font-semibold">Office</p>
                  <p className="text-slate-300">State Secretariat Complex, Lokoja, Kogi State, Nigeria</p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8">
            <h2 className="text-2xl font-semibold">Send an inquiry</h2>
            <form className="mt-8 space-y-5">
              <div>
                <label className="mb-2 block text-sm text-slate-400">Full name</label>
                <input className="w-full rounded-2xl border border-white/10 bg-[#020617] px-4 py-3 outline-none ring-0" placeholder="Your name" />
              </div>
              <div>
                <label className="mb-2 block text-sm text-slate-400">Email address</label>
                <input className="w-full rounded-2xl border border-white/10 bg-[#020617] px-4 py-3 outline-none ring-0" placeholder="you@example.com" />
              </div>
              <div>
                <label className="mb-2 block text-sm text-slate-400">How can we help?</label>
                <textarea className="min-h-36 w-full rounded-2xl border border-white/10 bg-[#020617] px-4 py-3 outline-none ring-0" placeholder="Tell us about your request or partnership idea" />
              </div>
              <button className="rounded-full bg-emerald-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-emerald-400">Submit request</button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
