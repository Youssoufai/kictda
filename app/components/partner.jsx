import React from 'react'

export default function Partner() {
    return (
        <section className="relative overflow-hidden bg-linear-to-r from-[#012b1c] via-[#018a49] to-[#012b1c] py-28 px-6 md:px-12 lg:px-16 border border-gray-800">
            <div className="absolute inset-0 opacity-20 pointer-events-none">
                <div className="absolute top-10 left-20 w-72 h-72 bg-emerald-400 blur-[120px] rounded-full"></div>
                <div className="absolute bottom-10 right-20 w-80 h-80 bg-emerald-300 blur-[140px] rounded-full"></div>
            </div>

            <div className="relative max-w-6xl mx-auto text-center">
                <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold uppercase leading-none tracking-tight">
                    <span className="text-white">Partner With</span>
                    <span className="text-black"> KICTDA</span>
                </h2>

                <p className="mt-8 max-w-4xl mx-auto text-lg md:text-2xl text-white/90 leading-relaxed font-medium">
                    Join us in building a robust digital ecosystem. We welcome
                    collaborations with tech firms, NGOs, and educational institutions.
                </p>

                <div className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-6">
                    <a href="#" className="inline-flex items-center justify-center min-w-70 px-10 py-5 bg-black text-white text-sm md:text-lg font-bold uppercase tracking-[0.15em] rounded-md hover:scale-[1.02] transition duration-300 shadow-lg">
                        Become a Partner
                    </a>
                    <a href="#" className="inline-flex items-center justify-center min-w-70 px-10 py-5 border-2 border-black text-black text-sm md:text-lg font-bold uppercase tracking-[0.15em] rounded-md hover:bg-black hover:text-white transition duration-300">
                        View Guidelines
                    </a>
                </div>
            </div>
        </section>
    )
}
