import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { formatPostDate, posts } from "@/lib/blog"
import { SITE } from "@/lib/site"

type Params = { slug: string }
const findPost = (slug: string) => posts.find((post) => post.slug === slug)

export function generateStaticParams() { return posts.map((post) => ({ slug: post.slug })) }

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const post = findPost((await params).slug)
  if (!post) return { title: "Post Not Found", robots: { index: false, follow: false } }
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { title: post.title, description: post.excerpt, url: `/blog/${post.slug}`, type: "article", publishedTime: new Date(post.date + "T00:00:00Z").toISOString(), authors: [SITE.name], tags: post.tags },
    twitter: { card: "summary", title: post.title, description: post.excerpt },
  }
}

export default async function BlogPostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params
  const post = findPost(slug)
  if (!post) notFound()
  const jsonLd = {
    "@context": "https://schema.org", "@type": "BlogPosting", headline: post.title,
    description: post.excerpt, datePublished: new Date(post.date + "T00:00:00Z").toISOString(),
    dateModified: new Date(post.date + "T00:00:00Z").toISOString(), mainEntityOfPage: `${SITE.url}/blog/${post.slug}`,
    author: { "@type": "Person", name: SITE.name, url: SITE.url }, publisher: { "@type": "Person", name: SITE.name }, keywords: post.tags,
  }
  return <><SiteHeader current="blog" /><main id="top"><article className="article"><Link className="back" href="/blog">← All writing</Link><header className="article-head"><div className="blog-meta"><span>{post.category}</span><span>·</span><time dateTime={post.date}>{formatPostDate(post.date)}</time><span>·</span><span>{post.readingTime}</span></div><h1>{post.title}</h1><p className="article-deck">{post.excerpt}</p><ul className="blog-tags">{post.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul></header><div className="article-body">{post.content.map((block, index) => block.type === "h2" ? <h2 key={index}>{block.text}</h2> : block.type === "h3" ? <h3 key={index}>{block.text}</h3> : <p key={index}>{block.text}</p>)}</div><footer className="article-end"><span>Thanks for reading.</span><Link className="link" href="/blog">More writing →</Link></footer><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} /></article></main><SiteFooter /></>
}
