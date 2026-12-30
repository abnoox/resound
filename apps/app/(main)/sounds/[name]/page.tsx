import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Sparkles } from "lucide-react";
import { CodeBlock } from "@/components/code-block";
import { CopyForAi } from "@/components/copy-for-ai";
import { DocPager, DocTable } from "@/components/doc-ui";
import { InstallCommand } from "@/components/install-command";
import { SoundCard } from "@/components/sound-card";
import { SoundPlayground } from "@/components/sound-playground";
import { SoundsSidebar } from "@/components/sounds-sidebar";
import {
  DATA_ATTRIBUTES,
  PLAY_OPTIONS,
  RESOUND_CATEGORIES,
  RESOUND_SOUNDS,
  aiPrompt,
  categorySlug,
  isRecipeSound,
  markupSnippet,
  neighbours,
  relatedSounds,
  soundInfo,
  soundLabel,
  usageSnippet,
} from "@/lib/resound";
import type { SoundName } from "@resound/resound";

export function generateStaticParams() {
  return RESOUND_SOUNDS.map((name) => ({ name }));
}

export async function generateMetadata({ params }: { params: Promise<{ name: string }> }): Promise<Metadata> {
  const { name } = await params;
  if (!(RESOUND_SOUNDS as string[]).includes(name)) return {};
  const info = soundInfo(name as SoundName);
  return {
    title: `${info.label} (${info.name}) - Resound`,
    description: info.description,
  };
}

