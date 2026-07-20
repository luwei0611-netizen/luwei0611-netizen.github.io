export const FINDINGS_NARRATIVE = {
  bridge1:
    'Ten years ago, advertising taught me that words could change how a world was understood.',
  bridge2: 'This study brought that idea back in another form:',
  bridgeQuestion:
    'Could a player’s words change what happened in a game world?',
  signalPath: [
    'WORDS',
    'INTERPRETATION',
    'NPC DECISION',
    'WORLD CONSEQUENCE',
  ] as const,
  headline: [
    'Influence did not come from the input box.',
    'It came from what changed next.',
  ] as const,
  support:
    'Players felt heard when their expression entered an NPC’s judgement and produced a consequence they could see.',
} as const

export const PARTICIPANT_OUTCOME = {
  total: 24,
  higherInA: 22,
  equal: 1,
  lowerInA: 1,
  ratioLabel: '22 / 24',
  supportLine: 'Participants reported greater perceived influence in the responsive condition.',
  conditionA: {
    label: 'CONDITION A',
    name: 'Emotion-recognition-driven system',
    mean: 5.83,
  },
  conditionB: {
    label: 'CONDITION B',
    name: 'Fixed-script system',
    mean: 3.86,
  },
  stats: {
    meanDiff: 1.97,
    ci: '[1.34, 2.60]',
    t: '6.50',
    df: 23,
    p: '< .001',
    dz: 1.33,
  },
  counterpoints: [
    '1 participant: equal scores',
    '1 participant: lower score in Condition A',
  ],
  srSummary:
    'Of 24 matched participants, 22 reported higher perceived influence in the emotion-recognition-driven Condition A than in the fixed-script Condition B. One participant reported equal scores and one reported a lower score in Condition A. Mean perceived influence was 5.83 for Condition A and 3.86 for Condition B. Mean paired difference 1.97, 95% CI [1.34, 2.60], t(23) = 6.50, p < .001, dz = 1.33.',
} as const

export type EvidenceSourceId = 'interviews' | 'questionnaires' | 'logs'

export type EvidenceSource = {
  id: EvidenceSourceId
  label: string
  role: string
  purpose: string
  keyInsight: string
  excerpt?: string
  shows: string
  cannotShow: string
  details?: ReadonlyArray<{ label: string; value: string }>
  nuance?: ReadonlyArray<string>
  supplementary?: string
}

export const EVIDENCE_SOURCES: ReadonlyArray<EvidenceSource> = [
  {
    id: 'interviews',
    label: 'INTERVIEWS',
    role: 'PRIMARY EVIDENCE',
    purpose:
      'Explained how and why players experienced influence, fairness, transparency, acceptance, and risk.',
    keyInsight:
      'Free expression became meaningful when it produced a differentiated NPC response or gameplay consequence.',
    excerpt:
      '“I need it to produce something clearly different before I can feel that the function is working.” — P021',
    shows:
      'How players interpreted influence, fairness, transparency, acceptance, and emergent risks in their own words.',
    cannotShow:
      'Population-level effect sizes or whether the bounded pipeline executed on every trial.',
  },
  {
    id: 'questionnaires',
    label: 'QUESTIONNAIRES',
    role: 'SUPPORTING EVIDENCE',
    purpose:
      'Quantified perceived influence, fairness, transparency, and acceptance across both conditions.',
    keyInsight:
      'Perceived influence differed strongly between conditions; acceptance was high but concentrated near the scale ceiling.',
    shows:
      'Condition-level means and paired comparisons for perceived influence and related appraisal scales.',
    cannotShow:
      'Why players felt as they did, or whether fairness and transparency independently predicted acceptance in this sample.',
    details: [
      { label: 'Perceived Influence A', value: '5.83' },
      { label: 'Perceived Influence B', value: '3.86' },
      { label: 'Fairness', value: '5.74' },
      { label: 'Transparency', value: '5.53' },
      { label: 'Acceptance', value: '6.64' },
    ],
    nuance: [
      'Fairness–Acceptance: rho = .077, p = .721',
      'Transparency–Acceptance: rho = .119, p = .579',
      'H2a and H2b were not supported.',
      'Acceptance was highly positive but concentrated near the top of the scale. The small sample and ceiling effect limited the ability to detect simple relationships.',
    ],
    supplementary: 'Fairness–Transparency: rho = .901, p < .001 — supplementary association, not a causal result.',
  },
  {
    id: 'logs',
    label: 'GAMEPLAY LOGS',
    role: 'SYSTEM VERIFICATION',
    purpose:
      'Verified that the bounded pipeline executed and that decisions entered authored outcome rules.',
    keyInsight:
      'The logs verified that the bounded pipeline executed and that final decisions entered authored outcome rules.',
    shows:
      'Recorded events, effective emotion outputs, mapped scene decisions, and fallback recovery.',
    cannotShow:
      'Perfect emotion-recognition accuracy, human-labelled classification validity, or psychological accuracy of the 96 valid outputs.',
    details: [
      { label: 'Recorded events', value: '484' },
      { label: 'Effective emotion outputs', value: '96' },
      { label: 'Final scene decisions mapped', value: '48' },
      { label: 'API-unavailable events recovered', value: '5' },
    ],
  },
]

