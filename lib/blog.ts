export type BlogBlock =
  | { type: "p" | "h2" | "h3"; text: string }
  | { type: "section" | "subsection"; id: string; title: string }
  | { type: "image"; src: string; alt: string; caption?: string; width?: number; height?: number }
  | { type: "video"; src: string; title: string; caption?: string }
  | { type: "html"; html: string; caption?: string }
  | { type: "diagram"; variant: "flow" | "isometric"; title: string; nodes: { id: string; label: string; detail?: string }[]; caption?: string }
  | { type: "svg"; title: string; viewBox: string; markup: string; caption?: string }

export type BlogPost = {
  slug: string
  title: string
  date: string
  category: string
  readingTime: string
  excerpt: string
  coverImage?:
    | { type: "image"; src: string; alt: string; width?: number; height?: number }
    | { type: "video"; src: string; alt: string; poster?: string; width?: number; height?: number }
    | { type: "html"; html: string; alt: string; fallbackImage?: string }
  tags: string[]
  content: BlogBlock[]
}

// Add real posts here. Store images and videos in Cloudinary, then paste their secure delivery URLs below.
// HTML blocks are trusted repository-authored snippets and may contain scoped CSS and inline SVG. Do not paste untrusted HTML or JavaScript.
export const posts: BlogPost[] = []

export const blogCategories = ["All", ...Array.from(new Set(posts.map((post) => post.category)))]
export function formatPostDate(date: string) {
  return new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }).format(new Date(date + "T00:00:00Z"))
}

// Rank related articles by shared tags, then category; omit unrelated posts.
export function getRelatedPosts(current: BlogPost, limit = 3): BlogPost[] {
  return posts
    .filter((post) => post.slug !== current.slug)
    .map((post) => ({
      post,
      score: post.tags.filter((tag) => current.tags.some((currentTag) => currentTag.toLowerCase() === tag.toLowerCase())).length
        + (post.category.toLowerCase() === current.category.toLowerCase() ? 1 : 0),
    }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score || b.post.date.localeCompare(a.post.date))
    .slice(0, limit)
    .map(({ post }) => post)
}