export default async function SoundPage({ params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  if (!(RESOUND_SOUNDS as string[]).includes(name)) notFound();

  const soundName = name as SoundName;
  const info = soundInfo(soundName);
  const related = relatedSounds(soundName);
  const { previous, next } = neighbours(soundName);
  const prompt = aiPrompt(soundName);
  const usage = usageSnippet(soundName);
  const markup = markupSnippet(soundName);
  const recipe = isRecipeSound(soundName);
  const options = recipe ? PLAY_OPTIONS.filter((option) => option.name !== "seed") : PLAY_OPTIONS;
  const sidebarCategories = RESOUND_CATEGORIES.map((category) => ({
    name: category.name,
    slug: categorySlug(category.name),
    sounds: category.sounds.map((sound) => ({ name: sound, label: soundLabel(sound) })),
  }));

  return (
    <div className="flex w-full items-start">
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 lg:block xl:w-72">
        <div className="h-full overflow-y-auto border-r border-border/70 bg-muted/30 px-3 py-8">
          <p className="mb-3 px-3 text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
            All sounds
          </p>
          <SoundsSidebar categories={sidebarCategories} />
        </div>
      </aside>

      <article className="min-w-0 flex-1 px-4 pt-8 pb-24 sm:px-8 lg:px-12">
        <div className="mx-auto w-full max-w-[1100px]">
          <details className="mb-8 rounded-2xl border bg-card p-3 lg:hidden">
            <summary className="cursor-pointer px-1 text-sm font-medium text-foreground">
              All {RESOUND_SOUNDS.length} sounds
            </summary>
            <div className="mt-4 max-h-80 overflow-y-auto border-t pt-4">
              <SoundsSidebar categories={sidebarCategories} />
            </div>
          </details>
      <nav className="flex items-center gap-1.5 text-sm text-muted-foreground">
        <Link href="/sounds" className="hover:text-foreground">
          Sounds
        </Link>
        <span>/</span>
        <Link href={`/sounds?category=${info.categorySlug}`} className="hover:text-foreground">
          {info.category}
        </Link>
        <span>/</span>
        <span className="font-mono text-foreground">{info.name}</span>
      </nav>

      <header className="mt-5 flex flex-col gap-5 border-b pb-8 md:flex-row md:items-end md:justify-between">
        <div className="max-w-3xl">
          <h1 className="text-4xl leading-[1.05] font-semibold tracking-tight md:text-5xl">{info.label}</h1>
          <p className="mt-4 text-base leading-relaxed text-foreground/70 text-pretty sm:text-lg">{info.description}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
              {info.category}
            </span>
            <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
              {info.layers.join(" · ")} layers
            </span>
            <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
              {info.length}s long
            </span>
            <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
              gain {info.gain}
            </span>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <CopyForAi prompt={prompt} variant="default" className="rounded-full" />
          <Link
            href="/sounds"
            className="inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-sm font-medium text-foreground hover:bg-muted"
          >
            All sounds
          </Link>
        </div>
      </header>

      <section className="mt-8" aria-label="Playground">
        <SoundPlayground sound={info} />
      </section>

      <section className="mt-14 scroll-mt-28" id="install">
        <h2 className="text-2xl font-semibold tracking-tight">Install</h2>
        <p className="mt-3 max-w-3xl text-base leading-7 text-muted-foreground text-pretty">
          {recipe ? (
            <>
              Add Resound to your project once. This recipe sound plays through this app&apos;s{" "}
              <code className="font-mono">playSound</code> helper in{" "}
              <code className="font-mono">@/lib/play-sound</code>, which renders it with Web Audio. It is not part
              of the <code className="font-mono">@resound/resound</code> package.
            </>
          ) : (
            <>
              Add Resound to your project once, then use <code className="font-mono">{info.name}</code> in
              code or markup.
            </>
          )}
        </p>
        <div className="mt-4">
          <InstallCommand />
        </div>
      </section>

      <section className="mt-14 scroll-mt-28" id="code">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Code</h2>
            <p className="mt-3 max-w-3xl text-base leading-7 text-muted-foreground text-pretty">
              {recipe
                ? `Play ${info.label} from code with the async playSound helper. Recipe sounds do not use data-resound.`
                : `Play ${info.label} from code, or bind it to your markup.`}
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-6">
          <div>
            <p className="mb-2.5 text-sm font-medium text-foreground">Play from code</p>
            <CodeBlock title="play.ts" code={usage} language="tsx" fit />
          </div>
          <div>
            <p className="mb-2.5 text-sm font-medium text-foreground">{recipe ? "Call from a button" : "Bind to markup"}</p>
            <CodeBlock title={recipe ? "Button.tsx" : "Button.html"} code={markup} language={recipe ? "tsx" : "html"} fit />
          </div>
        </div>
      </section>

      <section className="mt-14 scroll-mt-28" id="options">
        <h2 className="text-2xl font-semibold tracking-tight">Props and options</h2>
        <p className="mt-3 max-w-3xl text-base leading-7 text-muted-foreground text-pretty">
          {recipe
            ? "Every option below works in the playground above and in playSound, except seed. Recipe sounds do not use data attributes on markup; call playSound from an event handler."
            : "Every option below works in the playground above. The same values are available as data attributes on markup."}
        </p>

        <DocTable
          className="mt-6"
          head={["Option", "Type", "Default", "Description"]}
          rows={options.map((option) => [option.name, option.type, option.default, option.description])}
        />

        <h3 className="mt-10 text-xl font-semibold tracking-tight">Data attributes</h3>
        {recipe ? (
          <p className="mt-3 max-w-3xl text-base leading-7 text-muted-foreground text-pretty">
            Recipe sounds do not respond to <code className="font-mono">data-resound</code>. Use{" "}
            <code className="font-mono">onClick</code> with <code className="font-mono">playSound</code> instead.
            The attributes work with the library sounds and semantic cues.
          </p>
        ) : (
          <DocTable
            className="mt-4"
            head={["Attribute", "Meaning"]}
            rows={DATA_ATTRIBUTES.map((attr) => [attr.name, attr.description])}
          />
        )}
      </section>

      {related.length > 0 && (
        <section className="mt-14 scroll-mt-28" id="related">
          <div className="mb-4 flex items-baseline justify-between gap-4">
            <h2 className="text-2xl font-semibold tracking-tight">Related sounds</h2>
            <span className="text-sm text-muted-foreground">More in {info.category}</span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <SoundCard key={item.name} sound={item} />
            ))}
          </div>
        </section>
      )}

      <DocPager
        previous={previous ? { title: previous.label, href: `/sounds/${previous.name}` } : null}
        next={next ? { title: next.label, href: `/sounds/${next.name}` } : null}
      />

      <div className="mt-6 flex justify-center">
        <Link
          href="/sounds"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <Sparkles className="size-4" />
          All {RESOUND_SOUNDS.length} sounds
        </Link>
      </div>
        </div>
      </article>
    </div>
  );
}
