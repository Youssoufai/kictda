import Image from "next/image";

/* <!-- Newsletter Section --> */
import React from 'react'

function Footer() {
    return (
        <>
            <section className="bg-black border-t border-emerald-700/40 px-6 md:px-12 lg:px-16 py-20">
                <div className="max-w-7xl mx-auto">
                    <div className="rounded-2xl border border-gray-800 bg-zinc-950 px-8 md:px-14 py-14">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                            {/*  <!-- Left Content --> */}
                            <div>
                                <h2 className="text-4xl md:text-6xl font-extrabold uppercase text-white leading-none">
                                    Stay Connected
                                </h2>

                                <p className="mt-6 text-lg md:text-2xl text-gray-300 leading-relaxed max-w-2xl">
                                    Subscribe to our official newsletter to receive the latest updates on digital
                                    policies, training programs, and tech opportunities in Kogi State.
                                </p>
                            </div>

                            {/*  <!-- Right Form --> */}
                            <div>
                                <form className="flex flex-col sm:flex-row gap-4">
                                    <div className="flex-1 flex items-center gap-4 rounded-md border border-gray-800 bg-black px-6 py-5">
                                        <span className="text-gray-400 text-xl">✉</span>
                                        <input
                                            type="email"
                                            placeholder="Enter your email address"
                                            className="w-full bg-transparent text-white placeholder:text-gray-500 focus:outline-none text-lg"
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        className="px-10 py-5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold uppercase tracking-[0.15em] rounded-md transition"
                                    >
                                        Subscribe
                                    </button>
                                </form>

                                <p className="mt-5 text-sm md:text-base uppercase tracking-[0.08em] text-gray-300">
                                    By subscribing, you agree to our
                                    <a href="#" className="text-emerald-500 hover:text-emerald-400 transition">
                                        Privacy Policy
                                    </a>.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>


            {/* /* <!-- Footer Section --> */}
            <footer className="bg-black text-white px-6 md:px-12 lg:px-16 pt-20 pb-10 border-t border-gray-900">
                <div className="max-w-7xl mx-auto">
                    {/*     <!-- Top Footer --> */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16 border-b border-gray-800">
                        {/*   <!-- Brand --> */}
                        <div>
                            <div className="flex items-center gap-4 mb-8">
                                <div className="w-14 h-14 rounded-md bg-emerald-600 flex items-center justify-center text-2xl font-extrabold">
                                    <Image src="/images/logo.jpeg" alt="KICTDA Logo" width={56} height={56} />
                                </div>
                                <h3 className="text-3xl font-extrabold uppercase">KICTDA</h3>
                            </div>

                            <p className="text-gray-300 text-lg leading-relaxed max-w-sm">
                                Driving Digital Transformation in Kogi State through innovative policies,
                                infrastructure development, and digital literacy programs.
                            </p>

                            <div className="flex items-center gap-5 mt-8">
                                <a href="#" className="w-14 h-14 rounded-full border border-gray-700 flex items-center justify-center hover:border-emerald-500 transition">𝕏</a>
                                <a href="#" className="w-14 h-14 rounded-full border border-gray-700 flex items-center justify-center hover:border-emerald-500 transition">in</a>
                                <a href="#" className="w-14 h-14 rounded-full border border-gray-700 flex items-center justify-center hover:border-emerald-500 transition">f</a>
                            </div>
                        </div>

                        {/*   <!-- Agency --> */}
                        <div>
                            <h4 className="text-2xl font-bold mb-8">Agency</h4>
                            <ul className="space-y-5 text-gray-300 text-lg">
                                <li><a href="#" className="hover:text-white">About KICTDA</a></li>
                                <li><a href="#" className="hover:text-white">Leadership</a></li>
                                <li><a href="#" className="hover:text-white">Careers</a></li>
                                <li><a href="#" className="hover:text-white">Tenders & Bids</a></li>
                            </ul>
                        </div>

                        {/*   <!-- Resources --> */}
                        <div>
                            <h4 className="text-2xl font-bold mb-8">Resources</h4>
                            <ul className="space-y-5 text-gray-300 text-lg">
                                <li><a href="#" className="hover:text-white">ICT Policies</a></li>
                                <li><a href="#" className="hover:text-white">Annual Reports</a></li>
                                <li><a href="#" className="hover:text-white">Press Releases</a></li>
                                <li><a href="#" className="hover:text-white">E-Government Portal</a></li>
                            </ul>
                        </div>

                        {/*   <!-- Contact --> */}
                        <div>
                            <h4 className="text-2xl font-bold mb-8">Contact</h4>
                            <div className="space-y-6 text-gray-300 text-lg">
                                <p>📍 State Secretariat Complex,<br /> Lokoja, Kogi State, Nigeria</p>
                                <p>✉ info@kictda.kg.gov.ng</p>
                                <p>📞 +234 800 0748 00</p>
                            </div>
                        </div>
                    </div>

                    {/*  <!-- Bottom Footer --> */}
                    <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-gray-300 text-base">
                        <p>
                            © 2026 Kogi State Information and Communication Technology Development Agency.
                            All rights reserved.
                        </p>

                        <div className="flex items-center gap-8">
                            <a href="#" className="hover:text-white">Privacy Policy</a>
                            <a href="#" className="hover:text-white">Terms of Service</a>
                        </div>
                    </div>
                </div>
            </footer>

        </>
    )
}

export default Footer
