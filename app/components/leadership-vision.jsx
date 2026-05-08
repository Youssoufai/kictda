import Image from "next/image";
import React from "react";

export default function LeadershipVision({
    image = "/images/dg.jpeg",
    name = "Dr Bashir Tenuche",
    title = "Director General KICTDA",
    quote = "Digital empowerment begins with a clear vision and sustained collaboration.",
    message = "Our mission is to bridge the digital divide, support local innovation, and provide inclusive access to technology for every community in Kogi State.",
    link = "#",
}) {
    return (
        <section className="bg-black text-white py-20 px-6 lg:px-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="relative group">
                    <div className="overflow-hidden rounded-2xl border border-green-900/30">
                        <div className="relative w-full min-h-105">
                            <Image
                                src={image}
                                alt={name}
                                fill
                                className="object-cover grayscale group-hover:grayscale-0 transition duration-500"
                            />
                        </div>
                    </div>

                    <div className="absolute bottom-0 left-0 w-full p-6 bg-linear-to-t from-black/90 to-transparent">
                        <h4 className="text-lg font-semibold">{name}</h4>
                        <p className="text-sm text-green-600 font-semibold">{title}</p>
                    </div>
                </div>

                <div>
                    <span className="inline-block px-4 py-1 mb-6 text-sm rounded-full bg-white/5 border border-white/10 text-gray-300">
                        LEADERSHIP VISION
                    </span>

                    <div className="text-green-600 text-6xl leading-none mb-4">“</div>

                    <h2 className="text-3xl lg:text-5xl font-extrabold leading-tight mb-6">{quote}</h2>

                    <p className="text-gray-400 leading-relaxed mb-8 max-w-xl">{message}</p>

                    <a href={link} className="inline-flex items-center gap-2 text-sm uppercase tracking-wide text-white hover:text-green-400">
                        Read Full Message →
                    </a>
                </div>
            </div>
        </section>
    );
}
