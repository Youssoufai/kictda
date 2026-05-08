import Image from "next/image";
import React from "react";

const defaultPrograms = [
    {
        title: "Digital Skills Bootcamp",
        description: "Upskilling citizens through coding, data literacy, and tech training.",
        image: "/images/kogi-cbt.jpeg",
        link: "#",
        status: "Active",
        status_color: "bg-green-500 text-black",
    },
    {
        title: "Strategic Visit to Stockholm: Advancing Kogi’s Digital and Innovation Agenda",
        description: "My working visit to Stockholm, Sweden was anchored on the growing partnership between Kogi State and Schooltry, an EdTech company recently deployed in the state. The visit provided an opportunity for key stakeholders, including the leadership of Prince Abubakar Audu University and the Kogi State ICT Development Agency, to understudy global best practices in innovation, education technology, and digital transformation.",
        image: "/images/sweden.jpeg",
        link: "#",
        status: "Ongoing",
        status_color: "bg-yellow-500 text-black",
    },
    {
        title: "AI Capacity Training",
        description: "Our 3-Day AI Capacity Training in Lokoja brought together 100 registered participants for an intensive session on AI for Productivity, Efficiency & Profitability. Artificial Intelligence, Kogi State Development Vision and Continuity This programme aligns directly with the Kogi State 32-Year Development Plan",
        image: "/images/capacity-training.jpeg",
        link: "#",
        status: "New",
        status_color: "bg-blue-500 text-white",
    },
];

export default function Featured({ programs = defaultPrograms }) {
    return (
        <section className="bg-black text-white py-16 px-6 lg:px-20">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-12">
                <div>
                    <span className="inline-flex items-center gap-2 bg-green-900/30 text-green-400 px-4 py-1 rounded-full text-sm mb-4">
                        <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                        INITIATIVES
                    </span>

                    <h2 className="text-4xl lg:text-5xl font-extrabold">
                        FEATURED <span className="text-green-500">PROGRAMS</span>
                    </h2>

                    <p className="text-gray-400 mt-4 max-w-2xl">
                        Discover the key initiatives driving digital inclusion, infrastructure, and skills development across the state.
                    </p>
                </div>

                <a
                    href="#"
                    className="mt-6 lg:mt-0 text-sm tracking-wide uppercase text-white hover:text-green-400 flex items-center gap-2"
                >
                    View All Programs →
                </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {programs.map((program, index) => (
                    <div
                        key={index}
                        className="bg-zinc-900 rounded-2xl overflow-hidden shadow-lg hover:scale-[1.02] transition duration-300"
                    >
                        <div className="relative">
                            <Image src={program.image} alt={program.title} width={400} height={300} className="w-full h-56 object-cover" />

                            {program.status && (
                                <span
                                    className={`absolute bottom-4 right-4 px-3 py-1 text-xs font-semibold rounded ${program.status_color}`}
                                >
                                    {program.status}
                                </span>
                            )}
                        </div>

                        <div className="p-6">
                            <h3 className="text-xl font-bold mb-3">{program.title}</h3>
                            <p className="text-gray-400 text-sm leading-relaxed mb-6">{program.description}</p>
                            <a
                                href={program.link ?? "#"}
                                className="text-sm uppercase tracking-wide flex items-center gap-2 text-white hover:text-green-400"
                            >
                                Learn More →
                            </a>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
