export const ARCHIVE_IDENTITY = {
  eyebrow: 'INTERLUDE · PROTOTYPE ARCHIVE',
  title: 'WORLDS I HAVE BEEN LEARNING TO BUILD',
  intro:
    'Alongside formal research, I use AI-assisted visual and playable prototyping to explore characters, worlds and interaction possibilities before they become complete systems.',
  note:
    'These are selected creative studies rather than research findings or finished commercial projects.',
  descriptor: 'AI-ASSISTED CHARACTER AND WORLD DESIGN EXPLORATION',
  closing: 'Every system begins as an imagined world.',
  closingBridge:
    'The next chapter returns to the person who kept building them.',
} as const

export type ArchiveArtwork = {
  id: string
  index: number
  src: string
  label: string
  alt: string
}

export const ARCHIVE_ARTWORKS: ReadonlyArray<ArchiveArtwork> = [
  {
    id: 'work-01',
    index: 1,
    src: '/images/research/works/1.png',
    label: 'CHARACTER STUDY 01',
    alt: 'Character study 01 — AI-assisted character and world design exploration',
  },
  {
    id: 'work-02',
    index: 2,
    src: '/images/research/works/2.png',
    label: 'CHARACTER STUDY 02',
    alt: 'Character study 02 — AI-assisted character and world design exploration',
  },
  {
    id: 'work-03',
    index: 3,
    src: '/images/research/works/3.png',
    label: 'CHARACTER STUDY 03',
    alt: 'Character study 03 — AI-assisted character and world design exploration',
  },
  {
    id: 'work-04',
    index: 4,
    src: '/images/research/works/4.png',
    label: 'CHARACTER STUDY 04',
    alt: 'Character study 04 — AI-assisted character and world design exploration',
  },
  {
    id: 'work-05',
    index: 5,
    src: '/images/research/works/5.png',
    label: 'CHARACTER STUDY 05',
    alt: 'Character study 05 — AI-assisted character and world design exploration',
  },
  {
    id: 'work-06',
    index: 6,
    src: '/images/research/works/6.png',
    label: 'CHARACTER STUDY 06',
    alt: 'Character study 06 — AI-assisted character and world design exploration',
  },
  {
    id: 'work-07',
    index: 7,
    src: '/images/research/works/7.png',
    label: 'CHARACTER STUDY 07',
    alt: 'Character study 07 — AI-assisted character and world design exploration',
  },
  {
    id: 'work-08',
    index: 8,
    src: '/images/research/works/9.png',
    label: 'CHARACTER STUDY 08',
    alt: 'Character study 08 — AI-assisted character and world design exploration',
  },
  {
    id: 'work-09',
    index: 9,
    src: '/images/research/works/10.png',
    label: 'CHARACTER STUDY 09',
    alt: 'Character study 09 — AI-assisted character and world design exploration',
  },
]
