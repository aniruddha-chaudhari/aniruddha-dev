"use client"

import { useEffect, useState, type ReactNode } from "react"

type OutlineItem = { id: string; title: string; level: 2 | 3 }

export function BlogReadingLayout({ headings, children }: { headings: OutlineItem[]; children: ReactNode }) {
  const [activeId, setActiveId] = useState(headings[0]?.id ?? "")
  const [visited, setVisited] = useState<string[]>([])

  useEffect(() => {
    if (!headings.length) return
    const elements = headings.map(({ id }) => document.getElementById(id)).filter(Boolean) as HTMLElement[]
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
      if (!visible.length) return
      const id = visible[0].target.id
      setActiveId(id)
      setVisited((current) => current.includes(id) ? current : [...current, id])
    }, { rootMargin: "-15% 0px -70% 0px", threshold: 0 })
    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [headings])

  if (!headings.length) return <div className="article-layout"><div className="article-body">{children}</div></div>

  return (
    <div className="article-layout">
      <div className="article-body">{children}</div>
      <aside className="article-toc" aria-label="Article contents">
        <p className="article-toc-label">ON THIS PAGE</p>
        <nav>
          {headings.map((heading, index) => {
            const isActive = activeId === heading.id
            const isComplete = visited.includes(heading.id) && !isActive
            return (
              <a
                key={heading.id}
                href={`#${heading.id}`}
                className={isActive ? "toc-link is-active" : "toc-link"}
                data-level={heading.level}
                data-complete={isComplete || undefined}
                aria-current={isActive ? "location" : undefined}
                onClick={() => {
                  setActiveId(heading.id)
                  setVisited((current) => current.includes(heading.id) ? current : [...current, heading.id])
                }}
              >
                <span className="toc-marker" aria-hidden="true">{isComplete ? "✓" : String(index + 1).padStart(2, "0")}</span>
                <span>{heading.title}</span>
              </a>
            )
          })}
        </nav>
        <p className="article-toc-progress">{visited.length} of {headings.length} sections visited</p>
      </aside>
    </div>
  )
}
