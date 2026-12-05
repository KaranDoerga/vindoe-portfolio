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
]

export const featuredProject = {
  title: 'Upcoming...',
  description:
    'Een spannend nieuw project is in de maak! Binnenkort zal ik een gloednieuw project onthullen dat momenteel in ontwikkeling is. Blijf op de hoogte voor meer details en een diepgaande blik op wat er komen gaat.',
  techStack: ['Technologieën worden binnenkort onthuld!'],
}
