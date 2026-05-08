import Image from "next/image";
import React from 'react'

export default function News() {
    return (
        <section className="bg-black text-white px-6 md:px-12 lg:px-16 py-16">
            <div className="max-w-7xl mx-auto">
                {/*    <!-- Header --> */}
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8 mb-14">
                    <div>
                        <h2 className="text-4xl md:text-6xl font-extrabold uppercase tracking-tight leading-none">
                            <span className="text-white">Agency</span>
                            <span className="text-emerald-500"> Updates</span>
                        </h2>

                        <p className="mt-6 text-lg md:text-2xl text-gray-300 max-w-3xl leading-relaxed">
                            Stay informed with the latest news, press releases, and announcements from
                            KICTDA.
                        </p>
                    </div>

                    <a href="#"
                        className="inline-flex items-center gap-3 text-sm md:text-lg font-semibold tracking-[0.2em] uppercase border-b border-emerald-500 pb-2 hover:text-emerald-400 transition">
                        View Newsroom
                        <span className="text-xl">→</span>
                    </a>
                </div>

                {/*  <!-- Content Grid --> */}
                <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                    {/*  <!-- Featured Card --> */}
                    <div className="xl:col-span-2 rounded-2xl overflow-hidden border border-gray-800 bg-zinc-950">
                        <div className="grid md:grid-cols-2">
                            {/*      <!-- Image --> */}
                            <div className="relative w-full min-h-80 md:min-h-full">
                                <Image
                                    src="/images/NITDA-MEETING.jpeg"
                                    alt="Government Press Release"
                                    fill
                                    className="object-cover object-center"
                                />
                            </div>

                            {/*  <!-- Text --> */}
                            <div className="p-8 md:p-10 flex flex-col justify-center">
                                <div className="flex items-center gap-4 text-sm uppercase tracking-[0.2em] font-semibold mb-6">
                                    <span className="text-emerald-500">Press Release</span>
                                    <span className="text-gray-400">📅 Feb 11, 2026</span>
                                </div>

                                <h3 className="text-3xl md:text-5xl font-extrabold leading-tight mb-6">
                                    Strategic Engagement with NITDA on Data Sovereignty and National Digital Growth
                                </h3>

                                <p className="text-gray-300 text-lg leading-relaxed">
                                    Productive visit to the NITDA headquarters, where I had the privilege of meeting with Dr. Mohammed Aminu Lawal (SA to the DG on Policy) for an insightful engagement on data sovereignty. Our discussions focused on data centres, cloud hosting, and data classification—particularly the distinction between public and private data. We explored how strategic data localization can position Nigeria as a trusted hub for data hosting, attract foreign investment, and strengthen our digital economy.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/*  <!-- Right Sidebar --> */}
                    <div className="space-y-8">
                        {/*  <!-- Event Card --> */}
                        <div className="rounded-2xl border border-gray-800 bg-zinc-950 p-8 hover:border-emerald-500 transition">
                            <div className="flex items-center gap-4 text-sm uppercase tracking-[0.2em] font-semibold mb-6">
                                <span className="text-yellow-400">Event</span>
                                <span className="text-gray-400">Dec, 2025</span>
                            </div>

                            <h4 className="text-2xl md:text-3xl font-bold leading-snug mb-5">
                                What will Kogi look like in 2056? Reflections from the 3-Day Infrastructure Development Summit
                            </h4>

                            <p className="text-gray-300 text-lg leading-relaxed mb-8">
                                Three impactful days of strategy, insight, and bold forward thinking on promoting infrastructure development, in alignment with Kogi State’s 32-Year Development Plan—held at the Army Resource Centre, Asokoro. From exciting speakers to truly enlightening discussions, one big question remains
                            </p>

                            <a href="#"
                                className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] hover:text-emerald-400 transition">
                                Read More <span>›</span>
                            </a>
                        </div>

                        {/*   <!-- Announcement Card --> */}
                        <div className="rounded-2xl border border-gray-800 bg-zinc-950 p-8 hover:border-emerald-500 transition">
                            <div className="flex items-center gap-4 text-sm uppercase tracking-[0.2em] font-semibold mb-6">
                                <span className="text-white">Announcement</span>
                                <span className="text-gray-400">Feb 20, 2026</span>
                            </div>

                            <h4 className="text-2xl md:text-3xl font-bold leading-snug mb-5">
                                Empowering Nigeria’s Next Generation of Innovators: Insights from the Ericsson National Hackathon Launch
                            </h4>

                            <p className="text-gray-300 text-lg leading-relaxed mb-8">
                                I had the privilege of joining industry leaders and innovators at the launch of the Ericsson National Hackathon and the Ericsson Educate Programme—an initiative focused on empowering young Nigerians with cutting-edge digital skills and innovation opportunities.
                            </p>

                            <a href="#"
                                className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] hover:text-emerald-400 transition">
                                Read More <span>›</span>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

