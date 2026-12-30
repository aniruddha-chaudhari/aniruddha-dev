import type { Metadata } from "next"
import { BlogExplorer } from "@/components/blog-explorer"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { posts } from "@/lib/blog"

export const metadata: Metadata = {
  title: "Writing",
  description: "Notes on software engineering, web development, product thinking, and applied AI by Aniruddha Chaudhari.",
  alternates: { canonical: "/blog" },
  openGraph: { title: "Writing | Aniruddha Chaudhari", description: "Notes on software engineering, web development, product thinking, and applied AI.", url: "/blog", type: "website" },
}

export default function BlogPage() {
  return <><SiteHeader current="blog" /><main id="top"><BlogExplorer posts={posts} /></main><SiteFooter /></>
}
