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
export const posts: BlogPost[] = [
  {
    slug: "the-ai-bubble-might-burst-but-ai-demand-wont",
    title: "The AI Bubble Might Burst, But AI Demand Won't",
    date: "2027-01-02",
    category: "AI",
    readingTime: "6 min read",
    excerpt:
      "The financing behind today's AI boom may be unsustainable, but the demand for cheaper intelligence, automation, creative tools, and personal assistants is real—and likely to keep growing.",
    tags: ["AI", "Technology", "Business", "Compute", "Automation"],
    content: [
      {
        type: "p",
        text: "There is a lot of circular financing happening in the AI industry, and I think it is a legitimate concern.",
      },
      {
        type: "p",
        text: "We have been hearing about AI for several years now. I remember first using GPT-3 the day it came out, thinking about what it could do. Much has changed since then.",
      },
      {
        type: "p",
        text: "In between, these models have become more intelligent and much better at solving complex tasks.",
      },
      {
        type: "p",
        text: "As we move towards 2027, I want to make a case that demand for AI won't fall just because of all the financing happening in the industry. Even if the financial bubble bursts, I do believe the AI bubble itself won't.",
      },
      {
        type: "p",
        text: "There are several points I want to make.",
      },
      { type: "section", id: "pricing", title: "1. Pricing" },
      {
        type: "p",
        text: "A lot of people believe, and quite reasonably, that current AI pricing is subsidized by venture capital money and that the cost we pay for AI is far less than what these companies should actually be charging.",
      },
      {
        type: "p",
        text: "Two to three years ago, frontier models weren't that intelligent compared to what we have today, and open-source, cheaper alternatives always lagged 6–8 months behind. But now, that is not exactly the case.",
      },
      {
        type: "p",
        text: "Most people would agree that current frontier models have clear business applications and are really good at long-horizon tasks that can run for days. Some are already able to solve these tasks reliably.",
      },
      {
        type: "p",
        text: "Imagine a hypothetical scenario where frontier labs actually followed Dario Amodei's \"Pace the Frontier\" argument and decided to cap or stop all model progress at the current level.",
      },
      {
        type: "p",
        text: "Even then, allowing cheaper models to catch up to this level would be more than enough to solve a significant number of problems in the current business world.",
      },
      {
        type: "p",
        text: "People who have tried these models understand what they should expect from open-source alternatives before considering them genuinely useful.",
      },
      {
        type: "p",
        text: "You also have to consider that a $20 subscription in 2026 is not the same as a subscription in 2024. You are able to do much more with it, so the token cost per task has also gone down.",
      },
      {
        type: "p",
        text: "So yeah, currently, nobody has an incentive not to use these models because of their capabilities. And the same will remain true in the future because the cost of intelligence will keep going down.",
      },
      { type: "section", id: "compute-demand", title: "2. Demand for compute will keep increasing" },
      {
        type: "p",
        text: "I think a likely scenario is that as frontier models become increasingly expensive, companies will start looking for cheaper alternatives.",
      },
      {
        type: "p",
        text: "AI labs could potentially pull the rug from under everybody by increasing prices or changing their pricing structures. But companies now have alternatives to consider.",
      },
      {
        type: "p",
        text: "Open-source models are becoming increasingly capable, and the gap between them and frontier models is not what it used to be.",
      },
      {
        type: "p",
        text: "A lot of businesses might eventually find that cheaper models are more than sufficient for their requirements. Others might want to host their own models on rented GPUs through neocloud providers, particularly because of pricing and data privacy concerns.",
      },
      {
        type: "p",
        text: "The interesting thing here is that even if the cost of intelligence keeps falling, the number of tasks businesses can afford to automate will keep increasing.",
      },
      {
        type: "p",
        text: "And this is why I believe demand for compute will continue to grow.",
      },
      { type: "section", id: "beyond-coding", title: "3. AI is moving beyond coding" },
      {
        type: "p",
        text: "With AI coding tools becoming increasingly capable, I think these labs will aggressively move after every task that can be performed on a computer.",
      },
      {
        type: "p",
        text: "I think the best example of this is video editing and 3D generation via code.",
      },
      {
        type: "p",
        text: "I never imagined AI would suddenly get so good at creative tasks with just one update. The jump in capabilities has been remarkable, and models are continuing to improve at an enormous rate.",
      },
      {
        type: "p",
        text: "The difference between Opus 5.5 and 5.6 is great, based on my own testing with 3D generation.",
      },
      {
        type: "p",
        text: "But all of the above is related to corporate applications. There is one more field AI is moving towards, and it is 24/7 personal assistants.",
      },
      { type: "section", id: "personal-assistants", title: "4. Personal AI assistants" },
      {
        type: "p",
        text: "I think with Muse, Meta might capture most of the market when it comes to personal assistants.",
      },
      {
        type: "p",
        text: "Mark Zuckerberg says Muse has clear product-market fit, and honestly, I can't say I disagree.",
      },
      {
        type: "p",
        text: "After the initial chatbots and coding assistants, this is the first time I have felt that I might use a product extensively and that more people will start using it extensively as well.",
      },
      {
        type: "p",
        text: "The idea of having a personal AI assistant available 24/7 that can understand your context and actually perform tasks for you is a very interesting proposition.",
      },
      {
        type: "p",
        text: "Unlike traditional chatbots, these products could become something people interact with throughout the day.",
      },
      {
        type: "p",
        text: "And with Meta's existing distribution and massive user base, I think it has a genuine opportunity to capture a significant portion of this market.",
      },
      { type: "section", id: "conclusion", title: "Conclusion" },
      {
        type: "p",
        text: "My point is that after all this, market demand for AI is likely here to stay.",
      },
      {
        type: "p",
        text: "Even if OpenAI and other AI labs face financial difficulties, I don't think AI is going anywhere unless something fundamentally changes.",
      },
      {
        type: "p",
        text: "A bubble burst won't wipe out Anthropic and OpenAI. These companies are here to stay, and the technology they are developing is already useful enough to dominate many workflows.",
      },
      {
        type: "p",
        text: "The financial side of the industry might be unsustainable in its current form, but that doesn't mean the underlying technology or demand is fake.",
      },
      {
        type: "p",
        text: "And I believe demand for AI will keep increasing in 2027 and beyond.",
      },
      {
        type: "p",
        text: "That is not to say AI demand won't eventually plateau. But I believe that, considering the use cases AI has targeted so far and the ones it is very clearly planning to target in the future, there is still a lot of room for growth.",
      },
    ],
  },
]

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
