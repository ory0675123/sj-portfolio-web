import type { Chapter } from '../data/chapters'

type DeckNavigationProps = {
  chapters: Chapter[]
  activeChapter: string
}

export function DeckNavigation({ chapters, activeChapter }: DeckNavigationProps) {
  return (
    <aside className="deck-navigation" aria-label="Deck chapter navigation">
      <p>Deck</p>
      <nav>
        {chapters.map((chapter) => (
          <a
            className={activeChapter === chapter.id ? 'active' : ''}
            href={`#${chapter.id}`}
            key={chapter.id}
          >
            <span>{chapter.number}</span>
            <strong>{chapter.title}</strong>
          </a>
        ))}
      </nav>
    </aside>
  )
}
