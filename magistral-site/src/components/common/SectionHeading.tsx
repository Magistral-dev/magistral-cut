export function SectionHeading({ eyebrow, title, text, align='left' }: { eyebrow?: string; title: string; text?: string; align?: 'left'|'center' }) {
  return (
    <header className={`section-heading ${align === 'center' ? 'center' : ''}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2>{title}</h2>
      {text && <p className="section-text">{text}</p>}
    </header>
  )
}
