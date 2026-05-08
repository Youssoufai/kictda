import Image from "next/image";
import React from "react";
import { MdElectricBolt, MdPublic, MdShield } from "react-icons/md";

export default function AboutPage() {
    return (
        <main className="bg-black text-white overflow-hidden">

            {/* HERO SECTION */}
            <section className="relative min-h-[90vh] flex items-center px-6 md:px-12 lg:px-20 overflow-hidden">

                {/* Background */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(16,185,129,0.18),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(234,179,8,0.12),transparent_35%)]" />

                <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] bg-size-[90px_90px]" />

                <div className="relative z-10 max-w-7xl mx-auto w-full">

                    <div className="max-w-5xl mx-auto text-center">

                        <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 backdrop-blur-xl text-emerald-300 text-sm tracking-wide">
                            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                            ABOUT KICTDA
                        </div>

                        <h1 className="mt-10 text-5xl md:text-7xl lg:text-[7rem] font-black leading-none tracking-tight">
                            <span className="block text-white/90">
                                Driving
                            </span>

                            <span className="block bg-linear-to-r from-emerald-400 via-white to-yellow-400 bg-clip-text text-transparent py-3">
                                DIGITAL
                            </span>

                            <span className="block text-white/90">
                                Transformation
                            </span>
                        </h1>

                        <p className="mt-10 max-w-3xl text-lg md:text-2xl text-gray-400 leading-relaxed">
                            The Kogi State Information and Communication Technology Development Agency
                            is committed to building a future-ready digital economy through innovation,
                            infrastructure, smart governance, and inclusive technology empowerment.
                        </p>

                    </div>

                </div>

                <div className="absolute bottom-0 left-0 w-full h-32 bg-linear-to-t from-black to-transparent" />

            </section>

            {/* STORY SECTION */}
            <section className="relative py-24 px-6 md:px-12 lg:px-20 border-t border-white/5">

                <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center lg:text-left text-center">

                    {/* IMAGE */}
                    <div className="relative">

                        <div className="absolute -inset-6 bg-emerald-500/10 blur-3xl rounded-full"></div>

                        <div className="relative overflow-hidden rounded-3xl border border-white/10">
                            <div className="relative min-h-150">
                                <Image
                                    src="/images/dg.jpeg"
                                    alt="KICTDA"
                                    fill
                                    className="object-cover grayscale hover:grayscale-0 transition duration-700"
                                />
                            </div>
                        </div>

                    </div>

                    {/* CONTENT */}
                    <div>

                        <span className="inline-block px-4 py-1 rounded-full border border-white/10 bg-white/5 text-sm tracking-wide text-gray-300">
                            OUR STORY
                        </span>

                        <h2 className="mt-8 text-4xl md:text-6xl font-extrabold leading-tight">
                            Building The Digital Backbone of Kogi State
                        </h2>

                        <p className="mt-8 text-lg text-gray-400 leading-relaxed">
                            KICTDA was established to accelerate digital transformation across
                            Kogi State by deploying sustainable technology initiatives that improve governance,
                            public service delivery, digital literacy, innovation, and economic growth.
                        </p>

                        <p className="mt-6 text-lg text-gray-400 leading-relaxed">
                            Through strategic partnerships, infrastructure development, and citizen-focused
                            programs, the agency continues to position Kogi State as a growing hub for
                            digital innovation and technology-driven development.
                        </p>

                        <div className="mt-10 flex flex-wrap gap-5">

                            <div className="px-6 py-4 rounded-2xl bg-zinc-900 border border-white/10">
                                <h3 className="text-3xl font-bold text-emerald-400">
                                    1k+
                                </h3>
                                <p className="text-gray-500 mt-2">
                                    Citizens Empowered
                                </p>
                            </div>

                            <div className="px-6 py-4 rounded-2xl bg-zinc-900 border border-white/10">
                                <h3 className="text-3xl font-bold text-yellow-400">
                                    20+
                                </h3>
                                <p className="text-gray-500 mt-2">
                                    Strategic Partners
                                </p>
                            </div>

                        </div>

                    </div>

                </div>

            </section>

            {/* MISSION VISION VALUES */}
            <section className="relative py-24 px-6 md:px-12 lg:px-20 bg-[#050505] border-t border-white/5">

                <div className="max-w-7xl mx-auto">

                    <div className="max-w-3xl mx-auto text-center">
                        <span className="text-sm tracking-[0.3em] text-emerald-400 uppercase">
                            Our Foundation
                        </span>

                        <h2 className="mt-6 text-4xl md:text-6xl font-extrabold leading-tight">
                            Mission, Vision & Core Values
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-16">

                        <div className="group p-10 rounded-3xl border border-white/10 bg-zinc-950 hover:border-emerald-500/40 transition duration-500">
                            <div className="text-emerald-400 text-5xl mb-8">
                                <MdElectricBolt />
                            </div>

                            <h3 className="text-3xl font-bold mb-6">
                                Mission
                            </h3>

                            <p className="text-gray-400 leading-relaxed text-lg">
                                To drive sustainable digital transformation through inclusive innovation,
                                smart governance, infrastructure expansion, and digital empowerment.
                            </p>
                        </div>

                        <div className="group p-10 rounded-3xl border border-white/10 bg-zinc-950 hover:border-yellow-500/40 transition duration-500">
                            <div className="text-yellow-400 text-5xl mb-8">
                                <MdPublic />
                            </div>

                            <h3 className="text-3xl font-bold mb-6">
                                Vision
                            </h3>

                            <p className="text-gray-400 leading-relaxed text-lg">
                                To position Kogi State as a leading digital innovation ecosystem
                                powered by technology, connectivity, and human capital development.
                            </p>
                        </div>

                        <div className="group p-10 rounded-3xl border border-white/10 bg-zinc-950 hover:border-emerald-500/40 transition duration-500">
                            <div className="text-emerald-400 text-5xl mb-8">
                                <MdShield />
                            </div>

                            <h3 className="text-3xl font-bold mb-6">
                                Core Values
                            </h3>

                            <p className="text-gray-400 leading-relaxed text-lg">
                                Innovation, transparency, inclusion, excellence,
                                collaboration, and sustainable impact remain at the core
                                of everything we do.
                            </p>
                        </div>

                    </div>

                </div>

            </section>

            {/* TIMELINE */}
            <section className="relative py-24 px-6 md:px-12 lg:px-20 border-t border-white/5">

                <div className="max-w-5xl mx-auto">

                    <div className="text-center">
                        <span className="text-sm tracking-[0.3em] uppercase text-emerald-400">
                            Journey
                        </span>

                        <h2 className="mt-6 text-4xl md:text-6xl font-extrabold">
                            Our Growth Timeline
                        </h2>
                    </div>

                    <div className="mt-20 space-y-12">

                        {[
                            {
                                year: "2025",
                                title: "Digital Transformation Acceleration",
                                desc: "KICTDA launched a renewed statewide digital transformation agenda focused on innovation, infrastructure, and smart governance initiatives.",
                            },
                            {
                                year: "2025",
                                title: "AI & Digital Skills Programs",
                                desc: "The agency introduced AI capacity-building programs and digital literacy initiatives aimed at empowering citizens and young innovators.",
                            },
                            {
                                year: "2026",
                                title: "Strategic Global Partnerships",
                                desc: "KICTDA expanded collaborations with local and international technology partners to strengthen innovation and digital inclusion efforts.",
                            },
                            {
                                year: "2026",
                                title: "Infrastructure & Innovation Expansion",
                                desc: "Ongoing investments in broadband expansion, e-government systems, and innovation ecosystems continue to shape Kogi’s digital future.",
                            },
                        ].map((item, index) => (
                            <div
                                key={index}
                                className="relative pl-12 border-l border-white/10"
                            >

                                <div className="absolute -left-2.5 top-2 w-5 h-5 rounded-full bg-emerald-500 shadow-[0_0_25px_rgba(16,185,129,0.7)]"></div>

                                <div className="rounded-3xl border border-white/10 bg-zinc-950 p-8">
                                    <span className="text-emerald-400 text-sm tracking-[0.2em] uppercase">
                                        {item.year}
                                    </span>

                                    <h3 className="mt-4 text-3xl font-bold">
                                        {item.title}
                                    </h3>

                                    <p className="mt-4 text-gray-400 leading-relaxed text-lg">
                                        {item.desc}
                                    </p>
                                </div>

                            </div>
                        ))}

                    </div>

                </div>

            </section>

            {/* LEADERSHIP */}
            <section className="relative py-24 px-6 md:px-12 lg:px-20 bg-[#050505] border-t border-white/5">

                <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center lg:text-left text-center">

                    <div>
                        <span className="inline-block px-4 py-1 rounded-full border border-white/10 bg-white/5 text-sm text-gray-300">
                            LEADERSHIP
                        </span>

                        <div className="text-7xl text-emerald-500 mt-8">
                            “
                        </div>

                        <h2 className="text-4xl md:text-6xl font-extrabold leading-tight">
                            Technology Must Create Opportunities For Everyone
                        </h2>

                        <p className="mt-8 text-lg text-gray-400 leading-relaxed">
                            Our leadership remains focused on building a digitally inclusive
                            future that empowers citizens, supports innovation,
                            and strengthens governance through technology.
                        </p>

                        <div className="mt-10">
                            <h4 className="text-2xl font-bold">
                                Dr Bashir Tenuche
                            </h4>

                            <p className="text-emerald-400 mt-2">
                                Director General, KICTDA
                            </p>
                        </div>

                    </div>

                    <div className="relative">

                        <div className="absolute -inset-8 bg-emerald-500/10 blur-3xl rounded-full"></div>

                        <div className="relative overflow-hidden rounded-3xl border border-white/10">
                            <div className="relative min-h-162.5">
                                <Image
                                    src="/images/dg.jpeg"
                                    alt="Director General"
                                    fill
                                    className="object-cover grayscale hover:grayscale-0 transition duration-700"
                                />
                            </div>
                        </div>

                    </div>

                </div>

            </section>

            {/* CTA */}
            <section className="relative overflow-hidden py-28 px-6 md:px-12 lg:px-20 bg-linear-to-r from-[#012b1c] via-[#018a49] to-[#012b1c]">

                <div className="absolute top-10 left-20 w-72 h-72 bg-emerald-400/20 blur-[120px] rounded-full"></div>
                <div className="absolute bottom-10 right-20 w-80 h-80 bg-yellow-400/20 blur-[140px] rounded-full"></div>

                <div className="relative max-w-5xl mx-auto text-center">

                    <h2 className="text-4xl md:text-7xl font-black uppercase leading-none">
                        Building The Future Through Technology
                    </h2>

                    <p className="mt-8 text-xl text-white/90 leading-relaxed max-w-3xl mx-auto">
                        Join us in advancing digital innovation, empowering communities,
                        and transforming governance across Kogi State.
                    </p>

                    <div className="mt-12 flex flex-col sm:flex-row justify-center gap-6">

                        <button className="px-10 py-5 bg-black text-white rounded-xl font-bold uppercase tracking-[0.15em] hover:scale-[1.02] transition">
                            Explore Programs
                        </button>

                        <button className="px-10 py-5 border-2 border-black text-black rounded-xl font-bold uppercase tracking-[0.15em] hover:bg-black hover:text-white transition">
                            Partner With Us
                        </button>

                    </div>

                </div>

            </section>

        </main>
    );
}