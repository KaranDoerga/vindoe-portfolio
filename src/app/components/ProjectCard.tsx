'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import type { Project } from '@/data/projects'
import TechIcon from './TechIcon'

type ProjectCardProps = {
  project: Project
  onOpen: (project: Project) => void
}

const MAX_TAGS = 4

export default function ProjectCard({ project, onOpen }: ProjectCardProps) {
  const cover = project.screenshots[0]
  const videoRef = useRef<HTMLVideoElement>(null)

  // De video speelt automatisch af, behalve als de bezoeker minder beweging wil
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      videoRef.current?.pause()
    }
  }, [])
  const visibleTags = project.techStack.slice(0, MAX_TAGS)
  const extraTags = project.techStack.length - visibleTags.length

  return (
    <button
      type="button"
      onClick={() => onOpen(project)}
      aria-haspopup="dialog"
      className="group flex w-full cursor-pointer flex-col overflow-hidden rounded-xl border border-gray-200 bg-white text-left shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-red-600 hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 dark:border-gray-800 dark:bg-gray-900 dark:focus-visible:ring-offset-gray-950"
    >
      {/* Cover */}
      <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-gray-800 to-gray-900">
        {project.video ? (
          <video
            ref={videoRef}
            src={`${project.video.src}#t=0.001`}
            poster={project.video.poster}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : cover ? (
          <Image
            src={cover.src}
            alt={cover.alt}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <span className="select-none text-5xl font-black tracking-tight text-white/10">
              {project.title.charAt(0)}
            </span>
          </div>
        )}
        {project.type && (
          <span className="absolute left-3 top-3 rounded-full bg-black/70 px-3 py-1 text-xs font-medium text-white backdrop-blur">
            {project.type}
          </span>
        )}
        <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
          <span className="rounded-full bg-red-600 px-4 py-2 text-sm font-semibold text-white">
            Bekijk project
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold text-gray-900 transition-colors group-hover:text-red-600 dark:text-gray-100">
          {project.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600 dark:text-gray-400">{project.summary}</p>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          {visibleTags.map((tech) => (
            <TechIcon key={tech} name={tech} />
          ))}
          {extraTags > 0 && (
            <span className="rounded-lg bg-gray-100 px-2.5 py-1.5 text-xs font-medium text-gray-500 dark:bg-gray-800 dark:text-gray-400">
              +{extraTags}
            </span>
          )}
        </div>
      </div>
    </button>
  )
}
