import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  CONDITION_A,
  CONDITION_B,
  EVIDENCE_SOURCES,
  EXPERIMENT_META,
} from '../../data/currentStudy'

type ExperimentComparisonProps = {
  reducedMotion: boolean
}

function ParticipantGrid({ label, count }: { label: string; count: number }) {
  return (
    <div className="cs-experiment__cohort">
      <p className="cs-experiment__cohort-label">{label}</p>
      <ul className="cs-experiment__nodes" aria-label={`${count} participants`}>
        {Array.from({ length: count }, (_, index) => (
          <li key={index} className="cs-experiment__node" aria-hidden="true" />
        ))}
      </ul>
    </div>
  )
}

export function ExperimentComparison({ reducedMotion }: ExperimentComparisonProps) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.3 })

  return (
    <div
      ref={ref}
      className={`cs-experiment${inView ? ' is-in-view' : ''}${reducedMotion ? ' is-reduced' : ''}`}
    >
      <h3 className="cs-scene__title" id="cs-scene-experiment">
        The experiment
      </h3>

      <div className="cs-experiment__conditions">
        <article className="cs-experiment__condition cs-experiment__condition--a">
          <h4>{CONDITION_A.title}</h4>
          <ol>
            {CONDITION_A.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </article>

        <article className="cs-experiment__condition cs-experiment__condition--b">
          <h4>{CONDITION_B.title}</h4>
          <ol>
            {CONDITION_B.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </article>
      </div>

      <div className="cs-experiment__design">
        <div className="cs-experiment__meta">
          <span>{EXPERIMENT_META.participants} PARTICIPANTS</span>
          <span>{EXPERIMENT_META.design}</span>
          <span>{EXPERIMENT_META.counterbalance}</span>
        </div>

        <div className="cs-experiment__sequences">
          <ParticipantGrid label={`12 participants · ${EXPERIMENT_META.sequenceAB}`} count={12} />
          <ParticipantGrid label={`12 participants · ${EXPERIMENT_META.sequenceBA}`} count={12} />
        </div>
      </div>

      <div className="cs-experiment__evidence">
        <motion.div
          className="cs-experiment__evidence-primary"
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: reducedMotion ? 0.15 : 0.55, delay: reducedMotion ? 0 : 0.1 }}
        >
          <p className="cs-experiment__evidence-kicker">
            {EVIDENCE_SOURCES.primary.label}
          </p>
          <ul>
            {EVIDENCE_SOURCES.primary.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          className="cs-experiment__evidence-support"
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: reducedMotion ? 0.15 : 0.55, delay: reducedMotion ? 0 : 0.25 }}
        >
          <p className="cs-experiment__evidence-kicker">
            {EVIDENCE_SOURCES.supporting.label}
          </p>
          <ul>
            {EVIDENCE_SOURCES.supporting.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </motion.div>
      </div>

      <p className="cs-experiment__boundary">{EXPERIMENT_META.boundary}</p>
    </div>
  )
}
