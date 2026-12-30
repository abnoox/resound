import type { Metadata } from "next";
import { HomeCta } from "@/components/home-cta";
import { HomeHero } from "@/components/home-hero";
import { HomeLibrary } from "@/components/home-library";
import { HomeFaq } from "@/components/home-sections";
import { HomeAnatomy, HomeCustomize, HomeFlow } from "@/components/home-story";
import {
  RESOUND_CATEGORIES,
  RESOUND_CUES,
  RESOUND_SOUND_COUNT,
  RESOUND_THEME_COUNT,
  RESOUND_THEMES,
  soundInfo,
} from "@/lib/resound";

const title = "Resound - Layered interaction sounds for the web";
const description = `${RESOUND_SOUND_COUNT} layered sounds and ${RESOUND_THEME_COUNT} themes for buttons, forms, notifications and AI states. Synthesized live with Web Audio. No audio files, zero runtime dependencies.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://resound.ana.sh/" },
  openGraph: { type: "website", title, description },
  twitter: { card: "summary_large_image", title, description },
};

const FAQS = [
  {
    q: "What is Resound?",
    a: "Resound is a small library of layered interaction sounds for the web. Each sound is synthesized live with Web Audio from tones, FM voices, filtered noise and struck objects. There are no audio files and no runtime dependencies.",
  },
  {
    q: "How do I install a sound?",
    a: "Run bun add @resound/resound (or npm install, pnpm add, yarn add). Import bind from @resound/resound and call it once. Add data-resound to buttons and inputs, or call play with a sound name.",
  },
  {
    q: "How many sounds and themes are built in?",
    a: `There are ${RESOUND_SOUND_COUNT} sounds in ${RESOUND_CATEGORIES.length} categories, ${RESOUND_THEME_COUNT} themes and 11 semantic cues. Every theme carries all eleven cues and they are matched by loudness.`,
  },
  {
    q: "Can I make my own sounds?",
    a: "Yes. defineCue, defineLayer, defineEffect and defineTheme use the same API as the built-in sounds. You can mix tone, fm, noise, struck and kit layers with reverb, echo and saturate effects.",
  },
  {
    q: "Which frameworks does it support?",
    a: "Resound ships adapters for React (including Next.js), Vue, Svelte, Astro and Angular, plus the data-resound binding for plain HTML. It is TypeScript-first and works in any pnpm, npm or bun monorepo.",
  },
  {
    q: "Do I need an account or a license key?",
    a: "No. Resound is MIT licensed. Install the package and use it in personal and commercial projects.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

export default function HomePage() {
  // Read every category and sound from the library, so new sounds show up here on their own.
  const featured = RESOUND_CATEGORIES.filter((category) => category.sounds.length > 0)
    .slice(0, 5)
    .map((category) => soundInfo(category.sounds[0]!));

  return (
    <div>
      <HomeHero
        sounds={RESOUND_SOUND_COUNT}
        themes={RESOUND_THEME_COUNT}
        cues={RESOUND_CUES.length}
      />

      <div className="mx-auto w-full max-w-6xl px-4 pt-16 md:px-6 md:pt-24">
        <HomeLibrary
          className="mb-20 md:mb-28"
          featured={featured}
          themes={[...RESOUND_THEMES]}
          counts={{
            sounds: RESOUND_SOUND_COUNT,
            themes: RESOUND_THEME_COUNT,
            cues: RESOUND_CUES.length,
          }}
        />

        <HomeFlow />
        <HomeAnatomy />
        <HomeCustomize />

        <div className="border-t pt-8 lg:pt-10">
          {/* The structured data is emitted from the same FAQS array the section renders. */}
          <section className="mb-8 lg:mb-12">
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
            />
            <HomeFaq
              heading="Everything about installing, theming and owning the sound."
              note="Still stuck on something specific? Open an issue on GitHub. We read all of it."
              button={{ label: "Open an issue", href: "https://github.com/1xcoder-1/resound/issues", external: true }}
              items={FAQS.map((item) => ({ question: item.q, answer: item.a }))}
            />
          </section>
        </div>
      </div>

      {/* Outside the column: the marquee behind it runs the full width of the page. */}
      <HomeCta
        heading="Give every click a sound."
        button={{ label: "Browse the sounds", href: "/sounds" }}
        marquee="Play it"
        note={`${RESOUND_SOUND_COUNT} sounds and ${RESOUND_THEME_COUNT} themes for React, Next.js, Vue, Svelte, Astro, Angular and plain HTML. Install with one command and the code is yours.`}
        footnote="MIT licensed. No audio files, no runtime dependencies."
      />
    </div>
  );
}
