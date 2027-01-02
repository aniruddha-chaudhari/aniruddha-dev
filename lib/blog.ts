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
    coverImage: {
      type: "html",
      alt: "White AI lettering, two dollar-sign coins, and a detailed monochrome city skyline on black",
      html: String.raw`<div style="width:100%;aspect-ratio:16/9;background:#000;display:grid;place-items:center;overflow:hidden">
  <img src="data:image/png;base64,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" alt="White AI lettering flanked by two dollar-sign coins above a detailed white city skyline on black" style="display:block;width:100%;height:100%;object-fit:contain" />
</div>`,
    },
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
