import SkillCard from './SkillCard'
import ProjectsSection from './ProjectsSection'
import Reveal from './Reveal'
import { featuredProject } from '@/data/projects'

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
  { name: 'Blade', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg' },
  { name: 'Git', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
]

export default function DeveloperTab() {
  return (
    <div className="space-y-12">
      {/* Featured Hero Project Section */}
      <Reveal>
      <section>
        <div className="rounded-xl border-2 border-red-600 bg-gradient-to-br from-gray-800 to-gray-700 p-8">
          <div className="grid items-center gap-8 md:grid-cols-2">
            {/* Left side: Content */}
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-red-400">
                Featured Project
              </p>
              <h2 className="mb-4 text-3xl font-bold text-white">{featuredProject.title}</h2>
              <p className="mb-5 leading-relaxed text-gray-300">{featuredProject.description}</p>

              {/* Tech Stack Tags */}
              <div className="mb-5 flex flex-wrap gap-2">
                {featuredProject.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded bg-red-600 px-3 py-1 text-xs text-white"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Right side: Coming soon panel */}
            <div className="flex h-48 items-center justify-center rounded-lg border border-dashed border-gray-500 bg-gray-800/60 md:h-56">
              <span className="text-sm font-medium uppercase tracking-widest text-gray-400">
                Coming soon
              </span>
            </div>
          </div>
        </div>
      </section>
      </Reveal>

      {/* Projects Section */}
      <ProjectsSection />

      {/* Skills & Technologies Section */}
      <section>
        <h2 className="mb-6 text-2xl font-bold text-gray-900">Skills & Technologies</h2>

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
