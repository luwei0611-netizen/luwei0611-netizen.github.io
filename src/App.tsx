import { Hero } from './components/Hero'
import { OriginChapter } from './components/OriginChapter'
import { ResearchQuestionChapter } from './components/ResearchQuestionChapter'
import { CurrentStudyChapter } from './components/CurrentStudyChapter'
import { FindingsChapter } from './components/FindingsChapter'
import { ResearchAgendaChapter } from './components/ResearchAgendaChapter'
import { PrototypeArchive } from './components/PrototypeArchive'
import { EpilogueChapter } from './components/EpilogueChapter'
import { ScrollGuide } from './components/ScrollGuide'

function App() {
  return (
    <>
      <Hero />
      <OriginChapter />
      <ResearchQuestionChapter />
      <CurrentStudyChapter />
      <FindingsChapter />
      <ResearchAgendaChapter />
      <PrototypeArchive />
      <EpilogueChapter />
      <ScrollGuide />
    </>
  )
}

export default App
