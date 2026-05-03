import type { Metadata } from "next";
import Link from "next/link";
import { blogPosts, toCategorySlug } from "@/lib/blog-data";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Automatisation des emails, messages et demandes clients : conseils pour PME, cabinets et services.",
  openGraph: {
    title: "Blog",
    description:
      "Conseils et retours d’expérience pour dirigeants, secrétariats et équipes support.",
  },
};

export default function BlogPage() {
  const sorted = [...blogPosts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
  return (
    <div className="border-b border-sky-500/10">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent">
          Ressources
        </p>
        <h1 className="mt-2 font-display text-4xl font-medium tracking-tight text-foreground sm:text-5xl">
          Blog
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted">
          Idées opérationnelles pour améliorer la réactivité, la conversion et
          la réputation — sans jargon inutile.
        </p>
        <ul className="mt-14 space-y-6">
          {sorted.map((post) => (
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
                    <Link
                      href={`/blog/categorie/${toCategorySlug(post.category)}`}
                      className="hover:text-accent hover:underline"
                    >
                      {post.category}
                    </Link>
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
      </div>
    </div>
  );
}
