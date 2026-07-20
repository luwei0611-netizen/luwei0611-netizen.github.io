import { motion, useReducedMotion } from 'framer-motion'
import { CHARACTER_FILE, PROFILE_ASSETS } from '../../data/profile'

type CharacterFileCardProps = {
  entered: boolean
}

export function CharacterFileCard({ entered }: CharacterFileCardProps) {
  const reducedMotion = useReducedMotion()

  const cardInitial = reducedMotion
    ? { opacity: 0, y: 16 }
    : { opacity: 0, x: 32, y: 48, rotate: -5, scale: 0.9 }

  const cardAnimate = entered
    ? reducedMotion
      ? { opacity: 1, y: 0 }
      : {
          opacity: 1,
          x: 0,
          y: 0,
          rotate: -2,
          scale: 1,
          transition: {
            type: 'spring' as const,
            stiffness: 120,
            damping: 18,
            delay: 0.85,
          },
        }
    : cardInitial

  return (
    <motion.a
      className="ep-character-file"
      href={PROFILE_ASSETS.cvPdf}
      target="_blank"
      rel="noopener noreferrer"
      download={PROFILE_ASSETS.cvDownloadName}
      aria-label={`${CHARACTER_FILE.title}. ${CHARACTER_FILE.caption}. Open full CV.`}
      initial={false}
      animate={cardAnimate}
      whileHover={
        reducedMotion
          ? undefined
          : { y: -10, rotate: -3, transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] } }
      }
    >
      <span className="ep-character-file__label">{CHARACTER_FILE.label}</span>
      <div className="ep-character-file__preview">
        <img
          src={PROFILE_ASSETS.cvPreview}
          alt="Preview of Lu Wei academic CV"
          className="ep-character-file__image"
          loading="eager"
        />
      </div>
      <div className="ep-character-file__footer">
        <span className="ep-character-file__title">{CHARACTER_FILE.title}</span>
        <span className="ep-character-file__icon" aria-hidden="true">
          ↗
        </span>
      </div>
      <span className="ep-character-file__caption">{CHARACTER_FILE.caption}</span>
      <span className="ep-character-file__hover-action" aria-hidden="true">
        {CHARACTER_FILE.hoverAction}
      </span>
    </motion.a>
  )
}
