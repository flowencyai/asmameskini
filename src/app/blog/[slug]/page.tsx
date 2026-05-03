import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts, toCategorySlug } from "@/lib/blog-data";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowLeft } from "lucide-react";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return { title: "Article" };
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
    },
  };
}

export default async function BlogArticlePage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();
  const relatedPosts = blogPosts
    .filter((p) => p.slug !== post.slug && p.category === post.category)
    .slice(0, 3);

  return (
    <article className="border-b border-sky-500/10">
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm text-muted hover:text-accent"
        >
          <ArrowLeft className="h-4 w-4" />
          Retour au blog
        </Link>
        <p className="mt-8 text-xs font-semibold uppercase tracking-wider text-accent">
          <Link
            href={`/blog/categorie/${toCategorySlug(post.category)}`}
            className="hover:underline"
          >
            {post.category}
          </Link>
        </p>
        <h1 className="mt-2 font-display text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
          {post.title}
        </h1>
        <div className="mt-4 flex flex-wrap gap-2 text-sm text-muted">
          <time dateTime={post.date}>
            {new Date(post.date).toLocaleDateString("fr-FR", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </time>
          <span>·</span>
          <span>{post.readTime} de lecture</span>
        </div>
        <div className="mt-10 space-y-6">
          {post.content.map((paragraph, i) => (
            <p
              key={i}
              className="text-base leading-relaxed text-foreground/85"
            >
              {paragraph}
            </p>
          ))}
        </div>
        <div className="mt-14 rounded-2xl border border-sky-500/15 bg-sky-950/25 p-6">
          <p className="font-display text-lg text-foreground">
            Envie d’appliquer ces leviers dans votre structure ?
          </p>
          <p className="mt-2 text-sm text-muted">
            Planifions un audit gratuit pour voir ce qui est réalisable avec vos
            outils actuels.
          </p>
          <ButtonLink href="/contact" className="mt-4">
            Demander un audit gratuit
          </ButtonLink>
        </div>
        {relatedPosts.length > 0 ? (
          <div className="mt-8 rounded-2xl border border-sky-500/15 bg-sky-950/20 p-6">
            <p className="font-display text-lg text-foreground">
              Articles liés ({post.category})
            </p>
            <ul className="mt-4 space-y-2">
              {relatedPosts.map((related) => (
                <li key={related.slug}>
                  <Link
                    href={`/blog/${related.slug}`}
                    className="text-sm text-foreground/90 hover:text-accent hover:underline"
                  >
                    {related.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </article>
  );
}
