type SoundCloudEmbedProps = {
  /** Gewone SoundCloud-link naar een track, afspeellijst of profiel */
  url: string
  title: string
  /** Hoogte in px: 166 voor één track, hoger voor een lijst met tracks */
  height?: number
}

export default function SoundCloudEmbed({ url, title, height = 166 }: SoundCloudEmbedProps) {
  const params = new URLSearchParams({
    url,
    color: '#dc2626',
    auto_play: 'false',
    hide_related: 'true',
    show_comments: 'false',
    show_user: 'true',
    show_reposts: 'false',
    visual: 'false',
  })

  return (
    <div className="overflow-hidden rounded-lg">
      <iframe
        className="w-full"
        style={{ height }}
        src={`https://w.soundcloud.com/player/?${params.toString()}`}
        title={title}
        allow="autoplay"
        loading="lazy"
      />
    </div>
  )
}
