import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import Reveal from './Reveal';

export default function AboutTab() {
  return (
    <div className="mx-auto max-w-4xl">
      <div className="space-y-8">
        {/* Hero Section */}
        <section
          className="relative overflow-hidden rounded-2xl border border-gray-700 p-8 md:p-12"
          style={{
            background: 'linear-gradient(135deg, #1f2937 0%, #111827 100%)',
          }}
        >
          {/* Decorative gradient overlay */}
          <div
            className="glow-drift pointer-events-none absolute right-0 top-0 h-64 w-64 opacity-15"
            style={{
              background: 'radial-gradient(circle, #ef4444 0%, transparent 70%)',
            }}
          />

          <div className="relative grid items-center gap-8 md:grid-cols-[auto_1fr] md:gap-10">
            {/* Photo */}
            <div style={{ '--hero-delay': '0ms' } as CSSProperties} className="hero-in mx-auto h-60 w-60 overflow-hidden rounded-2xl border-2 border-red-200 dark:border-red-900/50 md:mx-0">
              <Image
                src="/me.jpg"
                alt="Karan"
                width={240}
                height={240}
                className="h-full w-full object-cover"
              />
            </div>

            {/* Content */}
            <div className="flex flex-col">
              <p style={{ '--hero-delay': '150ms' } as CSSProperties} className="hero-in mb-2 text-sm uppercase tracking-wide text-gray-400">Karan</p>
              <h1 style={{ '--hero-delay': '250ms' } as CSSProperties} className="hero-in mb-2.5 text-3xl font-bold leading-tight text-white md:text-4xl">
                Building & Creating in Code and Sound
              </h1>
              <p style={{ '--hero-delay': '350ms' } as CSSProperties} className="hero-in mb-4 text-lg font-medium text-red-500">
                Software Developer • Beat Producer
              </p>
              <p style={{ '--hero-delay': '450ms' } as CSSProperties} className="hero-in text-sm leading-relaxed text-gray-300 md:text-base">
                Student Software Developer aan de Hogeschool Windesheim en Beat Producer onder de naam Vindoe.
                Gepassioneerd over het bouwen van innovatieve softwareoplossingen en het creëren van unieke beats.
              </p>
            </div>
          </div>
        </section>

        {/* Developer Journey */}
        <Reveal delay={0}>
        <section className="rounded-lg border border-gray-200 bg-gray-50 p-6 transition-all hover:border-red-600 hover:shadow-md dark:border-red-900/50 dark:bg-gray-900">
            <h3 className="mb-3 text-xl font-bold text-gray-900 dark:text-gray-100">Developer Carière</h3>
            <p className="leading-relaxed text-gray-700 dark:text-gray-300">
              Als student software developer ben ik voortdurend aan het leren en bouw ik projecten die me uitdagen om te groeien. 
              Ik heb met verschillende technologieën gewerkt, van frontend frameworks tot backend tools.
              Elk project is een kans om mijn vaardigheden te verbeteren en nieuwe concepten binnen softwareontwikkeling te verkennen.
            </p>
          </section>
        </Reveal>

        {/* Music Journey */}
        <Reveal delay={0}>
        <section className="rounded-lg border border-gray-200 bg-gray-50 p-6 transition-all hover:border-red-600 hover:shadow-md dark:border-red-900/50 dark:bg-gray-900">
            <h3 className="mb-3 text-xl font-bold text-gray-900 dark:text-gray-100">Muziekproductie</h3>
            <p className="leading-relaxed text-gray-700 dark:text-gray-300">
              Beatmaking is mijn creatieve uitlaatklep. 
              Ik produceer beats in verschillende genres, met de focus op het creëren van unieke stijlen en harde, pakkende ritmes. 
              Ik sta altijd open voor samenwerkingen en het delen van mijn muziek.
            </p>
          </section>
        </Reveal>

        {/* Current Status & Goals */}
        <Reveal delay={0}>
        <section className="rounded-lg border border-gray-200 bg-gray-50 p-6 transition-all hover:border-red-600 hover:shadow-md dark:border-red-900/50 dark:bg-gray-900">
            <h3 className="mb-3 text-xl font-bold text-gray-900 dark:text-gray-100">Huidige Focus</h3>
            <p className="leading-relaxed text-gray-700 dark:text-gray-300">
              Op dit moment richt ik me op het uitbreiden van mijn technische vaardigheden, terwijl ik mijn unieke sound als producer blijf ontwikkelen. 
              Ik ben actief op zoek naar kansen om samen te werken, te leren van ervaren developers en in contact te komen met andere creators binnen zowel de tech- als de muziekindustrie.
            </p>
          </section>
        </Reveal>

        {/* Call to Action */}
        <Reveal delay={0}>
        <section
            className="relative overflow-hidden rounded-2xl border border-white/10 p-8 text-center shadow-xl md:p-10"
            style={{
              background:
                'radial-gradient(ellipse at 0% 0%, rgba(248,113,113,0.45) 0%, transparent 55%), radial-gradient(ellipse at 100% 100%, rgba(69,10,10,0.85) 0%, transparent 60%), linear-gradient(135deg, #b91c1c 0%, #7f1d1d 100%)',
              boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.15), 0 20px 40px -20px rgba(127,29,29,0.6)',
            }}
          >
            {/* Subtiel stippenpatroon */}
            <div
              className="pointer-events-none absolute inset-0 opacity-40"
              style={{
                backgroundImage: 'radial-gradient(rgba(255,255,255,0.18) 1px, transparent 1px)',
                backgroundSize: '22px 22px',
                maskImage: 'linear-gradient(to bottom, black, transparent 80%)',
                WebkitMaskImage: 'linear-gradient(to bottom, black, transparent 80%)',
              }}
            />
            <h3 className="relative mb-3 text-2xl font-bold text-white">Connect</h3>
            <p className="relative mx-auto max-w-2xl leading-relaxed text-red-50">
              Ik ben altijd geïnteresseerd in contact met andere developers, muzikanten en creators. 
              Of je nu wilt samenwerken aan een project, over tech wilt praten of gewoon wilt viben op wat beats, neem gerust contact op via het contactformulier of één van de social links hieronder.
            </p>
            <Link
              href="/contact"
              className="group relative mt-6 inline-flex items-center gap-2.5 rounded-xl border border-white/30 bg-white/10 px-7 py-3.5 font-semibold text-white shadow-lg shadow-black/20 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-red-800 hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-red-900"
            >
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 7l9 6 9-6" />
              </svg>
              Stuur een bericht
              <svg
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
          </section>
        </Reveal>
      </div>
    </div>
  )
}
