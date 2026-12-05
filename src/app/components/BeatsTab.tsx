import Link from 'next/link'
import BeatCard from './BeatCard'
import Reveal from './Reveal'
import SoundCloudEmbed from './SoundCloudEmbed'
import { InstagramIcon, TikTokIcon } from './SocialIcons'
import { loadBeatsData } from '@/lib/beats'
import { socialLinks } from '@/lib/socials'

// Korte clips met demo's van beats
const demoChannels = [
  {
    name: 'TikTok',
    handle: '@vindoe__',
    url: socialLinks.tiktok,
    Icon: TikTokIcon,
    cta: 'Bekijk op TikTok →',
  },
  {
    name: 'Instagram',
    handle: '@vindoe__',
    url: socialLinks.instagram,
    Icon: InstagramIcon,
    cta: 'Bekijk op Instagram →',
  },
]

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
          <h2 className="mb-4 text-3xl font-bold text-gray-900 dark:text-gray-100">Beats van Vindoe</h2>
          <p className="max-w-2xl leading-relaxed text-gray-700 dark:text-gray-300">
            Naast software bouw ik ook beats. Onder de naam Vindoe maak ik vooral Dancehall en
            Shatta, maar ook onder andere Afro, Kizomba, HipHop, R&B, Trap en meer. Hieronder luister je
            beats die ik online heb staan, meer vind je op SoundCloud.
          </p>
        </section>
      </Reveal>

      {/* Luisteren: toont automatisch de nieuwste tracks van het SoundCloud-profiel */}
      <section>
        <h2 className="mb-6 text-2xl font-bold text-gray-900 dark:text-gray-100">Nu luisteren</h2>
        <Reveal>
          <div className="rounded-lg border border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-900 p-3">
            <SoundCloudEmbed
              url={socialLinks.soundcloud}
              title="Nieuwste beats van Vindoe op SoundCloud"
              height={300}
            />
          </div>
        </Reveal>
      </section>

      {/* Handmatig uitgelicht: alleen zichtbaar als er beats in beats.json staan */}
      {beats.length > 0 && (
        <section>
          <h2 className="mb-6 text-2xl font-bold text-gray-900 dark:text-gray-100">Uitgelicht</h2>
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

      {/* Demo's op social media */}
      <section>
        <h2 className="mb-2 text-2xl font-bold text-gray-900 dark:text-gray-100">Demo&apos;s op social media</h2>
        <p className="mb-6 max-w-2xl text-sm leading-relaxed text-gray-600 dark:text-gray-400">
          Demo&apos;s van mijn beats staan ook op TikTok en Instagram, als korte clips.
        </p>
        <div className="grid gap-4 md:grid-cols-2">
          {demoChannels.map(({ name, handle, url, Icon, cta }, i) => (
            <Reveal key={name} delay={i * 100}>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full items-center gap-4 rounded-lg border border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-900 p-5 transition-all duration-200 hover:-translate-y-1 hover:border-red-600 hover:shadow-lg"
              >
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gray-900 text-white transition-colors group-hover:bg-red-600 dark:bg-gray-800">
                  <Icon className="h-7 w-7" />
                </span>
                <span className="min-w-0">
                  <span className="block font-bold text-gray-900 dark:text-gray-100 transition-colors group-hover:text-red-600">
                    {name} <span className="font-normal text-gray-500">{handle}</span>
                  </span>
                  <span className="mt-1 block text-sm font-semibold text-red-600">{cta}</span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Vervolgstappen */}
      <section>
        <h2 className="mb-6 text-2xl font-bold text-gray-900 dark:text-gray-100">Meer van Vindoe</h2>
        <div className="grid gap-4 md:grid-cols-3">
          <Reveal>
            <a
              href={socialLinks.soundcloud}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col rounded-lg border border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-900 p-5 transition-all duration-200 hover:-translate-y-1 hover:border-red-600 hover:shadow-lg"
            >
              <h3 className="font-bold text-gray-900 dark:text-gray-100 transition-colors group-hover:text-red-600">
                Alle tracks op SoundCloud
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                Luister alle tracks die ik online heb staan op SoundCloud.
              </p>
              <span className="mt-4 text-sm font-semibold text-red-600">Naar SoundCloud →</span>
            </a>
          </Reveal>

          <Reveal delay={100}>
            <div className="flex h-full flex-col rounded-lg border border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-900 p-5">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-bold text-gray-900 dark:text-gray-100">Vindoe Beatstore</h3>
                <span className="shrink-0 rounded-full bg-gray-900 px-2.5 py-1 text-xs font-medium text-white dark:bg-gray-700">
                  In ontwikkeling
                </span>
              </div>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                Mijn eigen webshop om beats te beluisteren, een licentie te kiezen en direct te
                downloaden. Binnenkort online.
              </p>
            </div>
          </Reveal>

          <Reveal delay={200}>
            <Link
              href="/contact"
              className="group flex h-full flex-col rounded-lg border border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-900 p-5 transition-all duration-200 hover:-translate-y-1 hover:border-red-600 hover:shadow-lg"
            >
              <h3 className="font-bold text-gray-900 dark:text-gray-100 transition-colors group-hover:text-red-600">
                Samenwerken
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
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