export const CENTRAL_FINDING = 'RECOGNITION–CONSEQUENCE COUPLING' as const

export type AppraisalStageId =
  | 'open-expression'
  | 'semantic-bottleneck'
  | 'recognition-coupling'
  | 'consequence-fairness'
  | 'negotiable-transparency'
  | 'configuration-acceptance'

export type AppraisalStage = {
  id: AppraisalStageId
  index: number
  title: string
  finding: string
  detail?: string
  bullets?: ReadonlyArray<string>
  excerpt?: string
  counterpoint?: string
  tags?: ReadonlyArray<string>
  isCentral?: boolean
}

export const APPRAISAL_STAGES: ReadonlyArray<AppraisalStage> = [
  {
    id: 'open-expression',
    index: 1,
    title: 'OPEN EXPRESSION',
    finding:
      'Free text increased role thinking and participation, but free text alone did not create influence.',
  },
  {
    id: 'semantic-bottleneck',
    index: 2,
    title: 'SEMANTIC BOTTLENECK',
    finding:
      'Open expression had to pass through bounded emotion categories before entering NPC logic.',
    detail: 'Flexible human language became a limited system state.',
  },
  {
    id: 'recognition-coupling',
    index: 3,
    title: 'RECOGNITION–CONSEQUENCE COUPLING',
    finding:
      'Influence became convincing when interpretation changed NPC judgement, rewards, risks, movement, or later gameplay.',
    excerpt:
      '“After I express myself freely, it has to respond differently before the interaction feels meaningful.” — P024',
    isCentral: true,
  },
  {
    id: 'consequence-fairness',
    index: 4,
    title: 'CONSEQUENCE-WEIGHTED FAIRNESS',
    finding:
      'Players did not judge fairness through classification accuracy alone.',
    bullets: [
      'what the interpretation changed',
      'how serious the consequence was',
      'whether the mapping made narrative sense',
      'whether the result could be repaired',
    ],
    excerpt: '“Misunderstandings also occur in ordinary communication.” — P005',
    counterpoint:
      'Tolerance decreased when an error changed an important reward, route, or combat condition.',
  },
  {
    id: 'negotiable-transparency',
    index: 5,
    title: 'NEGOTIABLE TRANSPARENCY',
    finding:
      'Players did not ask to see model parameters. They wanted enough information to understand what the NPC was responding to and an opportunity to clarify or retry.',
    tags: ['IN-CHARACTER FEEDBACK', 'CAUSAL LEGIBILITY', 'BOUNDED REPAIR'],
  },
  {
    id: 'configuration-acceptance',
    index: 6,
    title: 'CONFIGURATION-LEVEL ACCEPTANCE',
    finding: 'Acceptance depended on the full design configuration:',
    bullets: [
      'experiential value',
      'meaningful placement',
      'technical maturity',
      'genre fit',
      'authored boundaries',
      'consequence severity',
      'privacy and risk control',
    ],
    detail:
      'Players did not evaluate the model in isolation. They evaluated the world built around it.',
  },
]

export const REPAIR_PARADOX = {
  repair: 'Repair restores player control.',
  exploitation: 'Repeated repair can become route optimisation or emotion performance.',
  label: 'Emergent risk discussed by a small subgroup',
  participants: 'P013, P015, P022 and P023 raised this tension most explicitly.',
  note: 'Not a general behaviour across all participants.',
} as const

export type BECINodeId = string

export type BECINode = {
  id: BECINodeId
  label: string
  layer: 'translation' | 'appraisal' | 'outcome' | 'condition'
  description: string
}

export const BECI_FRAMEWORK = {
  title: 'FROM FINDINGS TO A DESIGN FRAMEWORK',
  name: 'BOUNDED EMOTION–CONSEQUENCE INTERACTION',
  shortName: 'BECI',
  translationPath: [
    'OPEN PLAYER EXPRESSION',
    'BOUNDED EMOTION INTERPRETATION',
    'AUTHORED NPC RULE AND CONSEQUENCE MAPPING',
    'VISIBLE FEEDBACK AND GAME STATE',
  ] as const,
  translationLabel: 'LOG-VERIFIED SYSTEM TRANSLATION',
  appraisalNodes: [
    'SEMANTIC FIT AND NARRATIVE COHERENCE',
    'CONSEQUENCE VISIBILITY, SEVERITY AND PROPORTIONALITY',
    'CAUSAL LEGIBILITY AND BOUNDED REPAIR',
  ] as const,
  appraisalLabel: 'CONDITIONAL PLAYER APPRAISAL',
  outcomes: ['PERCEIVED INFLUENCE', 'CONFIGURATION-LEVEL ACCEPTANCE'] as const,
  conditions: [
    'MEANINGFUL PLACEMENT',
    'AUTHORED BOUNDARIES',
    'GENRE AND PLAYER FIT',
    'TECHNICAL MATURITY',
    'PRIVACY AND RISK GOVERNANCE',
  ] as const,
  boundary:
    'BECI is an evidence-grounded organising and design framework derived from one bounded prototype and a small qualitative-dominant study. It is not presented as a universal predictive theory.',
} as const

