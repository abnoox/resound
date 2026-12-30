import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DocHeader, DocPager } from "@/components/doc-ui";
import { AI_PROMPT, DocsContent } from "@/components/docs-content";
import { DOC_GUIDES, docGuide, docNeighbours } from "@/lib/docs";

export function generateStaticParams() {
  return DOC_GUIDES.filter((guide) => guide.slug !== "quick-start").map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const guide = docGuide(slug);
  if (!guide) return {};
  return { title: `${guide.title} - Resound docs`, description: guide.description };
}

const hrefFor = (slug: string) => (slug === "quick-start" ? "/docs" : `/docs/${slug}`);

export default async function DocGuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = docGuide(slug);
  if (!guide || guide.slug === "quick-start") notFound();

  const { previous, next } = docNeighbours(slug);

  return (
    <div className="flex flex-col gap-12">
      <DocHeader
        group={guide.group}
        title={guide.title}
        description={guide.description}
        prompt={`${AI_PROMPT}\n\nGuide: ${guide.title} (/docs/${guide.slug}).`}
      />
      <DocsContent slug={slug} />
      <DocPager
        previous={previous ? { title: previous.title, href: hrefFor(previous.slug) } : null}
        next={next ? { title: next.title, href: hrefFor(next.slug) } : null}
      />
    </div>
  );
}
