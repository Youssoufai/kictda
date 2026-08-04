'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FiArrowRight, FiPlay } from 'react-icons/fi';

const slides = [
  {
    eyebrow: 'Official Kogi State ICT Agency',
    title: 'Building a future-ready digital Kogi',
    description:
      'We are accelerating smart governance, digital infrastructure, innovation and citizen empowerment through structured transformation initiatives.',
    image: '/images/NITDA-ecosystem.jpeg',
    accent: 'Digital Infrastructure',
  },
  {
    eyebrow: 'Innovation-led services',
    title: 'Connecting people, policy and technology',
    description:
      'Our programs blend infrastructure, training and strategic partnerships to create measurable impact across communities.',
    image: '/images/capacity-training.jpeg',
    accent: 'Skills & Inclusion',
  },
  {
    eyebrow: 'Forward-looking vision',
    title: 'A resilient digital ecosystem for every citizen',
    description:
      'From data policy to public service innovation, KICTDA is shaping an integrated digital future for the state.',
    image: '/images/dg.jpeg',
    accent: 'Governance & Growth',
  },
];

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 5500);

    return () => window.clearInterval(timer);
  }, []);

  const currentSlide = slides[activeSlide];

  return (
    <section className="relative overflow-hidden bg-[#030712] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(16,185,129,0.16),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(250,204,21,0.16),transparent_35%)]" />
      <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] bg-size-[80px_80px]" />
      <div className="relative mx-auto flex min-h-[88vh] max-w-7xl flex-col justify-center px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-3 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-300">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse-soft" />
              {currentSlide.eyebrow}
            </div>

            <h1 className="mt-8 text-4xl font-black leading-[0.95] tracking-tight sm:text-5xl lg:text-7xl">
              <span className="block text-white/90">{currentSlide.title.split('digital')[0]}</span>
              <span className="mt-2 block bg-gradient-to-r from-emerald-400 via-white to-amber-300 bg-clip-text text-transparent">
                {currentSlide.title.includes('digital') ? 'digital' : 'future-ready'}
                {currentSlide.title.includes('digital') ? ' ' : ''}
                {currentSlide.title.includes('digital') ? 'Kogi' : 'Kogi'}
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
              {currentSlide.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/services" className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3.5 font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:bg-emerald-400">
                Explore programs <FiArrowRight />
              </Link>
              <Link href="/contact" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3.5 font-semibold text-white transition hover:bg-white/10">
                Partner with us <FiArrowRight />
              </Link>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {[
                { value: '24+', label: 'Digital programs' },
                { value: '50k+', label: 'Citizens trained' },
                { value: '35', label: 'Strategic partners' },
              ].map((item) => (
                <div key={item.label} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center backdrop-blur">
                  <p className="text-2xl font-semibold text-emerald-400">{item.value}</p>
                  <p className="mt-1 text-sm text-slate-400">{item.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 rounded-[2rem] bg-emerald-500/20 blur-3xl" />
            <div className="glass-panel section-shell relative overflow-hidden rounded-[2rem] p-3">
              <div className="relative h-[420px] overflow-hidden rounded-[1.5rem] sm:h-[500px]">
                <Image src={currentSlide.image} alt={currentSlide.title} fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-[#020617]/30 to-transparent" />

                <div className="absolute left-5 top-5 rounded-full border border-white/10 bg-black/40 px-4 py-2 text-sm font-medium text-slate-200">
                  {currentSlide.accent}
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                  <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-1 text-sm text-emerald-300">
                    <FiPlay />
                    Premium digital transformation
                  </div>
                  <div className="mt-4 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xl font-semibold text-white">{currentSlide.title}</p>
                      <p className="mt-1 text-sm text-slate-300">{currentSlide.description}</p>
                    </div>
                    <Link href="/about" className="rounded-full border border-white/10 bg-white/10 p-3 text-white transition hover:bg-white/20">
                      <FiArrowRight />
                    </Link>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between px-2 pb-2">
                <div className="flex gap-2">
                  {slides.map((slide, index) => (
                    <button
                      key={slide.title}
                      type="button"
                      aria-label={`Go to slide ${index + 1}`}
                      onClick={() => setActiveSlide(index)}
                      className={`h-2.5 rounded-full transition ${index === activeSlide ? 'w-7 bg-emerald-400' : 'w-2.5 bg-white/25'}`}
                    />
                  ))}
                </div>

                <p className="text-sm text-slate-400">Carousel preview</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}