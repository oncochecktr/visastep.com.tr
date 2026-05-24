import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogArticleJsonLd } from "@/app/components/blog/BlogArticleJsonLd";
import { BlogPostClient } from "@/app/components/blog/BlogPostClient";
import { getPublishedPostBySlug, getPublishedPosts, getRelatedPosts } from "@/lib/blog";
import { buildBlogPostMetadata } from "@/lib/blog-metadata";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getPublishedPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPublishedPostBySlug(slug);
  if (!post) {
    return { title: "Blog" };
  }
  return buildBlogPostMetadata(post, "tr");
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPublishedPostBySlug(slug);
  if (!post) {
    notFound();
  }
  return (
    <>
      <BlogArticleJsonLd post={post} locale="tr" />
      <BlogPostClient post={post} relatedPosts={getRelatedPosts(slug)} />
    </>
  );
}
