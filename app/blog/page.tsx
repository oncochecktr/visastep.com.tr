import type { Metadata } from "next";
import { BlogIndexClient } from "@/app/components/blog/BlogIndexClient";
import { BlogIndexJsonLd } from "@/app/components/blog/BlogIndexJsonLd";
import { BreadcrumbJsonLd } from "@/app/components/seo/BreadcrumbJsonLd";
import { getPublishedPosts } from "@/lib/blog";
import { buildBlogIndexMetadata } from "@/lib/blog-metadata";
import { blogCopy } from "@/lib/locales/blog";

export function generateMetadata(): Metadata {
  const meta = blogCopy.tr;
  return buildBlogIndexMetadata({
    title: meta.metaTitle,
    description: meta.metaDescription,
  });
}

export default function BlogPage() {
  const posts = getPublishedPosts();
  return (
    <>
      <BlogIndexJsonLd />
      <BreadcrumbJsonLd items={[{ name: "Blog", path: "/blog" }]} />
      <BlogIndexClient posts={posts} />
    </>
  );
}
