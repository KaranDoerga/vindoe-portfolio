export type Screenshot = {
  /** Pad vanuit /public, bijv. "/projects/festival-travel-system/home.png" */
  src: string
  alt: string
  caption?: string
}

export type ProjectVideo = {
  /** Pad vanuit /public, bijv. "/projects/festival-travel-system/demo.mp4" */
  src: string
  /** Optionele afbeelding die getoond wordt tot de video laadt */
  poster?: string
  caption?: string
}

export type Project = {
  slug: string
  title: string
  /** Korte tekst voor op de kaart */
  summary: string
  /** Uitgebreide uitleg voor in de modal (alinea's) */
  description: string[]
  /** Wat het project kan / wat ik erin heb gedaan */
  highlights: string[]
  techStack: string[]
  /** Bijv. "Schoolproject" */
  type?: string
  githubUrl?: string
  liveUrl?: string
  /**
   * Stille demo-video (mp4) in /public/projects/<slug>/.
   * Heeft een project een video, dan wordt die getoond in plaats van de screenshots.
   */
  video?: ProjectVideo
  /**
   * Screenshots staan in /public/projects/<slug>/.
   * Zolang er geen video en geen screenshots zijn, toont de site een nette placeholder.
   */
  screenshots: Screenshot[]
}

export const projects: Project[] = [
  {
    slug: 'festival-travel-system',
    title: 'Festival Travel System',
    type: 'Schoolproject',
    summary:
      'Een webapplicatie waarmee gebruikers reizen naar festivals kunnen bekijken, boeken en beheren.',
    description: [
      'Een festival reissysteem gemaakt met Laravel voor een schoolproject. Het project omvatte het bouwen van een webapplicatie waarmee gebruikers reizen kunnen plannen en boeken voor verschillende festivals.',
      'Het doel was om mijn vaardigheden in webontwikkeling te demonstreren en een functionele applicatie te creëren die gebruikers helpt bij het plannen van hun festivalervaring.',
    ],
    highlights: [
      'Overzicht van beschikbare festivalreizen',
      'Reizen boeken',
      'Boekingen beheren',
      'Gebouwd met Laravel en Blade-templates met een MySQL-database',
    ],
    techStack: ['Laravel', 'PHP', 'MySQL', 'Blade'],
    githubUrl: 'https://github.com/KaranDoerga/ftsproject',
    video: { src: '/projects/festival-travel-system/demo.mp4', caption: 'Korte demo van de applicatie' },
    screenshots: [],
  },
  {
    slug: 'lake-side-mania',
    title: 'Lake Side Mania Shuttlebus',
    type: 'Schoolproject · Teamproject',
    summary:
      'Een zelfrijdende shuttlebus-robot voor een pretpark: volgt een lijn, rijdt routes die een operator via MQTT instuurt en stopt bij obstakels.',
    description: [
      'Lake Side Mania is een teamproject met zes studenten, waarin we een robot (shuttlebus "Shania") bouwden die bezoekers van attractie naar attractie vervoert. De robot draait MicroPython op een ESP32-S3 en volgt een zwarte lijn met vijf lichtsensoren.',
      'Mijn rol was vooral de robotcode: de navigatie over kruispunten, de objectdetectie en de communicatie met de operator via MQTT. Daarnaast bouwde ik de operator-interface (PyQt6) met de koppeling naar de MySQL-database met attracties en routes.',
    ],
    highlights: [
      'Lijnvolging met 5 sensoren en kruispuntdetectie met debounce',
      'Routes via MQTT (vooruit, links, rechts): bochten in twee fasen, met timeout als veiligheid',
      'Objectdetectie met een ultrasone sensor: de robot stopt en rijdt pas door na 5 seconden vrij pad, met aftelling op een zevensegmentdisplay',
      'Status en ritpercentage terug naar de operator, met automatisch herverbinden bij WiFi- of MQTT-verlies',
      'Operator-interface in PyQt6 om bestemmingen te kiezen en de rit te volgen',
    ],
    techStack: ['MicroPython', 'ESP32', 'MQTT', 'Python', 'PyQt6', 'MySQL'],
    githubUrl: 'https://github.com/KaranDoerga/lake-side-mania',
    video: { src: '/projects/lake-side-mania/demo.mp4', caption: 'De shuttlebus rijdt over het parcours' },
    screenshots: [],
  },
]

/** Het uitgelichte project bovenaan de Developer-pagina. */
export const featuredProject: Project = {
  slug: 'vindoe-beatstore',
  title: 'Vindoe Beatstore',
  type: 'Eigen project · In ontwikkeling',
  summary:
    'Een complete webshop waar ik mijn eigen beats verkoop: luisteren, een licentie kiezen, betalen en direct downloaden.',
  description: [
    'Vindoe Beatstore is mijn eigen webshop voor beats, van begin tot eind zelf gebouwd. Bezoekers kunnen beats beluisteren, filteren op genre en kiezen uit vier licenties (Basic, Premium, Unlimited en Exclusive), elk met eigen rechten en prijs.',
    'Betalen gaat via Stripe Checkout. Na een geslaagde betaling maakt een webhook de bestelling aan en krijgt de koper een tijdelijke downloadlink. De audiobestanden staan privé in S3 en worden alleen via een beveiligde, verlopende link uitgedeeld. Via een eigen beheeromgeving upload en beheer ik de beats zelf.',
  ],
  highlights: [
    'Afspeler met previews, genrefilters en een detailpagina per beat',
    'Vier licentietypes met eigen prijs en rechten',
    'Betalen via Stripe Checkout, bestelling wordt bevestigd via een webhook',
    'Download na aankoop via een token dat 48 uur geldig is',
    'Privé audiobestanden in S3, alleen bereikbaar via presigned URLs',
    'Beheeromgeving met login om beats te uploaden en aan te passen',
  ],
  techStack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Prisma', 'PostgreSQL'],
  githubUrl: 'https://github.com/KaranDoerga/vindoe-beatstore',
  video: { src: '/projects/vindoe-beatstore/demo.mp4', caption: 'Beats beluisteren, filteren en licenties bekijken' },
  screenshots: [],
}
