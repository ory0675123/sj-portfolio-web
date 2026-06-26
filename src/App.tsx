import { useEffect, useState } from 'react'
import './App.css'
import { Contact } from './components/Contact'
import { DeckNavigation } from './components/DeckNavigation'
import { DeckSection } from './components/DeckSection'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { SkillsSummary } from './components/SkillsSummary'
import { chapters } from './data/chapters'

function App() {
  const [activeChapter, setActiveChapter] = useState(chapters[0].id)

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>('[data-chapter-id]')

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]

        if (visibleEntry) {
          setActiveChapter(visibleEntry.target.getAttribute('data-chapter-id') ?? chapters[0].id)
        }
      },
      {
        rootMargin: '-35% 0px -45% 0px',
        threshold: [0.2, 0.45, 0.7],
      },
    )

    sections.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [])

  return (
    <>
      <Header />
      <main>
        <Hero />
        <section className="deck-shell" id="deck" aria-label="Portfolio deck">
          <DeckNavigation chapters={chapters} activeChapter={activeChapter} />
          <div className="deck-sections">
            {chapters.map((chapter) => (
              <DeckSection
                chapter={chapter}
                isActive={activeChapter === chapter.id}
                key={chapter.id}
              />
            ))}
          </div>
        </section>
        <SkillsSummary />
        <Contact />
      </main>
    </>
  )
}

export default App
