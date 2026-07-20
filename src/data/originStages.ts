export type OriginStageId = 'observe' | 'question' | 'explain' | 'build'

export type OriginStage = {
  id: OriginStageId
  index: string
  /** Primary biographical title shown in narrative + selector */
  title: string
  /** Short selector subtitle */
  navDescriptor: string
  /** Full descriptor under the title */
  descriptor: string
  /** Optional academic/professional line */
  detail?: string
  /** Narrative tagline */
  tagline: string
  /** Secondary conceptual verb (constellation / aside) */
  concept: string
  copy: string[]
  transition: string[]
  transitionQuestion: string
  emphasised?: string[]
  academicLines?: string[]
  ariaLabel: string
  range: [number, number]
}

export const ORIGIN_STAGES: OriginStage[] = [
  {
    id: 'observe',
    index: '01',
    title: 'Advertising',
    navDescriptor: "Bachelor’s degree",
    descriptor: "Bachelor’s Degree & Copywriting",
    tagline: 'Learning to read people.',
    concept: 'Observe',
    copy: [
      'Drawn to games, animation, and creative storytelling,',
      'I began with a bachelor’s degree in advertising and later',
      'worked briefly as a copywriter in Beijing and Shanghai.',
      'Advertising taught me that a message only becomes meaningful',
      'when it understands the person, emotion, and choice behind it.',
    ],
    transition: [
      'But intuition alone could not explain',
      'why people responded as they did.',
    ],
    transitionQuestion: 'How could human insight become evidence?',
    ariaLabel: 'Advertising — Bachelor’s degree and copywriting',
    range: [0.05, 0.28],
  },
  {
    id: 'question',
    index: '02',
    title: 'Communication Research',
    navDescriptor: 'First master’s degree',
    descriptor: "First Master’s Degree",
    detail: 'Journalism and Communication',
    tagline: 'Turning intuition into questions.',
    concept: 'Question',
    copy: [
      'Graduate study in journalism and communication introduced me',
      'to systematic research, audience studies, media operations,',
      'and user investigation.',
      'It taught me to turn observations into questions,',
      'and questions into evidence.',
    ],
    transition: [
      'Yet I was still studying experiences',
      'more often than building them.',
    ],
    transitionQuestion: 'Could ideas become something people could enter?',
    ariaLabel: 'Communication Research — First master’s degree',
    range: [0.28, 0.48],
  },
  {
    id: 'explain',
    index: '03',
    title: 'Higher Education',
    navDescriptor: 'Teaching experience',
    descriptor: 'University Teaching Experience',
    detail: 'Advertising Education',
    tagline: 'Learning to make ideas meaningful.',
    concept: 'Explain',
    copy: [
      'Teaching advertising in higher education deepened my',
      'understanding of theory and showed me how differently',
      'people can interpret the same idea.',
      'It taught me that understanding is not only about knowing',
      'something, but making it meaningful to others.',
    ],
    transition: [
      'Over time, I wanted to do more than explain',
      'the systems around us.',
    ],
    transitionQuestion: 'What if I learned to build the medium itself?',
    ariaLabel: 'Higher Education — University teaching experience',
    range: [0.48, 0.68],
  },
  {
    id: 'build',
    index: '04',
    title: 'Computing',
    navDescriptor: 'Second master’s at UTM',
    descriptor: "Second Master’s Degree at UTM",
    tagline: 'Turning questions into playable systems.',
    concept: 'Build',
    copy: [
      'I left a familiar path and began again in Innovative Computing',
      'at Universiti Teknologi Malaysia.',
      'Through HCI, machine learning, immersive technology,',
      'and prototyping, I began turning ideas into systems',
      'that people could enter, experience, and test.',
    ],
    transition: [],
    transitionQuestion: '',
    emphasised: [
      'Computing did not replace my earlier path.',
      'It gave that path a new form.',
    ],
    academicLines: [
      'MSc Innovative Computing',
      'Universiti Teknologi Malaysia',
    ],
    ariaLabel: 'Computing — Second master’s degree at UTM',
    range: [0.68, 1],
  },
]

export const ORIGIN_INTRO = {
  chapter: 'CHAPTER 01',
  title: 'FROM WORDS TO WORLDS',
  statement: [
    'I did not begin with code.',
    'I began with stories, people,',
    'and the question of why something moves us.',
  ],
} as const

export const ORIGIN_BUILD = {
  mechanismLabel: 'A PLAYABLE RESEARCH PROTOTYPE',
  mechanismSteps: [
    'Player Expression',
    'Emotion Interpretation',
    'NPC Decision',
    'Game Consequence',
  ],
  videoSrc: '/media/journey/build/demo-emotion-npc.mp4',
} as const

export const ORIGIN_FINALE = {
  paths: [
    'Stories taught me to imagine worlds.',
    'Research taught me to question them.',
    'Teaching taught me to make ideas meaningful.',
    'Computing gave me the tools to build and test them.',
  ] as const,
  convergence: [
    'Today, these paths converge in my research',
    'on human-centred AI-native games.',
  ],
  closing: [
    'The question had been forming',
    'long before I learned to code.',
  ],
} as const

export const STAGE_FRAGMENTS: Record<
  OriginStageId,
  ReadonlyArray<{ word: string; x: number; y: number }>
> = {
  observe: [
    { word: 'PEOPLE', x: 12, y: 24 },
    { word: 'STORIES', x: 70, y: 16 },
    { word: 'FEELING', x: 8, y: 68 },
    { word: 'CHOICE', x: 74, y: 72 },
  ],
  question: [
    { word: 'QUESTION', x: 70, y: 22 },
    { word: 'AUDIENCE', x: 10, y: 40 },
    { word: 'EVIDENCE', x: 68, y: 78 },
    { word: 'PATTERN', x: 14, y: 72 },
  ],
  explain: [
    { word: 'KNOWLEDGE', x: 66, y: 20 },
    { word: 'CLARITY', x: 10, y: 36 },
    { word: 'CONNECTION', x: 68, y: 74 },
    { word: 'RESPONSE', x: 12, y: 78 },
  ],
  build: [
    { word: 'INPUT', x: 12, y: 26 },
    { word: 'INTERPRETATION', x: 58, y: 18 },
    { word: 'DECISION', x: 70, y: 70 },
    { word: 'CONSEQUENCE', x: 8, y: 74 },
  ],
}

export function stageFromProgress(progress: number): OriginStageId | 'intro' {
  if (progress < 0.05) return 'intro'
  for (const stage of ORIGIN_STAGES) {
    if (progress >= stage.range[0] && progress < stage.range[1]) {
      return stage.id
    }
  }
  return 'build'
}

export function progressForStage(id: OriginStageId): number {
  const stage = ORIGIN_STAGES.find((item) => item.id === id)
  if (!stage) return 0
  return stage.range[0] + (stage.range[1] - stage.range[0]) * 0.2
}
