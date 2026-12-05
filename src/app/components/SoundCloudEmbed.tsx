type SoundCloudEmbedProps = {
  /** Gewone SoundCloud-link naar een track of afspeellijst */
  url: string
  title: string
}

export default function SoundCloudEmbed({ url, title }: SoundCloudEmbedProps) {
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
        className="h-[166px] w-full"
        src={`https://w.soundcloud.com/player/?${params.toString()}`}
        title={title}
        allow="autoplay"
        loading="lazy"
      />
    </div>
  )
}
