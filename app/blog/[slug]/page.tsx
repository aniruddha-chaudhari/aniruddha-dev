import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { BlogReadingLayout } from "@/components/blog-reading-layout"
import { formatPostDate, getRelatedPosts, posts, type BlogBlock } from "@/lib/blog"
import { SITE } from "@/lib/site"

type Params = { slug: string }
const findPost = (slug: string) => posts.find((post) => post.slug === slug)

export function generateStaticParams() { return posts.map((post) => ({ slug: post.slug })) }

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const post = findPost((await params).slug)
  if (!post) return { title: "Post Not Found", robots: { index: false, follow: false } }
  const socialImage = post.coverImage?.type === "image"
    ? post.coverImage.src
    : post.coverImage?.type === "video"
      ? post.coverImage.poster
      : post.coverImage?.type === "html"
        ? post.coverImage.fallbackImage
        : undefined
  return {
    title: post.title, description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { title: post.title, description: post.excerpt, url: `/blog/${post.slug}`, type: "article", publishedTime: new Date(post.date + "T00:00:00Z").toISOString(), authors: [SITE.name], tags: post.tags, images: socialImage ? [{ url: socialImage, alt: post.coverImage?.alt }] : undefined },
    twitter: { card: socialImage ? "summary_large_image" : "summary", title: post.title, description: post.excerpt, images: socialImage ? [socialImage] : undefined },
  }
}

function safeUrl(value: string) {
  try {
    const url = new URL(value, "https://local.invalid")
    if (url.protocol !== "https:" && url.protocol !== "http:") return null
    if (url.origin === "https://local.invalid") return value.startsWith("/") ? value : null
    return url.toString()
  } catch { return null }
}

function cloudinaryImageUrl(src: string, width: number) {
  try {
    const url = new URL(src)
    if (url.hostname !== "res.cloudinary.com") return src
    const marker = "/image/upload/"
    const index = url.pathname.indexOf(marker)
    if (index < 0) return src
    const before = url.pathname.slice(0, index + marker.length)
    const after = url.pathname.slice(index + marker.length)
    url.pathname = `${before}f_auto,q_auto,c_limit,w_${Math.max(320, Math.min(width, 2400))}/${after}`
    return url.toString()
  } catch { return src }
}
function TrustedHtml({ html }: { html: string }) {
  // Article snippets are trusted repository-authored content, not user submissions.
  // This permits authored style blocks and inline SVG; never paste untrusted HTML or scripts.
  return <div className="html-embed" dangerouslySetInnerHTML={{ __html: html }} />
}
function Diagram({ block }: { block: Extract<BlogBlock, { type: "diagram" }> }) {
  if (block.variant === "isometric") {
    return <figure className="blog-figure iso-diagram"><div className="iso-plate"><div className="iso-plate-corners"><span className="iso-plate-corner" data-corner="fig">FIG. {String(block.nodes.length).padStart(2, "0")}</span><span className="iso-plate-corner" data-corner="title">SYSTEM MAP</span><span className="iso-plate-corner" data-corner="hint">ISOMETRIC VIEW</span></div><svg className="iso-svg" viewBox="0 0 640 300" role="img" aria-label={block.title}>{block.nodes.map((node, i) => { const x = 95 + i * (450 / Math.max(1, block.nodes.length - 1)); const y = 120 + (i % 2) * 48; return <g key={node.id} transform={`translate(${x} ${y})`}><path d="M0 22 65 -15 130 22 65 60Z" className="iso-shade" data-shade="1"/><path d="M0 22 65 60V116L0 78Z" className="iso-shade" data-shade="0"/><path d="m65 60 65-38v56l-65 38Z" className="iso-shade" data-shade="2"/><path d="m0 22 65-37 65 37-65 38Z" className="iso-top"/><path d="M0 22 65 60l65-38M65 60v56" className="iso-line" data-tone="hi"/><text x="65" y="12" textAnchor="middle" className="iso-face-text" data-tone="hi" fontSize="12">{node.label}</text><text x="65" y="137" textAnchor="middle" className="iso-face-text" fontSize="10">{node.detail || ""}</text></g> })}</svg></div>{block.caption && <figcaption>{block.caption}</figcaption>}</figure>
  }
  return <figure className="blog-figure flow-figure"><div className="flow-title">{block.title}</div><div className="flow-nodes">{block.nodes.map((node, index) => <div className="flow-step-wrap" key={node.id}><div className="flow-step"><strong>{node.label}</strong>{node.detail && <span>{node.detail}</span>}</div>{index < block.nodes.length - 1 && <span className="flow-arrow" aria-hidden="true">→</span>}</div>)}</div>{block.caption && <figcaption>{block.caption}</figcaption>}</figure>
}

