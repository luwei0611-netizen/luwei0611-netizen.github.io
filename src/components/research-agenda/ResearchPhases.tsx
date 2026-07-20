import { RESEARCH_OUTPUTS, RESEARCH_PHASES } from '../../data/researchAgenda'

export function ResearchPhases() {
  return (
    <article className="ra-scene ra-scene--phases" aria-labelledby="ra-phases-heading">
      <header className="ra-scene__header">
        <p className="ra-scene__label">RESEARCH PHASES</p>
        <h3 className="ra-scene__title" id="ra-phases-heading">
          A path through the research world
        </h3>
      </header>

      <ol className="ra-phases__path">
        {RESEARCH_PHASES.map((phase, index) => (
          <li key={phase.id} className="ra-phases__phase">
            <div className="ra-phases__marker" aria-hidden="true">
              <span className="ra-phases__number">{phase.number}</span>
              {index < RESEARCH_PHASES.length - 1 && <span className="ra-phases__connector" />}
            </div>
            <div className="ra-phases__content">
              <h4 className="ra-phases__title">
                PHASE {phase.number} · {phase.title}
              </h4>
              <div className="ra-phases__focus">
                <span className="ra-phases__focus-label">
                  {phase.id === 'isolate' ? 'Separate and test the effects of:' : phase.id === 'expand' ? 'Extend the interaction toward:' : phase.id === 'evaluate' ? 'Study:' : 'Investigate:'}
                </span>
                <ul>
                  {phase.focus.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <p className="ra-phases__output">
                <span className="ra-phases__output-label">Output:</span> {phase.output}
              </p>
            </div>
          </li>
        ))}
      </ol>

      <div className="ra-phases__outputs">
        <span className="ra-phases__outputs-label">Intended combined research outputs</span>
        <ul className="ra-phases__outputs-list">
          {RESEARCH_OUTPUTS.map((output) => (
            <li key={output}>{output}</li>
          ))}
        </ul>
      </div>
    </article>
  )
}
