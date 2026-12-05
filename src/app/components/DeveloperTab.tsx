import SkillCard from './SkillCard'
import ProjectsSection from './ProjectsSection'
import Reveal from './Reveal'
import FeaturedProject from './FeaturedProject'

// Skills organized by category
const languageSkills = [
  { name: 'TypeScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
  { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
  { name: 'PHP', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg' },
  { name: 'HTML', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
  { name: 'CSS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
  { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
  { name: 'MicroPython', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
]

const frameworksAndTools = [
  { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
  { name: 'Next.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg' },
  { name: 'Laravel', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg' },
  { name: 'Node.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
  { name: 'Tailwind CSS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg' },
  { name: 'MySQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
  { name: 'PostgreSQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' },
  { name: 'Prisma', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prisma/prisma-original.svg' },
  { name: 'Blade', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg' },
  { name: 'Git', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
]

export default function DeveloperTab() {
  return (
    <div className="space-y-12">
      {/* Featured Hero Project Section */}
      <Reveal>
        <FeaturedProject />
      </Reveal>

      {/* Projects Section */}
      <ProjectsSection />

      {/* Skills & Technologies Section */}
      <section>
        <h2 className="mb-6 text-2xl font-bold text-gray-900 dark:text-gray-100">Skills & Technologies</h2>

        {/* Languages */}
        <div className="mb-8">
          <h3 className="mb-4 text-sm font-bold uppercase tracking-wide text-red-600">
            Languages
          </h3>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {languageSkills.map((skill, i) => (
              <Reveal key={skill.name} delay={i * 60}>
                <SkillCard name={skill.name} icon={skill.icon} />
              </Reveal>
            ))}
          </div>
        </div>

        {/* Frameworks & Tools */}
        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-wide text-red-600">
            Frameworks & Tools
          </h3>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {frameworksAndTools.map((skill, i) => (
              <Reveal key={skill.name} delay={(i % 6) * 60}>
                <SkillCard name={skill.name} icon={skill.icon} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
