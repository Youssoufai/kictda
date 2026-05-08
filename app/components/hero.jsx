import Image from "next/image";
import React from "react";

export default function Hero() {
    return (
        <section className="relative min-h-screen overflow-hidden bg-[#030712] text-white">

            {/* Ambient Background */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,197,94,0.15),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(234,179,8,0.12),transparent_35%)]" />

            {/* Grid Overlay */}
            <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] bg-size-[90px_90px]" />

            {/* Gradient Fade Bottom */}
            <div className="absolute bottom-0 left-0 w-full h-32 bg-linear-to-t from-[#030712] to-transparent" />

            {/* Main Content */}
            <div className="relative z-10 w-full max-w-7xl mx-auto px-6 py-24 lg:py-32 flex justify-center items-center min-h-screen">

                {/* LEFT CONTENT */}
                <div className="max-w-3xl mx-auto text-center">

                    {/* Badge */}
                    <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full border border-green-500/20 bg-green-500/10 backdrop-blur-xl text-green-300 text-sm tracking-wide shadow-lg shadow-green-500/10">
                        <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                        OFFICIAL KOGI STATE ICT AGENCY
                    </div>

                    {/* Heading */}
                    <h1 className="mt-8 font-black leading-none tracking-tight animate-fade-in">

                        <span className="block text-5xl md:text-6xl lg:text-7xl text-white/90">
                            Building The
                        </span>

                        <span className="block text-6xl md:text-7xl lg:text-[7rem] bg-linear-to-r from-green-400 via-white to-yellow-400 bg-clip-text text-transparent py-2">
                            DIGITAL
                        </span>

                        <span className="block text-5xl md:text-6xl lg:text-7xl text-white/90">
                            Future of Kogi
                        </span>

                    </h1>

                    {/* Description */}
                    <p className="mt-8 max-w-2xl text-lg md:text-xl text-gray-400 leading-relaxed animate-fade-in" style={{ animationDelay: '0.5s' }}>
                        Advancing innovation, smart governance, digital infrastructure,
                        and technology empowerment across Kogi State through transformative initiatives.
                    </p>

                    {/* Buttons */}
                    <div className="flex flex-col sm:flex-row gap-5 mt-12 justify-center">

                        <button className="px-8 py-4 rounded-2xl bg-green-500 hover:bg-green-400 transition-all duration-300 font-semibold shadow-[0_0_40px_rgba(34,197,94,0.25)] hover:scale-[1.02] hover:shadow-[0_0_50px_rgba(34,197,94,0.4)]">
                            Explore Programs
                        </button>

                        <button className="px-8 py-4 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl hover:bg-white hover:text-black transition-all duration-300 font-semibold hover:border-white/30">
                            Partner With Us
                        </button>

                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-8 max-w-xl mt-16 mx-auto">

                        <div className="text-center">
                            <h3 className="text-4xl font-bold text-green-400">
                                20+
                            </h3>
                            <p className="text-gray-500 mt-2">
                                Digital Initiatives
                            </p>
                        </div>

                        <div className="text-center">
                            <h3 className="text-4xl font-bold text-yellow-400">
                                2k+
                            </h3>
                            <p className="text-gray-500 mt-2">
                                Citizens Empowered
                            </p>
                        </div>

                        <div className="text-center">
                            <h3 className="text-4xl font-bold text-green-400">
                                20+
                            </h3>
                            <p className="text-gray-500 mt-2">
                                Strategic Partners
                            </p>
                        </div>

                    </div>

                    {/* Partners */}
                    <div className="mt-20">

                        <p className="text-sm tracking-[0.3em] text-gray-500 mb-6">
                            IN COLLABORATION WITH
                        </p>

                        <div className="flex flex-wrap items-center gap-5 justify-center">

                            <div className="bg-white/5 border border-white/10 rounded-2xl px-6 py-4 backdrop-blur-xl hover:border-green-500/30 transition-all duration-300 hover:bg-green-500/5">
                                <Image
                                    src="/images/ibm.webp"
                                    width={70}
                                    height={40}
                                    alt="IBM"
                                    className="object-contain"
                                />
                            </div>

                            <div className="bg-white/5 border border-white/10 rounded-2xl px-6 py-4 backdrop-blur-xl hover:border-yellow-500/30 transition-all duration-300 hover:bg-yellow-500/5">
                                <Image
                                    src="/images/nitda.png"
                                    width={70}
                                    height={40}
                                    alt="NITDA"
                                    className="object-contain"
                                />
                            </div>

                            <div className="bg-white/5 border border-white/10 rounded-2xl px-6 py-4 backdrop-blur-xl hover:border-green-500/30 transition-all duration-300 hover:bg-green-500/5">
                                <Image
                                    src="/images/logo.jpeg"
                                    width={50}
                                    height={40}
                                    alt="Partner"
                                    className="object-contain"
                                />
                            </div>

                        </div>

                    </div>

                </div>

                {/* RIGHT VISUAL */}


            </div>

        </section>
    );
}