export const BECI_NODES: ReadonlyArray<BECINode> = [
  {
    id: 'open-expression',
    label: 'OPEN PLAYER EXPRESSION',
    layer: 'translation',
    description: 'Player-written text enters the system at authored narrative moments.',
  },
  {
    id: 'bounded-interpretation',
    label: 'BOUNDED EMOTION INTERPRETATION',
    layer: 'translation',
    description: 'Gemini 2.5 Flash classifies expression into scene-specific states with validation and fallback.',
  },
  {
    id: 'authored-mapping',
    label: 'AUTHORED NPC RULE AND CONSEQUENCE MAPPING',
    layer: 'translation',
    description: 'Designer-controlled rules connect interpretation to rewards, risks, and movement.',
  },
  {
    id: 'visible-feedback',
    label: 'VISIBLE FEEDBACK AND GAME STATE',
    layer: 'translation',
    description: 'Players see differentiated NPC responses and gameplay consequences.',
  },
  {
    id: 'semantic-fit',
    label: 'SEMANTIC FIT AND NARRATIVE COHERENCE',
    layer: 'appraisal',
    description: 'Players judge whether interpretation fits the scene and character logic.',
  },
  {
    id: 'consequence-visibility',
    label: 'CONSEQUENCE VISIBILITY, SEVERITY AND PROPORTIONALITY',
    layer: 'appraisal',
    description: 'Fairness is weighted by what changed and how serious the change was.',
  },
  {
    id: 'causal-legibility',
    label: 'CAUSAL LEGIBILITY AND BOUNDED REPAIR',
    layer: 'appraisal',
    description: 'Players want in-character feedback and opportunities to clarify or retry.',
  },
  {
    id: 'perceived-influence',
    label: 'PERCEIVED INFLUENCE',
    layer: 'outcome',
    description: 'Whether players felt their expression changed what happened next.',
  },
  {
    id: 'acceptance',
    label: 'CONFIGURATION-LEVEL ACCEPTANCE',
    layer: 'outcome',
    description: 'Willingness to engage with the full responsive configuration.',
  },
  {
    id: 'meaningful-placement',
    label: 'MEANINGFUL PLACEMENT',
    layer: 'condition',
    description: 'Emotion adaptation must matter at consequential narrative moments.',
  },
  {
    id: 'authored-boundaries',
    label: 'AUTHORED BOUNDARIES',
    layer: 'condition',
    description: 'Designer control over which states and consequences are possible.',
  },
  {
    id: 'genre-fit',
    label: 'GENRE AND PLAYER FIT',
    layer: 'condition',
    description: 'Expectations shaped by game genre and player goals.',
  },
  {
    id: 'technical-maturity',
    label: 'TECHNICAL MATURITY',
    layer: 'condition',
    description: 'Reliability, latency, and graceful fallback affect trust.',
  },
  {
    id: 'privacy-risk',
    label: 'PRIVACY AND RISK GOVERNANCE',
    layer: 'condition',
    description: 'Players weigh data use and consequence severity against benefit.',
  },
]

export const DESIGN_PRINCIPLES = [
  'Create visible recognition–consequence coupling.',
  'Balance open expression with bounded, context-aware interpretation.',
  'Scale consequence severity to interpretive uncertainty and repairability.',
  'Make interpretation legible in-character and provide bounded repair.',
  'Place emotion adaptation at meaningful decision points within authored boundaries.',
  'Preserve legitimate role-play while preventing one reward route from dominating expression.',
] as const

export const FINDINGS_RESOLUTION = {
  main: [
    'This study did not finish the question.',
    'It gave the next questions a structure.',
  ] as const,
  support:
    'The findings suggest that AI-native interaction is not defined by how freely a system can speak, but by how meaningfully, legibly, and responsibly it can change what happens next.',
} as const

export const CHAPTER_STEPS_FINDINGS = [
  { id: 'prologue', label: 'PROLOGUE' },
  { id: '01', label: '01' },
  { id: '02', label: '02' },
  { id: '03', label: '03' },
  { id: '04', label: '04' },
  { id: '05', label: '05' },
] as const
