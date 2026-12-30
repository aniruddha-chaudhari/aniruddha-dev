export type BlogBlock =
  | { type: "p" | "h2" | "h3"; text: string }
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
  tags: string[]
  content: BlogBlock[]
}

// Add posts here. Store images and videos in Cloudinary, then paste their secure delivery URLs below.
// HTML blocks are trusted repository-authored snippets and may contain scoped CSS and inline SVG. Do not paste untrusted HTML or JavaScript.
export const posts: BlogPost[] = [
  {
    slug: "building-with-constraints",
    title: "Building with constraints: why small, focused products win",
    date: "2026-12-18",
    category: "Engineering",
    readingTime: "5 min read",
    excerpt: "A practical look at choosing constraints, reducing scope, and shipping software that solves one problem exceptionally well.",
    tags: ["Product thinking", "Engineering"],
    content: [
      { type: "p", text: "The hardest part of building a product is rarely writing the code. It is deciding what not to build. A blank roadmap invites endless possibilities; a useful product starts by drawing boundaries." },
      { type: "h2", text: "Start with the job, not the feature list" },
      { type: "p", text: "Before adding a feature, describe the job a person is trying to get done. Keep the description concrete: what are they doing, what gets in the way, and what would a successful outcome look like?" },
      { type: "p", text: "This changes prioritisation. A feature that looks impressive but does not remove friction becomes less attractive than a small improvement that makes the core workflow reliable." },
      { type: "h2", text: "Constraints create momentum" },
      { type: "p", text: "Time, infrastructure, and attention are limited. Treating those limits as design inputs forces useful questions: can this be a static page instead of a service? Can one well-designed flow replace three screens? Can the first version avoid an account system?" },
      { type: "h2", text: "Ship a complete slice" },
      { type: "p", text: "A small, complete workflow is more valuable than a broad collection of unfinished screens. Build the path from the first meaningful action to a clear result, then observe where real users struggle." },
      { type: "p", text: "The goal is not to make products permanently small. It is to earn complexity with evidence. Add the next layer when it makes the experience measurably better." }
    ]
  },
  {
    slug: "notes-on-full-stack-development",
    title: "Notes on full-stack development",
    date: "2026-11-26",
    category: "Web development",
    readingTime: "4 min read",
    excerpt: "What makes a full-stack application feel cohesive: clear boundaries, predictable data flows, and thoughtful defaults.",
    tags: ["Next.js", "TypeScript", "Architecture"],
    content: [
      { type: "p", text: "A full-stack application is more than a frontend connected to an API. It is a system where the UI, domain logic, data model, and operations agree on what the product is supposed to do." },
      { type: "h2", text: "Make boundaries explicit" },
      { type: "p", text: "Keep presentation concerns close to the interface and business rules in places that can be tested independently. The exact folder structure matters less than being able to explain where a piece of logic belongs." },
      { type: "h2", text: "Design data flows deliberately" },
      { type: "p", text: "Be clear about where data is fetched, validated, transformed, and cached. When these steps are implicit, bugs become difficult to reproduce and loading states become inconsistent." },
      { type: "h2", text: "Treat defaults as product decisions" },
      { type: "p", text: "Good defaults reduce the number of decisions every user has to make. Sensible empty states, validation messages, and failure recovery are part of the product, not finishing touches." },
      { type: "p", text: "The best architecture is not the most elaborate one. It is the simplest structure that keeps change safe as the product grows." }
    ]
  },
  {
    slug: "learning-by-building-ai",
    title: "Learning AI by building useful things",
    date: "2026-10-14",
    category: "AI",
    readingTime: "6 min read",
    excerpt: "A grounded approach to applied AI: start with a workflow, measure quality, and keep the system understandable.",
    tags: ["AI", "Agents", "RAG"],
    content: [
      { type: "p", text: "AI becomes easier to reason about when it is attached to a real workflow. Instead of starting with a model or framework, start with a task that is repetitive, language-heavy, or difficult to navigate." },
      { type: "h2", text: "Define what a good answer means" },
      { type: "p", text: "Write down the expected output and the cases where the system should refuse, ask a follow-up, or say it does not know. A small evaluation set makes regressions visible as prompts and models change." },
      { type: "h2", text: "Keep retrieval inspectable" },
      { type: "p", text: "For retrieval-based systems, the quality of the answer depends heavily on what context was found. Keep source chunks, metadata, and retrieval scores available during development so weak answers can be debugged." },
      { type: "h2", text: "Build a reliable boundary" },
      { type: "p", text: "Validate inputs and outputs, handle timeouts, and distinguish a model failure from an empty result. Do not let a plausible-sounding response hide a missing source or failed tool call." },
      { type: "p", text: "The interesting engineering work is not making a demo look magical. It is making the system useful, measurable, and predictable enough that someone can trust it." }
    ]
  },
  {
    slug: "media-and-diagram-playground",
    title: "Media and diagrams in technical writing",
    date: "2026-12-20",
    category: "Engineering",
    readingTime: "3 min read",
    excerpt: "A sample post showing how Cloudinary media and custom HTML/CSS/SVG diagrams can live inside an article.",
    tags: ["Visual explanation", "Diagrams"],
    content: [
      { type: "p", text: "Technical writing often needs more than paragraphs. A screenshot can make a UI state concrete, a short clip can show an interaction, and a diagram can explain a system boundary at a glance." },
      { type: "diagram", variant: "flow", title: "A request through the app", nodes: [{ id: "client", label: "Client", detail: "User interaction" }, { id: "api", label: "API", detail: "Validate request" }, { id: "service", label: "Service", detail: "Apply domain rules" }, { id: "data", label: "Data", detail: "Persist result" }], caption: "A deliberately simple flow diagram rendered with the site's theme." },
      { type: "diagram", variant: "isometric", title: "An isometric system map", nodes: [{ id: "ui", label: "Interface", detail: "Presentation layer" }, { id: "logic", label: "Application", detail: "Business logic" }, { id: "store", label: "Storage", detail: "Persistent data" }], caption: "Isometric cards reuse the portfolio's monochrome visual language." },
      { type: "svg", title: "Animated signal", viewBox: "0 0 640 150", markup: "<path d='M0 75 H640' class='signal-track'/><path d='M0 75 L70 75 L105 28 L145 122 L185 75 L270 75 L305 45 L345 105 L385 75 L640 75' class='signal-wave'/>", caption: "A small motion accent can be defined as trusted SVG markup and animated by CSS." },
      { type: "p", text: "For actual articles, upload images and videos to Cloudinary and paste their secure delivery URLs into image and video blocks. Video blocks use native browser playback for Cloudinary MP4/WebM assets. HTML blocks accept trusted repository-authored HTML, scoped CSS, and inline SVG." }
    ]
  }
]

export const blogCategories = ["All", ...Array.from(new Set(posts.map((post) => post.category)))]
export function formatPostDate(date: string) {
  return new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }).format(new Date(date + "T00:00:00Z"))
}