function SvgGraphic({ block }: { block: Extract<BlogBlock, { type: "svg" }> }) {
  const allowedClasses = new Set(["signal-track", "signal-wave", "iso-line", "iso-top", "iso-shade"])
  const markup = block.markup.replace(/<(script|foreignObject)\b[\s\S]*?<\/\1\s*>/gi, "").replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "").replace(/\b(href|xlink:href)\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "")
  const safeViewBox = /^[-\d.]+\s+[-\d.]+\s+[\d.]+\s+[\d.]+$/.test(block.viewBox) ? block.viewBox : "0 0 640 360"
  return <figure className="blog-figure svg-figure"><div className="svg-stage"><svg viewBox={safeViewBox} role="img" aria-label={block.title} dangerouslySetInnerHTML={{ __html: markup.replace(/\bclass\s*=\s*(["'])(.*?)\1/g, (_m, _q, classes: string) => `class="${classes.split(/\s+/).filter((c) => allowedClasses.has(c)).join(" ")}"`) }} /></div>{block.caption && <figcaption>{block.caption}</figcaption>}</figure>
}

function VideoEmbed({ block }: { block: Extract<BlogBlock, { type: "video" }> }) {
  const src = safeUrl(block.src)
  if (!src) return null
  const isCloudinary = (() => {
    try { return new URL(src).hostname === "res.cloudinary.com" } catch { return false }
  })()
  const isDirectVideo = /\.(mp4|webm|mov|m4v)(?:$|\?)/i.test(src) || isCloudinary
  return <figure className="blog-figure video-figure">
    {isDirectVideo
      ? <video controls preload="metadata" playsInline src={src} aria-label={block.title}>{block.title}</video>
      : <a className="blog-video-link" href={src} target="_blank" rel="noopener noreferrer">Watch “{block.title}” on the video host ↗</a>}
    {block.caption && <figcaption>{block.caption}</figcaption>}
  </figure>
}
function ContentBlock({ block, headingId }: { block: BlogBlock; headingId?: string }) {
  switch (block.type) {
    case "p": return <p>{block.text}</p>
    case "h2": return <h2 id={headingId}>{block.text}</h2>
    case "h3": return <h3 id={headingId}>{block.text}</h3>
    case "section": return <h2 id={block.id} className="article-section-heading">{block.title}</h2>
    case "subsection": return <h3 id={block.id} className="article-subsection-heading">{block.title}</h3>
    case "image": { const src = safeUrl(block.src); return src ? <figure className="blog-figure"><img src={cloudinaryImageUrl(src, block.width || 1200)} alt={block.alt} width={block.width || 1200} height={block.height || 800} loading="lazy" />{block.caption && <figcaption>{block.caption}</figcaption>}</figure> : null }
    case "video": return <VideoEmbed block={block} />
    case "html": return <figure className="blog-figure"><TrustedHtml html={block.html} />{block.caption && <figcaption>{block.caption}</figcaption>}</figure>
    case "diagram": return <Diagram block={block} />
    case "svg": return <SvgGraphic block={block} />
  }
}

export default async function BlogPostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params
  const post = findPost(slug)
  if (!post) notFound()
  const relatedPosts = getRelatedPosts(post)
  const jsonLd = {
    "@context": "https://schema.org", "@type": "BlogPosting", headline: post.title,
    description: post.excerpt, datePublished: new Date(post.date + "T00:00:00Z").toISOString(),
    dateModified: new Date(post.date + "T00:00:00Z").toISOString(), mainEntityOfPage: `${SITE.url}/blog/${post.slug}`,
    author: { "@type": "Person", name: SITE.name, url: SITE.url }, publisher: { "@type": "Person", name: SITE.name }, keywords: post.tags,
  }
  return <><SiteHeader current="blog" /><main id="top"><article className="article"><Link className="back" href="/blog">← All writing</Link>{post.coverImage && (() => {
      const cover = post.coverImage
      if (cover.type === "html") return <figure className="article-cover article-cover-html" aria-label={cover.alt}><TrustedHtml html={cover.html} /></figure>
      const src = safeUrl(cover.src)
      if (!src) return null
      if (cover.type === "video") {
        const poster = cover.poster ? safeUrl(cover.poster) : null
        return <figure className="article-cover article-cover-video" data-has-poster={poster ? "true" : undefined}>
          {poster && <img className="article-cover-poster" src={cloudinaryImageUrl(poster, cover.width || 1800)} alt="" aria-hidden="true" />}
          <video src={src} poster={poster ? cloudinaryImageUrl(poster, cover.width || 1800) : undefined} autoPlay muted loop playsInline preload="metadata" aria-label={cover.alt} />
        </figure>
      }
      return <figure className="article-cover"><img src={cloudinaryImageUrl(src, cover.width || 1800)} alt={cover.alt} width={cover.width || 1800} height={cover.height || 1013} fetchPriority="high" /></figure>
    })()}<header className="article-head"><div className="blog-meta"><span>{post.category}</span><span>·</span><time dateTime={post.date}>{formatPostDate(post.date)}</time><span>·</span><span>{post.readingTime}</span></div><h1>{post.title}</h1><p className="article-deck">{post.excerpt}</p><ul className="blog-tags">{post.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul></header><BlogReadingLayout headings={post.content.flatMap((block) => block.type === "section" || block.type === "subsection" ? [{ id: block.id, title: block.title, level: block.type === "section" ? 2 as const : 3 as const }] : [])}>{post.content.map((block, index) => <ContentBlock key={index} block={block} />)}</BlogReadingLayout>{relatedPosts.length > 0 && <section className="related-posts" aria-labelledby="related-posts-title"><div className="block-head"><h2 id="related-posts-title">Related writing</h2><span className="count">{relatedPosts.length} ARTICLES</span></div><div className="related-post-list">{relatedPosts.map((related) => <article className="related-post" key={related.slug}><div className="blog-meta"><span>{related.category}</span><span>·</span><time dateTime={related.date}>{formatPostDate(related.date)}</time><span>·</span><span>{related.readingTime}</span></div><h3><Link href={`/blog/${related.slug}`}>{related.title}</Link></h3><p>{related.excerpt}</p></article>)}</div></section>}<footer className="article-end"><span>Thanks for reading.</span><Link className="link" href="/blog">More writing →</Link></footer><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} /></article></main><SiteFooter /></>
}
