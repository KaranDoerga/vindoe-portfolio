import Link from 'next/link'
import BeatCard from './BeatCard'
import Reveal from './Reveal'
import { loadBeatsData } from '@/lib/beats'

const SOUNDCLOUD_URL = 'https://soundcloud.com/vindoebeats'
const GENRES = ['Afro', 'Dancehall', 'Trap', 'Shatta', 'Basshall']

export default function BeatsTab() {
  // Load beat data from JSON file
  const { beats } = loadBeatsData()

  return (
    <div className="space-y-12">
      {/* Intro */}
      <Reveal>
        <section>
          <p className="mb-2 text-xs font-bold uppercase tracking-wider text-red-600">
            Beat Producer
          </p>
          <h2 className="mb-4 text-3xl font-bold text-gray-900">Beats van Vindoe</h2>
          <p className="max-w-2xl leading-relaxed text-gray-700">
            Naast software bouw ik ook beats. Onder de naam Vindoe maak ik Afro-, Dancehall- en
            Urban-beats. Hieronder luister je mijn nieuwste werk, meer vind je op SoundCloud.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {GENRES.map((genre) => (
              <span
                key={genre}
                className="rounded-full bg-red-50 px-3 py-1 text-xs font-medium text-red-600"
              >
                {genre}
              </span>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Luisteren */}
      {beats.length > 0 && (
        <section>
          <h2 className="mb-6 text-2xl font-bold text-gray-900">Nu luisteren</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {beats.map((beat, i) => (
              <Reveal
                key={beat.title}
                delay={i * 100}
                className="md:last:odd:col-span-2"
              >
                <BeatCard {...beat} />
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* Vervolgstappen */}
      <section>
        <h2 className="mb-6 text-2xl font-bold text-gray-900">Meer van Vindoe</h2>
        <div className="grid gap-4 md:grid-cols-3">
          <Reveal>
            <a
              href={SOUNDCLOUD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col rounded-lg border border-gray-200 bg-gray-50 p-5 transition-all duration-200 hover:-translate-y-1 hover:border-red-600 hover:shadow-lg"
            >
              <h3 className="font-bold text-gray-900 transition-colors group-hover:text-red-600">
                Alle tracks op SoundCloud
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600">
                Luister, like en volg om nieuwe beats als eerste te horen.
              </p>
              <span className="mt-4 text-sm font-semibold text-red-600">Naar SoundCloud →</span>
            </a>
          </Reveal>

          <Reveal delay={100}>
            <div className="flex h-full flex-col rounded-lg border border-gray-200 bg-gray-50 p-5">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-bold text-gray-900">Vindoe Beatstore</h3>
                <span className="shrink-0 rounded-full bg-gray-900 px-2.5 py-1 text-xs font-medium text-white">
                  In ontwikkeling
                </span>
              </div>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600">
                Mijn eigen webshop om beats te beluisteren, een licentie te kiezen en direct te
                downloaden. Binnenkort online.
              </p>
            </div>
          </Reveal>

          <Reveal delay={200}>
            <Link
              href="/contact"
              className="group flex h-full flex-col rounded-lg border border-gray-200 bg-gray-50 p-5 transition-all duration-200 hover:-translate-y-1 hover:border-red-600 hover:shadow-lg"
            >
              <h3 className="font-bold text-gray-900 transition-colors group-hover:text-red-600">
                Samenwerken
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600">
                Op zoek naar een beat of wil je samen een track maken? Stuur me een bericht.
              </p>
              <span className="mt-4 text-sm font-semibold text-red-600">Neem contact op →</span>
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
