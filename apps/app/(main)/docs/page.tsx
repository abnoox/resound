import type { Metadata } from "next";
import { DocHeader, DocPager } from "@/components/doc-ui";
import { AI_PROMPT, DocsContent } from "@/components/docs-content";
import { docGuide, docNeighbours } from "@/lib/docs";

const guide = docGuide("quick-start")!;

export const metadata: Metadata = {
  title: "Quick start - Resound docs",
  description: guide.description,
};

const hrefFor = (slug: string) => (slug === "quick-start" ? "/docs" : `/docs/${slug}`);

export default function DocsHomePage() {
  const { previous, next } = docNeighbours("quick-start");

  return (
    <div className="flex flex-col gap-12">
      <DocHeader group="Start" title={guide.title} description={guide.description} prompt={AI_PROMPT} />
      <DocsContent slug="quick-start" />
      <DocPager
        previous={previous ? { title: previous.title, href: hrefFor(previous.slug) } : null}
        next={next ? { title: next.title, href: hrefFor(next.slug) } : null}
      />
    </div>
  );
}
