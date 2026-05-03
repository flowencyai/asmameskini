import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { blogCategories, blogPosts } from "@/lib/blog-data";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return blogCategories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = blogCategories.find((c) => c.slug === slug);
  if (!category) return { title: "Catégorie" };
  return {
    title: `Blog ${category.name}`,
    description: `Articles de la catégorie ${category.name} sur l'automatisation IA pour PME, cabinets et services.`,
  };
}

export default async function BlogCategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = blogCategories.find((c) => c.slug === slug);
  if (!category) notFound();

  const posts = blogPosts
    .filter((p) => p.category === category.name)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="border-b border-sky-500/10">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent">
          Catégorie
        </p>
        <h1 className="mt-2 font-display text-4xl font-medium tracking-tight text-foreground sm:text-5xl">
          {category.name}
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted">
          {posts.length} article{posts.length > 1 ? "s" : ""} disponible
          {posts.length > 1 ? "s" : ""} dans cette thématique.
        </p>

        <ul className="mt-12 space-y-6">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link
                href={`/blog/${post.slug}`}
                className="group flex flex-col gap-2 rounded-2xl border border-sky-500/15 bg-sky-950/25 p-6 transition hover:border-sky-400/35 sm:flex-row sm:items-start sm:justify-between sm:gap-8"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
                    <time dateTime={post.date}>
                      {new Date(post.date).toLocaleDateString("fr-FR", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </time>
                    <span className="text-white/20">·</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h2 className="mt-2 font-display text-xl text-foreground group-hover:text-accent sm:text-2xl">
                    {post.title}
                  </h2>
                  <p className="mt-2 text-sm text-muted">{post.excerpt}</p>
                </div>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-muted transition group-hover:text-accent" />
              </Link>
            </li>
          ))}
        </ul>

        <p className="mt-10 text-sm">
          <Link href="/blog" className="text-accent hover:underline">
            ← Retour à tous les articles
          </Link>
        </p>
      </div>
    </div>
  );
}
