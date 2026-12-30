import type { ReactNode } from "react";
import { DocsNav } from "@/components/docs-nav";
import { DOC_GUIDES } from "@/lib/docs";

export default function DocsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex w-full items-start">
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 lg:block xl:w-72">
        <div className="flex h-full flex-col overflow-y-auto border-r border-border/70 bg-muted/30 px-3 py-8">
          <DocsNav guides={DOC_GUIDES} />
        </div>
      </aside>

      <div className="min-w-0 flex-1 px-4 pt-8 pb-24 sm:px-8 lg:px-12">
        <div className="mx-auto w-full max-w-[1100px]">
          <details className="mb-8 rounded-2xl border bg-card p-3 lg:hidden">
            <summary className="cursor-pointer px-1 text-sm font-medium text-foreground">Docs menu</summary>
            <div className="mt-4 max-h-96 overflow-y-auto border-t pt-4">
              <DocsNav guides={DOC_GUIDES} />
            </div>
          </details>
          {children}
        </div>
      </div>
    </div>
  );
}
