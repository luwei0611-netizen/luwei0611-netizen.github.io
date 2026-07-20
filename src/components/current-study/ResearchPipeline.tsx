import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  RESEARCH_PIPELINE,
  TECH_EVIDENCE_STRIP,
  type PipelineNodeId,
} from '../../data/currentStudy'
import { PipelineNode } from './PipelineNode'

type ResearchPipelineProps = {
  reducedMotion: boolean
}

export function ResearchPipeline({ reducedMotion }: ResearchPipelineProps) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.35 })
  const [activeId, setActiveId] = useState<PipelineNodeId>('expression')
  const [litProgress, setLitProgress] = useState(0)
  const litCount = reducedMotion ? 4 : inView ? litProgress : 0

  useEffect(() => {
    if (!inView || reducedMotion) return

    const timers: number[] = []
    timers.push(window.setTimeout(() => setLitProgress(0), 0))
    RESEARCH_PIPELINE.forEach((_, index) => {
      timers.push(
        window.setTimeout(() => {
          setLitProgress(index + 1)
        }, 400 + index * 520),
      )
    })

    return () => timers.forEach((timer) => window.clearTimeout(timer))
  }, [inView, reducedMotion])

  const activeNode =
    RESEARCH_PIPELINE.find((node) => node.id === activeId) ?? RESEARCH_PIPELINE[0]

  return (
    <div
      ref={ref}
      className={`cs-pipeline${inView ? ' is-in-view' : ''}${reducedMotion ? ' is-reduced' : ''}`}
    >
      <h3 className="cs-scene__title" id="cs-scene-pipeline">
        The question becomes a system
      </h3>

      <ol className="cs-pipeline__track" aria-labelledby="cs-scene-pipeline">
        {RESEARCH_PIPELINE.map((node, index) => (
          <PipelineNode
            key={node.id}
            node={node}
            index={index}
            isActive={activeId === node.id}
            isLit={index < litCount}
            onSelect={() => setActiveId(node.id)}
          />
        ))}
      </ol>

      <motion.div
        className="cs-pipeline__detail"
        key={activeNode.id}
        initial={reducedMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reducedMotion ? 0.15 : 0.4 }}
      >
        <p className="cs-pipeline__detail-text">{activeNode.description}</p>
      </motion.div>

      <ul className="cs-pipeline__tech" aria-label="Technical implementation">
        {TECH_EVIDENCE_STRIP.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <p className="cs-pipeline__boundary">
        AI interpreted a bounded signal. Authored rules retained control of the world.
      </p>
    </div>
  )
}
