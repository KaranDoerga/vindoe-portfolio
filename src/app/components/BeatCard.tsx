import SoundCloudEmbed from './SoundCloudEmbed'
import YouTubeEmbed from './YouTubeEmbed'

type BeatCardProps = {
  title: string
  soundcloudUrl?: string
  youtubeId?: string
  tags?: string[]
}

export default function BeatCard({
  title,
  soundcloudUrl,
  youtubeId,
  tags,
}: BeatCardProps) {
  return (
    <div className="group rounded-lg border border-gray-200 bg-gray-50 p-3 transition-all duration-200 hover:border-red-600 hover:shadow-lg dark:border-gray-800 dark:bg-gray-900">
      {soundcloudUrl ? (
        <SoundCloudEmbed url={soundcloudUrl} title={title} />
      ) : youtubeId ? (
        <YouTubeEmbed videoId={youtubeId} title={title} />
      ) : null}

      <div className="mt-4">
        <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100">{title}</h3>

        {/* Tags */}
        {tags && tags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-red-50 px-2 py-1 text-xs font-medium text-red-600 dark:bg-red-950 dark:text-red-400"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
