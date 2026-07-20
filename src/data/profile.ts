export const EPILOGUE_IDENTITY = {
  eyebrow: 'EPILOGUE',
  title: 'THE PERSON BEHIND THE SYSTEM',
  headline: [
    'I began with words.',
    'I learned to build systems.',
    'Now I want to create worlds that can listen.',
  ] as const,
  support: [
    'My path—from advertising and communication to teaching, computing, and HCI—has never been a sequence of disconnected turns.',
    'Each stage taught me another way to understand people, translate meaning, and test what happens when technology responds.',
    'I am now seeking a PhD environment where I can continue this work: building AI-native game systems that are not only more capable, but more human, legible, and meaningful.',
  ] as const,
  closing: [
    'The next chapter is not yet written.',
    'Perhaps it begins with a conversation.',
  ] as const,
} as const

export const IDENTITY_POINTS = [
  {
    id: 'researcher',
    label: 'RESEARCHER',
    note: 'Studying people, intelligent systems, and player experience.',
  },
  {
    id: 'builder',
    label: 'BUILDER',
    note: 'Turning research questions into playable and testable prototypes.',
  },
  {
    id: 'educator',
    label: 'EDUCATOR',
    note: 'Learning through explanation, listening, and collaboration.',
  },
] as const

export const PROFILE_ASSETS = {
  portrait: '/images/profile/lu-wei-final-chapter-portrait.png',
  cvPreview: '/images/profile/lu-wei-cv-preview.png',
  cvPdf: '/documents/LU_WEI_Academic_CV_2026.pdf',
  cvDownloadName: 'LU_WEI_Academic_CV_2026.pdf',
} as const

/** From academic CV contact details */
export const CONTACT_EMAIL = '522903274@qq.com'

export const EPILOGUE_NAV = {
  previous: {
    label: 'RETURN TO THE ARCHIVE',
    descriptor: 'Interlude · Prototype Archive',
    href: '#prototype-archive',
    ariaLabel: 'Return to the Prototype Archive interlude',
  },
  origin: {
    label: 'RETURN TO ORIGIN',
    descriptor: 'Homepage · Prologue',
    href: '#home',
    ariaLabel: 'Return to the homepage prologue',
  },
} as const

export const CHARACTER_FILE = {
  label: 'CHARACTER FILE · LU WEI',
  title: 'ACADEMIC CV',
  caption: 'Education · Research · Teaching · Selected Work',
  hoverAction: 'OPEN FULL CV',
} as const
