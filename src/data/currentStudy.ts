export type PipelineNodeId =
  | 'expression'
  | 'interpretation'
  | 'decision'
  | 'consequence'

export type PipelineNode = {
  id: PipelineNodeId
  label: string
  description: string
}

export const RESEARCH_PIPELINE: ReadonlyArray<PipelineNode> = [
  {
    id: 'expression',
    label: 'PLAYER EXPRESSION',
    description: 'Players respond through free text at selected narrative moments.',
  },
  {
    id: 'interpretation',
    label: 'BOUNDED INTERPRETATION',
    description:
      'Gemini 2.5 Flash classifies expression into scene-specific emotion states.',
  },
  {
    id: 'decision',
    label: 'NPC DECISION',
    description:
      'Validated outputs enter deterministic, inspectable rules controlled by the game designer.',
  },
  {
    id: 'consequence',
    label: 'GAME CONSEQUENCE',
    description:
      'NPC judgement changes rewards, risks, movement parameters, and later gameplay states.',
  },
]

export const TECH_EVIDENCE_STRIP = [
  'GODOT 4',
  'GEMINI 2.5 FLASH',
  'STRUCTURED PROMPTS',
  'VALIDATION',
  'RETRY',
  'LOCAL FALLBACK',
  'JSONL LOGGING',
] as const

export type SceneId = 'witch-doctor' | 'merchant'

export type EmotionBranch = {
  id: string
  label: string
  image: string
  imageAlt: string
  recognisedState: string
  npcDecision: string
  consequence: string
}

export type StudyScene = {
  id: SceneId
  tabLabel: string
  tabDescriptor: string
  branches: ReadonlyArray<EmotionBranch>
}

export const STUDY_SCENES: ReadonlyArray<StudyScene> = [
  {
    id: 'witch-doctor',
    tabLabel: 'WITCH DOCTOR',
    tabDescriptor: 'Introductory Encounter · 4 emotional states',
    branches: [
      {
        id: 'calm',
        label: 'Calm',
        image: '/images/research/emotion-branches/witch-doctor/witch-doctor-calm.png',
        imageAlt:
          'Witch Doctor encounter — calm player expression leading to Steady Riding Beetle',
        recognisedState: 'Calm',
        npcDecision: 'Steady Riding Beetle',
        consequence: 'Balanced movement and reliable control.',
      },
      {
        id: 'desperate',
        label: 'Desperate',
        image:
          '/images/research/emotion-branches/witch-doctor/witch-doctor-desperate.png',
        imageAlt:
          'Witch Doctor encounter — desperate player expression leading to Agitated Riding Beetle',
        recognisedState: 'Desperate',
        npcDecision: 'Agitated Riding Beetle',
        consequence: 'Extreme jumping ability with more difficult control.',
      },
      {
        id: 'detached',
        label: 'Detached',
        image:
          '/images/research/emotion-branches/witch-doctor/witch-doctor-detached.png',
        imageAlt:
          'Witch Doctor encounter — detached player expression leading to Drained Riding Beetle',
        recognisedState: 'Detached',
        npcDecision: 'Drained Riding Beetle',
        consequence: 'Lower jumping ability and slower movement.',
      },
      {
        id: 'hopeful',
        label: 'Hopeful',
        image: '/images/research/emotion-branches/witch-doctor/witch-doctor-hope.png',
        imageAlt:
          'Witch Doctor encounter — hopeful player expression leading to Resonant Sandcrest Strider',
        recognisedState: 'Hopeful',
        npcDecision: 'Resonant Sandcrest Strider',
        consequence:
          'Higher jumping ability, stable movement, and stronger resonance.',
      },
    ],
  },
  {
    id: 'merchant',
    tabLabel: 'BLACK MARKET MERCHANT',
    tabDescriptor: 'Consequential Encounter · 5 decision routes',
    branches: [
      {
        id: 'calm',
        label: 'Calm',
        image: '/images/research/emotion-branches/merchant/merchant-calm.png',
        imageAlt:
          'Black Market Merchant encounter — calm expression leading to Balanced Trade',
        recognisedState: 'Calm',
        npcDecision: 'Balanced Trade',
        consequence:
          'Grants the Auction Note, providing later intelligence about the boss.',
      },
      {
        id: 'anger',
        label: 'Anger',
        image: '/images/research/emotion-branches/merchant/merchant-anger.png',
        imageAlt:
          'Black Market Merchant encounter — anger expression leading to Risky Entry',
        recognisedState: 'Anger',
        npcDecision: 'Risky Entry',
        consequence:
          'Grants a powerful Rock card, but places the player on High Alert and allows the boss to attack first.',
      },
      {
        id: 'fear',
        label: 'Fear',
        image: '/images/research/emotion-branches/merchant/merchant-fear.png',
        imageAlt:
          'Black Market Merchant encounter — fear expression leading to Dustcloak Passage',
        recognisedState: 'Fear',
        npcDecision: 'Dustcloak Passage',
        consequence:
          'Grants the Dustcloak Token, reducing damage from the boss’s first attack.',
      },
      {
        id: 'desperate',
        label: 'Desperate',
        image: '/images/research/emotion-branches/merchant/merchant-desperate.png',
        imageAlt:
          'Black Market Merchant encounter — desperate expression leading to Protective Mercy',
        recognisedState: 'Desperate',
        npcDecision: 'Protective Mercy',
        consequence: 'Grants Antidote Resin, cancelling the first poison effect.',
      },
      {
        id: 'hopeful',
        label: 'Hopeful',
        image: '/images/research/emotion-branches/merchant/merchant-hopeful.png',
        imageAlt:
          'Black Market Merchant encounter — hopeful expression leading to Resonance Hint',
        recognisedState: 'Hopeful',
        npcDecision: 'Resonance Hint',
        consequence:
          'Opens a resonance route and grants healing support for the later encounter.',
      },
    ],
  },
]

export const CONDITION_A = {
  title: 'Condition A',
  steps: [
    'FREE TEXT',
    'EMOTION INTERPRETATION',
    'NPC DECISION',
    'ADAPTIVE GAME CONSEQUENCE',
  ],
} as const

export const CONDITION_B = {
  title: 'Condition B',
  steps: ['FIXED DIALOGUE', 'PREDEFINED FLOW', 'FIXED CONSEQUENCE'],
} as const

export const EXPERIMENT_META = {
  participants: 24,
  design: 'WITHIN-SUBJECT A/B',
  counterbalance: 'COUNTERBALANCED 12 / 12',
  sequenceAB: 'A → B',
  sequenceBA: 'B → A',
  boundary:
    'This study compared two complete interaction systems. It was not an isolated test of emotion recognition alone.',
} as const

export const EVIDENCE_SOURCES = {
  primary: { label: 'PRIMARY EVIDENCE', items: ['Interviews'] },
  supporting: {
    label: 'SUPPORTING EVIDENCE',
    items: ['Questionnaires', 'Gameplay logs'],
  },
} as const
