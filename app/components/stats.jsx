import React from 'react'

function Stats() {
    return (
        <>
            <section className="bg-[#0b0f0d] py-20 px-6">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

                    {/*   <!-- CARD 1 --> */}
                    <div className="border border-gray-800 rounded-xl p-8 bg-[#0d1110]">
                        <div className="text-green-500 mb-6">
                            {/* Icon */}
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeWidth="2" d="M9.75 17L9 21m6-4l.75 4M4.5 3h15a1.5 1.5 0 011.5 1.5v9A1.5 1.5 0 0119.5 15h-15A1.5 1.5 0 013 13.5v-9A1.5 1.5 0 014.5 3z" />
                            </svg>
                        </div>
                        <h2 className="text-5xl font-bold text-white mb-2">24+</h2>
                        <p className="text-gray-400 tracking-widest text-sm">DIGITAL PROGRAMS</p>
                    </div>

                    {/*   <!-- CARD 2 --> */}
                    <div className="border border-gray-800 rounded-xl p-8 bg-[#0d1110]">
                        <div className="text-green-500 mb-6">
                            {/* Icon */}
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeWidth="2" d="M17 20h5V4H2v16h5m10 0v-6H7v6m10 0H7" />
                            </svg>
                        </div>
                        <h2 className="text-5xl font-bold text-white mb-2">50k+</h2>
                        <p className="text-gray-400 tracking-widest text-sm">CITIZENS TRAINED</p>
                    </div>

                    {/*   <!-- CARD 3 --> */}
                    <div className="border border-gray-800 rounded-xl p-8 bg-[#0d1110]">
                        <div className="text-green-500 mb-6">
                            {/* Icon */}
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
                            </svg>
                        </div>
                        <h2 className="text-5xl font-bold text-white mb-2">120</h2>
                        <p className="text-gray-400 tracking-widest text-sm">ICT PROJECTS</p>
                    </div>

                    {/*   <!-- CARD 4 --> */}
                    <div className="border border-gray-800 rounded-xl p-8 bg-[#0d1110]">
                        <div className="text-green-500 mb-6">
                            {/* Icon */}
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeWidth="2" d="M8 10h.01M16 10h.01M9 16h6M12 3C7 3 3 7 3 12s4 9 9 9 9-4 9-9-4-9-9-9z" />
                            </svg>
                        </div>
                        <h2 className="text-5xl font-bold text-white mb-2">35</h2>
                        <p className="text-gray-400 tracking-widest text-sm">STRATEGIC PARTNERS</p>
                    </div>

                </div>
            </section>
        </>
    )
}

export default Stats
