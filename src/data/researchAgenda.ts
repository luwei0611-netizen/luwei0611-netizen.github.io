export const AGENDA_IDENTITY = {
  eyebrow: 'CHAPTER 05 · THE RESEARCH AHEAD',
  title: 'BEYOND THE FIRST RESPONSIVE WORLD',
  headline:
    'What would it take to make AI-native games playable, trustworthy, and deployable?',
  bridge: [
    'The first world learned to listen.',
    'The next question is what listening should become.',
  ] as const,
  support: [
    'My current study examined one bounded mechanism: how player-written expression could enter an NPC’s decision logic and change what happened next.',
    'A PhD would allow me to test where that mechanism holds, where it fails, and how it could develop into a broader approach to human-centred AI-native games.',
  ] as const,
} as const

export const EVIDENCE_FOUNDATION = {
  path: [
    'PLAYER EXPRESSION',
    'BOUNDED INTERPRETATION',
    'AUTHORED NPC DECISION',
    'VISIBLE GAME CONSEQUENCE',
  ] as const,
  label: 'WHAT THE CURRENT STUDY ESTABLISHED',
  statements: [
    'Bounded AI interpretation can enter controllable NPC decision rules.',
    'Players value the connection between interpretation and visible consequence more than free-text input alone.',
    'Open expression requires authored boundaries, causal legibility, and proportionate opportunities for repair.',
    'AI adaptation becomes meaningful when placed at consequential game decisions.',
  ] as const,
  boundary:
    'These findings emerge from one bounded prototype and a small qualitative-dominant study — not universal principles for all AI-native games.',
  transition: [
    'One prototype can reveal a mechanism.',
    'A PhD can test where that mechanism holds, where it fails, and what it could become.',
  ] as const,
} as const

export const CENTRAL_RESEARCH_QUESTION =
  'How can AI-native games transform player expression into meaningful, controllable, and deployable game consequences?'

export type TerritoryId = 'mechanic' | 'characters' | 'legibility' | 'deployable'

export type ResearchTerritory = {
  id: TerritoryId
  number: string
  label: string
  title: string
  researchQuestion: string
  researchFocus: ReadonlyArray<string>
  prototypeDirections?: ReadonlyArray<string>
  prototypeDirection?: string
  importantBoundary?: string
  evaluation?: ReadonlyArray<string>
  deploymentNote?: string
  expectedContribution: string
  angle: number
}

export const RESEARCH_TERRITORIES: ReadonlyArray<ResearchTerritory> = [
  {
    id: 'mechanic',
    number: '01',
    label: '01 · AI AS A GAME MECHANIC',
    title: 'FROM CONVERSATION TO CONSEQUENCE',
    researchQuestion:
      'When does AI become part of gameplay rather than an additional dialogue feature?',
    researchFocus: [
      'isolate the roles of free expression, interpretation, feedback visibility and gameplay consequence',
      'compare AI that changes dialogue with AI that changes tasks, relationships, rewards, combat and world state',
      'examine consequence visibility, severity, reversibility and duration',
      'identify where AI response creates meaningful player influence',
    ],
    prototypeDirections: [
      'Negotiation',
      'Interrogation',
      'Trust and relationship',
      'Dynamic tasks',
      'Combat preparation',
      'Faction and resource decisions',
    ],
    evaluation: [
      'Controlled comparisons',
      'Interaction logs',
      'Player interviews',
      'Factorial prototype studies',
    ],
    expectedContribution:
      'A clearer design account of when AI responsiveness becomes meaningful gameplay.',
    angle: -90,
  },
  {
    id: 'characters',
    number: '02',
    label: '02 · INTERPRETABLE CHARACTERS',
    title: 'BEYOND A SINGLE EMOTION LABEL',
    researchQuestion:
      'How can game characters interpret players without reducing complex expression to an opaque or rigid judgement?',
    researchFocus: [
      'mixed emotions',
      'intention',
      'threat, persuasion and deception',
      'uncertainty',
      'character memory',
      'relationship state',
      'multi-turn interaction',
      'continuity across scenes',
    ],
    prototypeDirection:
      'A bounded interrogation or negotiation system in which NPC judgement combines current expression, prior interaction, relationship state and authored character rules.',
    importantBoundary:
      'The model should not freely control the full character or narrative. Character identity, possible decisions and consequential boundaries remain authored and inspectable.',
    expectedContribution:
      'Interaction patterns for bounded yet socially meaningful AI characters.',
    angle: 0,
  },
  {
    id: 'legibility',
    number: '03',
    label: '03 · LEGIBILITY, REPAIR AND GOVERNANCE',
    title: 'WHEN THE WORLD MISUNDERSTANDS',
    researchQuestion:
      'How should an AI-native game communicate, repair and govern uncertain interpretation?',
    researchFocus: [
      'explicit labels versus in-character paraphrase versus implicit feedback',
      'confirmation, clarification, retry and acceptance mechanisms',
      'consequence severity and proportional repair',
      'the repair–exploitation paradox',
      'legitimate role-play versus reward-dominant optimisation',
      'language and cultural differences',
      'privacy, memory, minors and data governance',
    ],
    evaluation: [
      'Comparative interaction designs',
      'Cross-cultural player studies',
      'Longitudinal playtests',
      'Risk and consequence analysis',
    ],
    expectedContribution:
      'Design guidance for AI game systems that remain understandable, repairable and proportionate to their consequences.',
    angle: 90,
  },
  {
    id: 'deployable',
    number: '04',
    label: '04 · DEPLOYABLE GAME INTELLIGENCE',
    title: 'FROM PROTOTYPE TO PLAYABLE PRODUCT',
    researchQuestion:
      'How can AI-native interaction become technically and economically viable for real games?',
    researchFocus: [
      'compact game-specific models',
      'model distillation',
      'local and hybrid inference',
      'memory, compute and latency budgets',
      'token use and operating cost',
      'offline capability',
      'privacy',
      'designer control tools',
      'player experience across hardware conditions',
      'independent-game production feasibility',
    ],
    deploymentNote:
      'An exploratory engineering target is to investigate compact, game-specific models that could potentially be distributed with a game and evaluated against quality, latency, privacy, hardware and production constraints. A possible 2–3GB deployment target would be treated as a hypothesis to test, not an established result.',
    expectedContribution:
      'A practical pathway from human-centred AI-game research to controllable and deployable systems.',
    angle: 180,
  },
]

