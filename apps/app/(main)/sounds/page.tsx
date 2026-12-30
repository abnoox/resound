import type { Metadata } from "next";
import { SoundsExplorer } from "@/components/sounds-explorer";
import { RESOUND_CATEGORIES, RESOUND_SOUND_COUNT, categorySlug, soundInfo } from "@/lib/resound";

export const metadata: Metadata = {
  title: "Sounds - Resound",
  description: `Browse all ${RESOUND_SOUND_COUNT} sounds in the Resound library by category. Press play on any sound or open its page for code, install, options and a playground.`,
};

export default function SoundsPage() {
  const categories = RESOUND_CATEGORIES.map((category) => ({
    name: category.name,
    slug: categorySlug(category.name),
    sounds: category.sounds.map(soundInfo),
  }));

  return (
    <div className="mx-auto w-full max-w-[1440px] px-4 pt-8 pb-20 sm:px-8 lg:px-12">
      <header className="max-w-3xl border-b pb-8">
        <h1 className="text-4xl leading-[1.05] font-semibold tracking-tight md:text-5xl">All sounds</h1>
        <p className="mt-4 text-base leading-relaxed text-foreground/70 text-pretty sm:text-lg">
          {RESOUND_SOUND_COUNT} layered sounds in {categories.length} categories. Press play on any
          card to hear it, or open a sound for its playground, code, install command and options.
        </p>
      </header>

      <div className="mt-10">
        <SoundsExplorer categories={categories} />
      </div>
    </div>
  );
}
