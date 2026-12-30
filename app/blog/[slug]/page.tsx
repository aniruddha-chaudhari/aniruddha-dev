import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { formatPostDate, posts, type BlogBlock } from "@/lib/blog"
import { SITE } from "@/lib/site"

type Params = { slug: string }
const findPost = (slug: string) => posts.find((post) => post.slug === slug)

export function generateStaticParams() { return posts.map((post) => ({ slug: post.slug })) }

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const post = findPost((await params).slug)
  if (!post) return { title: "Post Not Found", robots: { index: false, follow: false } }
  return {
    title: post.title, description: post.excerpt,
    alternates: { canonical: \`/blog/\${post.slug}\` },
    openGraph: { title: post.title, description: post.excerpt, url: \`/blog/\${post.slug}\`, type: "article", publishedTime: new Date(post.date + "T00:00:00Z").toISOString(), authors: [SITE.name], tags: post.tags },
    twitter: { card: "summary", title: post.title, description: post.excerpt },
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

function SafeHtml({ html }: { html: string }) {
  const allowedTags = new Set(["p", "strong", "em", "b", "i", "code", "pre", "ul", "ol", "li", "a", "span", "div", "blockquote", "br", "hr", "h3"])
  const cleaned = html
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<(script|style|iframe|object|embed|form|svg|math)\b[\s\S]*?<\/\1\s*>/gi, "")
    .replace(/<(script|style|iframe|object|embed|form|svg|math)\b[^>]*\/?>/gi, "")
    .replace(/<\/?([a-z][a-z0-9-]*)\b([^>]*)>/gi, (match, rawName: string, rawAttrs: string) => {
      const name = rawName.toLowerCase()
      if (!allowedTags.has(name)) return ""
      if (match.startsWith("</")) return \`</\${name}>\`
      const attrs: string[] = []
      if (name === "a") {
        const href = rawAttrs.match(/\\bhref\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))/i)
        const target = rawAttrs.match(/\\btarget\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))/i)
        const safe = href ? safeUrl(href[1] || href[2] || href[3] || "") : null
        if (safe) attrs.push(\`href="\${safe.replace(/&/g, "&amp;").replace(/"/g, "&quot;")}"\`)
        if (target && (target[1] || target[2] || target[3]) === "_blank") attrs.push('target="_blank"', 'rel="noopener noreferrer"')
      }
      if (name === "span" || name === "div") {
        const cls = rawAttrs.match(/\\bclass\\s*=\\s*(?:"([^"]*)"|'([^']*)')/i)
        if (cls) {
          const value = (cls[1] || cls[2] || "").split(/\\s+/).filter((item) => /^[a-zA-Z0-9_-]{1,32}$/.test(item)).slice(0, 5).join(" ")
          if (value) attrs.push(\`class="\${value}"\`)
        }
      }
      return \`<\${name}\${attrs.length ? " " + attrs.join(" ") : ""}>\`
    })
  return <div className="html-embed" dangerouslySetInnerHTML={{ __html: cleaned }} />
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
  let embedSrc: string | null = null
  try {
    const url = new URL(src)
    if (url.hostname === "youtu.be") embedSrc = `https://www.youtube-nocookie.com/embed/${url.pathname.slice(1)}`
    if (url.hostname === "youtube.com" || url.hostname === "www.youtube.com") { if (url.pathname === "/watch") embedSrc = `https://www.youtube-nocookie.com/embed/${url.searchParams.get("v") || ""}`; if (url.pathname.startsWith("/embed/")) embedSrc = `https://www.youtube-nocookie.com${url.pathname}` }
    if (url.hostname === "vimeo.com" && /^\/\d+$/.test(url.pathname)) embedSrc = `https://player.vimeo.com/video/${url.pathname.slice(1)}`
    if (url.hostname === "player.vimeo.com" && url.pathname.startsWith("/video/")) embedSrc = src
  } catch {}
  const isVideo = /\.(mp4|webm)(?:$|\?)/i.test(src)
  return <figure className="blog-figure video-figure">{embedSrc ? <div className="video-frame"><iframe src={embedSrc} title={block.title} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /></div> : isVideo ? <video controls preload="metadata" playsInline src={src}>{block.title}</video> : null}{block.caption && <figcaption>{block.caption}</figcaption>}</figure>
}

function ContentBlock({ block }: { block: BlogBlock }) {
  switch (block.type) {
    case "p": return <p>{block.text}</p>
    case "h2": return <h2>{block.text}</h2>
    case "h3": return <h3>{block.text}</h3>
    case "image": { const src = safeUrl(block.src); return src ? <figure className="blog-figure"><img src={src} alt={block.alt} width={block.width || 1200} height={block.height || 800} loading="lazy" />{block.caption && <figcaption>{block.caption}</figcaption>}</figure> : null }
    case "video": return <VideoEmbed block={block} />
    case "html": return <figure className="blog-figure"><SafeHtml html={block.html} />{block.caption && <figcaption>{block.caption}</figcaption>}</figure>
    case "diagram": return <Diagram block={block} />
    case "svg": return <SvgGraphic block={block} />
  }
}

export default async function BlogPostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params
  const post = findPost(slug)
  if (!post) notFound()
  const jsonLd = {
    "@context": "https://schema.org", "@type": "BlogPosting", headline: post.title,
    description: post.excerpt, datePublished: new Date(post.date + "T00:00:00Z").toISOString(),
    dateModified: new Date(post.date + "T00:00:00Z").toISOString(), mainEntityOfPage: \`\${SITE.url}/blog/\${post.slug}\`,
    author: { "@type": "Person", name: SITE.name, url: SITE.url }, publisher: { "@type": "Person", name: SITE.name }, keywords: post.tags,
  }
  return <><SiteHeader current="blog" /><main id="top"><article className="article"><Link className="back" href="/blog">← All writing</Link><header className="article-head"><div className="blog-meta"><span>{post.category}</span><span>·</span><time dateTime={post.date}>{formatPostDate(post.date)}</time><span>·</span><span>{post.readingTime}</span></div><h1>{post.title}</h1><p className="article-deck">{post.excerpt}</p><ul className="blog-tags">{post.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul></header><div className="article-body">{post.content.map((block, index) => <ContentBlock key={index} block={block} />)}</div><footer className="article-end"><span>Thanks for reading.</span><Link className="link" href="/blog">More writing →</Link></footer><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} /></article></main><SiteFooter /></>
}
