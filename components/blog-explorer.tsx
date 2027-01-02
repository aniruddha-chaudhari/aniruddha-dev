"use client"

import Link from "next/link"
import { useMemo, useState } from "react"
import { blogCategories, formatPostDate, type BlogPost } from "@/lib/blog"

export function BlogExplorer({ posts }: { posts: BlogPost[] }) {
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState("All")
  const visiblePosts = useMemo(() => {
    const term = query.trim().toLowerCase()
    return posts.filter((post) => (category === "All" || post.category === category) && (!term || [post.title, post.excerpt, post.category, ...post.tags].join(" ").toLowerCase().includes(term)))
  }, [posts, query, category])

  return <section className="blog-page"><div className="blog-tools"><label className="blog-search"><span className="sr">Search articles</span><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 5 5" /></svg><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search articles..." /></label><div className="blog-filters" aria-label="Filter by category">{blogCategories.map((item) => <button type="button" key={item} data-active={category === item} onClick={() => setCategory(item)}>{item}</button>)}</div></div><div className="blog-results" aria-live="polite"><span>{visiblePosts.length} {visiblePosts.length === 1 ? "article" : "articles"}</span><span>Newest first</span></div>{visiblePosts.length ? <div className="post-list">{visiblePosts.map((post, index) => <article className="post-card" key={post.slug}><div className="post-index">{String(index + 1).padStart(2, "0")}</div><div className="post-copy">{post.coverImage && <div className="post-cover" aria-hidden="true">{post.coverImage.type === "html" ? <div dangerouslySetInnerHTML={{ __html: post.coverImage.html }} /> : post.coverImage.type === "image" ? <img src={post.coverImage.src} alt="" /> : post.coverImage.poster ? <img src={post.coverImage.poster} alt="" /> : null}</div>}<div className="blog-meta"><span>{post.category}</span><span>·</span><time dateTime={post.date}>{formatPostDate(post.date)}</time><span>·</span><span>{post.readingTime}</span></div><h2><Link href={`/blog/${post.slug}`}>{post.title}</Link></h2><p>{post.excerpt}</p><Link className="post-read" href={`/blog/${post.slug}`}>Read article <span aria-hidden="true">↗</span></Link></div></article>)}</div> : <div className="blog-empty"><h2>No articles found</h2><p>Try another search term or category.</p><button type="button" onClick={() => { setQuery(""); setCategory("All") }}>Clear filters</button></div>}</section>
}
