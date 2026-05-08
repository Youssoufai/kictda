import React from 'react'
import Image from "next/image";
import Link from 'next/link';
export default function Navbar() {
    return (
        <>
            <nav className="w-full bg-black text-white">
                <div className="flex justify-between items-center px-6 py-2 text-sm border-b border-gray-800">
                    <div className="flex items-center gap-6">
                        <span> info@kictda.kg.gov.ng</span>
                        <span> +234 800 7656 00</span>
                    </div>

                    <div className="flex items-center gap-6">
                        <a href="#" className="hover:text-green-400">Gov Portal</a>
                        <a href="#" className="hover:text-green-400">e-Services</a>
                        <a href="#" className="hover:text-green-400">Staff Webmail</a>
                    </div>
                </div>

                <div className="flex justify-between items-center px-6 py-4">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 flex items-center justify-center rounded-md font-bold">
                            <Image src="/images/logo.jpeg" alt="KICTDA Logo" width={40} height={40} />
                        </div>
                        <div>
                            <h1 className="font-bold text-lg">KICTDA</h1>
                            <p className="text-xs text-gray-400">KOGI STATE GOVERNMENT</p>
                        </div>
                    </div>

                    <div className="hidden md:flex gap-8 font-medium">
                        <Link href='/' className="hover:text-green-400">Home</Link>
                        <Link href='/about' className="hover:text-green-400">About Us</Link>
                        <Link href='/services' className="hover:text-green-400">Services</Link>
                        <Link href='/news' className="hover:text-green-400">News</Link>
                    </div>

                    <div className="flex items-center gap-4">
                        <Link href="/contact" className="bg-green-600 hover:bg-green-700 px-5 py-2 rounded-md font-semibold">
                            CONTACT AGENCY
                        </Link>
                    </div>
                </div>
            </nav>
        </>
    )
}
