import { motion, useReducedMotion } from 'framer-motion'
import { PROFILE_ASSETS } from '../../data/profile'
import { CharacterFileCard } from './CharacterFileCard'

type PortraitRevealProps = {
  entered: boolean
}

export function PortraitReveal({ entered }: PortraitRevealProps) {
  const reducedMotion = useReducedMotion()

  return (
    <div className="ep-portrait">
      <motion.div
        className="ep-portrait__frame"
        initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 28 }}
        animate={
          entered
            ? {
                opacity: 1,
                y: 0,
                transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
              }
            : { opacity: 0, y: reducedMotion ? 0 : 28 }
        }
      >
        <svg
          className="ep-portrait__amber-ring"
          viewBox="0 0 420 520"
          aria-hidden="true"
        >
          <motion.path
            d="M 36 80 L 384 80 L 384 440 L 36 440 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={
              entered
                ? {
                    pathLength: 1,
                    opacity: 1,
                    transition: { duration: 1.1, delay: 0.35, ease: [0.22, 1, 0.36, 1] },
                  }
                : { pathLength: 0, opacity: 0 }
            }
          />
        </svg>

        <img
          src={PROFILE_ASSETS.portrait}
          alt="Portrait of Lu Wei"
          className="ep-portrait__image"
          loading="eager"
        />
      </motion.div>

      <CharacterFileCard entered={entered} />
    </div>
  )
}
