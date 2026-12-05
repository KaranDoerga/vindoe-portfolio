import beatsData from '@/data/beats.json'
import { extractYouTubeId } from './youtube'

type BeatFromJson = {
  title: string
  /** Link naar een SoundCloud-track of -afspeellijst */
  soundcloudUrl?: string
  youtubeUrl?: string
}

type ProcessedBeat = {
  title: string
  soundcloudUrl?: string
  youtubeId?: string
}

type BeatsJsonData = {
  beats: BeatFromJson[]
}

type ProcessedBeatsData = {
  beats: ProcessedBeat[]
}

/**
 * Loads and processes beat data from JSON file
 * - Keeps SoundCloud URLs as they are
 * - Extracts YouTube IDs from URLs
 * - Returns beats ready for component consumption
 */
export function loadBeatsData(): ProcessedBeatsData {
  const data = beatsData as BeatsJsonData

  const beats = data.beats.map((beat) => ({
    title: beat.title,
    soundcloudUrl: beat.soundcloudUrl,
    youtubeId: beat.youtubeUrl ? extractYouTubeId(beat.youtubeUrl) : undefined,
  }))

  return {
    beats,
  }
}
