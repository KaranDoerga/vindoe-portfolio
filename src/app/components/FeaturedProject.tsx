'use client'

import { useCallback, useState } from 'react'
import Image from 'next/image'
import { featuredProject as project } from '@/data/projects'
import ProjectModal from './ProjectModal'
import TechIcon from './TechIcon'

/** Uitgelicht project bovenaan de Developer-pagina, opent dezelfde modal als de kaarten. */
export default function FeaturedProject() {
  const [open, setOpen] = useState(false)
  const close = useCallback(() => setOpen(false), [])
  const cover = project.screenshots[0]

  return (
    <section>
      <div className="rounded-xl border border-red-200 dark:border-red-900/50 bg-gradient-to-br from-gray-800 to-gray-700 p-8">
        <div className="grid items-center gap-8 md:grid-cols-2">
          {/* Links: tekst */}
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-red-400">
              Featured Project · In Ontwikkeling
            </p>
            <h2 className="mb-4 text-3xl font-bold text-white">{project.title}</h2>
            <p className="mb-5 leading-relaxed text-gray-300">{project.summary}</p>

            <div className="mb-6 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <TechIcon key={tech} name={tech} showLabel dark />
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setOpen(true)}
                aria-haspopup="dialog"
                className="cursor-pointer rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-red-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-400 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-800"
              >
                Meer info
              </button>
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-white/30 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
                >
                  Bekijk code op GitHub →
                </a>
              )}
            </div>
          </div>

          {/* Rechts: demo-video, afbeelding, of de highlights zolang er nog geen media is */}
          {project.video ? (
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label={`Open ${project.title}`}
              className="relative aspect-video cursor-pointer overflow-hidden rounded-lg border border-gray-600 bg-black focus:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
            >
              <video
                src={project.video.src}
                poster={project.video.poster}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-hidden="true"
                className="h-full w-full object-cover"
              />
            </button>
          ) : cover ? (
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label={`Open ${project.title}`}
              className="relative aspect-video cursor-pointer overflow-hidden rounded-lg border border-gray-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
            >
              <Image
                src={cover.src}
                alt={cover.alt}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </button>
          ) : (
            <ul className="space-y-3 rounded-lg border border-gray-600 bg-gray-800/60 p-6">
              {project.highlights.slice(0, 4).map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-gray-200">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-red-500" />
                  {item}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {open && <ProjectModal project={project} onClose={close} />}
    </section>
  )
}
