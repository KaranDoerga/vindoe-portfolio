'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import type { Project } from '@/data/projects'
import TechIcon from './TechIcon'

/** Haalt de naam van het platform uit de link, zodat de knop klopt bij GitHub én GitLab. */
function getRepoLabel(url: string): string {
  try {
    const host = new URL(url).hostname.toLowerCase()
    if (host.includes('gitlab')) return 'GitLab'
    if (host.includes('bitbucket')) return 'Bitbucket'
  } catch {
    // ongeldige URL: val terug op GitHub
  }
  return 'GitHub'
}

type ProjectModalProps = {
  project: Project
  onClose: () => void
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [index, setIndex] = useState(0)
  const closeRef = useRef<HTMLButtonElement>(null)
  const dialogRef = useRef<HTMLDivElement>(null)

  const { screenshots, video } = project
  const count = screenshots.length
  const current = screenshots[index]
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    setReducedMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  }, [])

  const go = useCallback(
    (step: number) => {
      if (count > 1) setIndex((i) => (i + step + count) % count)
    },
    [count]
  )

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowRight') go(1)
      else if (e.key === 'ArrowLeft') go(-1)
      else if (e.key === 'Tab' && dialogRef.current) {
        // Houd de focus binnen de modal
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])'
        )
        if (focusable.length === 0) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
      previouslyFocused?.focus()
    }
  }, [onClose, go])

  return (
    <div
      className="modal-backdrop fixed inset-0 z-50 flex items-end justify-center bg-black/70 backdrop-blur-sm sm:items-center sm:p-6"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        className="modal-panel relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-t-2xl border border-gray-700 bg-gray-900 shadow-2xl sm:rounded-2xl"
      >
        <button
          ref={closeRef}
          onClick={onClose}
          aria-label="Sluit project"
          className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white transition-colors hover:bg-red-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
        >
          <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        <div className="grid flex-1 overflow-y-auto md:grid-cols-[1.4fr_1fr] md:grid-rows-[auto_1fr]">
          {/* Screenshots */}
          <div className="bg-black/40 p-4 md:col-start-1 md:row-start-1 md:p-6 md:pb-0">
            <div className="relative aspect-video overflow-hidden rounded-xl border border-gray-700 bg-gray-800">
              {video ? (
                <video
                  src={video.src}
                  poster={video.poster}
                  autoPlay={!reducedMotion}
                  controls={reducedMotion}
                  muted
                  loop
                  playsInline
                  preload="auto"
                  aria-label={`Demo van ${project.title}`}
                  className="h-full w-full object-contain"
                />
              ) : current ? (
                <Image
                  key={current.src}
                  src={current.src}
                  alt={current.alt}
                  fill
                  sizes="(min-width: 768px) 60vw, 100vw"
                  className="object-contain"
                  priority
                />
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-2 text-gray-500">
                  <svg className="h-10 w-10" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="3" y="4" width="18" height="16" rx="2" />
                    <circle cx="9" cy="10" r="1.5" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 16l-5-5-8 8" />
                  </svg>
                  <span className="text-sm">Demo volgt binnenkort</span>
                </div>
              )}

              {!video && count > 1 && (
                <>
                  <button
                    onClick={() => go(-1)}
                    aria-label="Vorige screenshot"
                    className="absolute left-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white transition-colors hover:bg-red-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
                  >
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button
                    onClick={() => go(1)}
                    aria-label="Volgende screenshot"
                    className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white transition-colors hover:bg-red-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
                  >
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </>
              )}
            </div>

            {(video?.caption ?? current?.caption) && (
              <p className="mt-3 text-center text-sm text-gray-400">
                {video?.caption ?? current?.caption}
              </p>
            )}

            {!video && count > 1 && (
              <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
                {screenshots.map((shot, i) => (
                  <button
                    key={shot.src}
                    onClick={() => setIndex(i)}
                    aria-label={`Toon screenshot ${i + 1}`}
                    aria-current={i === index}
                    className={`relative h-16 w-28 shrink-0 overflow-hidden rounded-lg border-2 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-red-400 ${
                      i === index
                        ? 'border-red-500'
                        : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <Image src={shot.src} alt="" fill sizes="112px" className="object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Tech stack en links */}
          <div className="order-3 bg-black/40 p-4 pt-2 md:order-none md:col-start-1 md:row-start-2 md:p-6 md:pt-6">
            <div>
              <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-gray-400">
                Tech stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <TechIcon key={tech} name={tech} showLabel dark />
                ))}
              </div>
            </div>

            {(project.githubUrl || project.liveUrl) && (
              <div className="mt-6 flex flex-wrap gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-red-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
                  >
                    Live demo →
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg border border-gray-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-red-500 hover:text-red-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
                  >
                    Bekijk code op {getRepoLabel(project.githubUrl)} →
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="order-2 flex flex-col p-6 md:order-none md:col-start-2 md:row-span-2 md:row-start-1 md:p-8">
            {project.type && (
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-red-400">
                {project.type}
              </p>
            )}
            <h2 id="project-modal-title" className="pr-10 text-2xl font-bold text-white md:text-3xl">
              {project.title}
            </h2>

            <div className="mt-4 space-y-3 text-sm leading-relaxed text-gray-300">
              {project.description.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            {project.highlights.length > 0 && (
              <div className="mt-6">
                <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-gray-400">
                  Highlights
                </h3>
                <ul className="space-y-1.5 text-sm text-gray-300">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red-500" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
