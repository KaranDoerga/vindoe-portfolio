'use client'

import { useCallback, useState } from 'react'
import ProjectCard from './ProjectCard'
import ProjectModal from './ProjectModal'
import { projects, type Project } from '@/data/projects'

export default function ProjectsSection() {
  const [selected, setSelected] = useState<Project | null>(null)
  const close = useCallback(() => setSelected(null), [])

  return (
    <section>
      <div className="mb-6 flex items-end justify-between gap-4">
        <h2 className="text-2xl font-bold text-gray-900">Projecten</h2>
        <p className="hidden text-sm text-gray-500 sm:block">Klik op een project voor meer info</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} onOpen={setSelected} />
        ))}
      </div>

      {selected && <ProjectModal project={selected} onClose={close} />}
    </section>
  )
}
