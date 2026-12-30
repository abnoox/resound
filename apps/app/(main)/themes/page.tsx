import type { Metadata } from "next";
import { CodeBlock } from "@/components/code-block";
import { ThemeGallery } from "@/components/theme-gallery";
import { RESOUND_THEME_COUNT, THEMES } from "@/lib/resound";

export const metadata: Metadata = {
  title: "Themes - Resound",
  description: `Listen to the ${RESOUND_THEME_COUNT} built-in Resound themes. Every theme carries all eleven cues and is matched by loudness.`,
};

export default function ThemesPage() {
  return (
    <div className="mx-auto w-full max-w-[1440px] px-4 pt-8 pb-20 sm:px-8 lg:px-12">
      <header className="max-w-3xl border-b pb-8">
        <h1 className="text-4xl leading-[1.05] font-semibold tracking-tight md:text-5xl">Themes</h1>
        <p className="mt-4 text-base leading-relaxed text-foreground/70 text-pretty sm:text-lg">
          {RESOUND_THEME_COUNT} themes, matched by loudness. Switching a theme changes the material
          and space of every cue, not its volume. Press any cue to hear that theme.
        </p>
      </header>

      <div className="mt-10">
        <ThemeGallery themes={THEMES} />
      </div>

      <section className="mt-14 scroll-mt-28">
        <h2 className="text-2xl font-semibold tracking-tight">Use a theme</h2>
        <div className="mt-5">
          <CodeBlock
            fit
            title="theme.ts"
            language="ts"
            code={`import { setTheme, play } from "@resound/resound";

setTheme("wood");
play("success", { theme: "synth" });

// Or scope a theme to part of the page
// <div data-resound-theme="wood"> ... </div>`}
          />
        </div>
      </section>
    </div>
  );
}