export const CONNECTED_PROGRAMME = {
  loop: [
    'MEANINGFUL AI MECHANICS',
    'INTERPRETABLE CHARACTERS',
    'LEGIBILITY AND REPAIR',
    'DEPLOYABLE INTELLIGENCE',
  ] as const,
  relationships: [
    'Without a meaningful mechanic, a more capable model remains decorative.',
    'Without bounded character interpretation, the mechanic becomes unstable.',
    'Without legibility and repair, players cannot understand or negotiate the system’s judgement.',
    'Without a deployable architecture, the research cannot enter real production.',
  ] as const,
  caveat: 'These four areas are interconnected research directions — not solved problems.',
} as const

export type ResearchPhase = {
  id: string
  number: string
  title: string
  focus: ReadonlyArray<string>
  output: string
}

export const RESEARCH_PHASES: ReadonlyArray<ResearchPhase> = [
  {
    id: 'isolate',
    number: '01',
    title: 'ISOLATE',
    focus: [
      'free expression',
      'interpretation',
      'feedback visibility',
      'gameplay consequence',
    ],
    output: 'Comparative prototypes and mechanism-level evidence.',
  },
  {
    id: 'expand',
    number: '02',
    title: 'EXPAND',
    focus: [
      'multi-turn dialogue',
      'mixed emotion and intention',
      'memory and relationship',
      'interrogation, negotiation and social encounters',
    ],
    output: 'New bounded AI-character prototypes.',
  },
  {
    id: 'evaluate',
    number: '03',
    title: 'EVALUATE',
    focus: [
      'fairness',
      'transparency',
      'repair',
      'strategic optimisation',
      'genre fit',
      'long-term experience',
      'cross-cultural differences',
    ],
    output: 'Empirical studies and refined interaction principles.',
  },
  {
    id: 'deploy',
    number: '04',
    title: 'DEPLOY',
    focus: [
      'compact models',
      'local and hybrid inference',
      'resource and cost constraints',
      'designer-facing control',
      'production workflow',
      'responsible commercial deployment',
    ],
    output: 'Technical architecture, developer guidance and deployable demonstrations.',
  },
]

export const RESEARCH_OUTPUTS = [
  'PLAYABLE PROTOTYPES',
  'EMPIRICAL STUDIES',
  'DESIGN FRAMEWORKS',
  'TECHNICAL ARCHITECTURES',
  'EVALUATION METHODS',
  'DEVELOPER GUIDANCE',
] as const

export const RESEARCHER_POSITIONING = {
  main: 'I want to study AI-native games not as worlds without authors, but as worlds in which human expression can enter designed systems and meaningfully change what happens next.',
  connections: [
    { label: 'COMMUNICATION', note: 'helps me understand expression.' },
    { label: 'HCI', note: 'helps me study experience.' },
    { label: 'COMPUTING', note: 'helps me build and test systems.' },
    { label: 'GAME DESIGN', note: 'brings these paths into one world.' },
  ] as const,
  closing:
    'The next world should not simply generate more. It should understand where response becomes meaningful.',
} as const

export const CHAPTER_STEPS_AGENDA = [
  { id: 'prologue', label: 'PROLOGUE' },
  { id: '01', label: '01' },
  { id: '02', label: '02' },
  { id: '03', label: '03' },
  { id: '04', label: '04' },
  { id: '05', label: '05' },
] as const
