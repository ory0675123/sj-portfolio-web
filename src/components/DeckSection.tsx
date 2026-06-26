import type { Chapter } from '../data/chapters'

type DeckSectionProps = {
  chapter: Chapter
  isActive: boolean
}

export function DeckSection({ chapter, isActive }: DeckSectionProps) {
  return (
    <article
      className={`deck-section${isActive ? ' is-active' : ''}`}
      data-chapter-id={chapter.id}
      id={chapter.id}
    >
      <div className="slide-frame">
        <img src={chapter.image} alt={`${chapter.title} slide`} loading="lazy" />
      </div>
      <div className="slide-copy">
        <span className="chapter-number">{chapter.number}</span>
        <p className="chapter-category">{chapter.category}</p>
        <h2>{chapter.title}</h2>
        <p className="chapter-summary">{chapter.summary}</p>
        <ul className="chapter-points">
          {chapter.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        <div className="tech-tags">
          {chapter.techStack.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>
      </div>
    </article>
  )
}
