import type { ReactNode } from "react";
import { CodeBlock } from "@/components/code-block";
import { CopyForAi } from "@/components/copy-for-ai";
import { DocTable } from "@/components/doc-ui";
import { InstallCommand } from "@/components/install-command";
import { CUE_LIST, DATA_ATTRIBUTES, RESOUND_THEMES, THEMES } from "@/lib/resound";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="scroll-mt-28">
      <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
      <div className="mt-5 flex flex-col gap-5">{children}</div>
    </section>
  );
}

function Lead({ children }: { children: ReactNode }) {
  return <p className="text-base leading-7 text-muted-foreground text-pretty">{children}</p>;
}

function Rows({ rows, head }: { rows: string[][]; head: string[] }) {
  return <DocTable head={head} rows={rows} />;
}

export const AI_PROMPT = `Use the Resound sound library (@resound/resound) in this project.

Install: bun add @resound/resound
Play a library sound: import { play, sounds } from "@resound/resound"; play(sounds.softTap, { theme: "wood", emphasis: "strong" });
Play a semantic cue: import { play } from "@resound/resound"; play("notify", { theme: "wood", emphasis: "strong" });
Bind markup: import { bind } from "@resound/resound"; bind(); then <button data-resound="success">Save</button>
Lumen sounds (44 lumen* names): they are in @resound/resound and work with play, bind and data-resound like the library sounds. Recipe sounds (200 Interface and Video sounds): they are app-local, not in @resound/resound. import { playSound } from "@/lib/play-sound"; await playSound("pebble", { theme: "glass" }); seed and data-resound do not apply to them.
Frameworks: React and Next.js use @resound/resound/react ("use client" is built in); Vue uses @resound/resound/vue; Svelte uses @resound/resound/svelte; Astro uses @resound/resound/astro (call bindAstro() in a script, it re-binds on astro:page-load); Angular uses @resound/resound/angular (standalone ResoundDirective with [resound] and root-provided ResoundService).
Themes: ${RESOUND_THEMES.join(", ")}.
Cues: tap, type, select, toggle, open, close, success, warning, error, notify, loading.
Docs: /docs`;

export function DocsContent({ slug }: { slug: string }) {
  if (slug === "installation") {
    return (
      <div className="flex flex-col gap-14">
        <Section title="Install">
          <Lead>
            Run one command in your project folder. Resound has no runtime dependencies and no audio files.
          </Lead>
          <InstallCommand />
          <CodeBlock
            fit
            language="bash"
            code={`bun add @resound/resound
# or
npm install @resound/resound
pnpm add @resound/resound
yarn add @resound/resound`}
          />
        </Section>

        <Section title="Requirements">
          <Lead>
            Resound is ESM only and safe to import on the server. Sounds play in a browser with Web Audio.
            React 18+ (also Next.js), Vue 3+ and Angular 17.1+ are optional peer dependencies: they install
            only when you use that adapter. Svelte, Astro and plain HTML need nothing extra.
          </Lead>
        </Section>

        <Section title="JavaScript or TypeScript">
          <Lead>
            Both work. The same import works in <code className="font-mono text-sm">.js</code>,{" "}
            <code className="font-mono text-sm">.jsx</code>, <code className="font-mono text-sm">.ts</code> and{" "}
            <code className="font-mono text-sm">.tsx</code> files. TypeScript gets full types from the
            package. JavaScript needs no setup.
          </Lead>
          <CodeBlock
            fit
            language="jsx"
            title="src/sound.jsx"
            code={`// JavaScript (src/sound.jsx)
import { bind, play } from "@resound/resound";

bind();
play("success", { theme: "wood" });`}
          />
          <CodeBlock
            fit
            language="tsx"
            title="src/sound.tsx"
            code={`// TypeScript (src/sound.tsx)
import { bind, play, type PlayOptions } from "@resound/resound";

const options: PlayOptions = { theme: "wood", emphasis: "strong" };
bind();
play("success", options);`}
          />
        </Section>

        <Section title="TypeScript">
          <Lead>
            Types ship with the package. No extra install and no config. They work with strict mode and with{" "}
            <code className="font-mono text-sm">bundler</code> or{" "}
            <code className="font-mono text-sm">node16</code> module resolution. Each adapter has its own types
            too: <code className="font-mono text-sm">/react</code>,{" "}
            <code className="font-mono text-sm">/vue</code>, <code className="font-mono text-sm">/svelte</code>,{" "}
            <code className="font-mono text-sm">/astro</code> and{" "}
            <code className="font-mono text-sm">/angular</code>.
          </Lead>
          <CodeBlock
            fit
            language="ts"
            code={`import {
  bind,
  play,
  start,
  type CueName,
  type Handle,
  type PlayOptions,
} from "@resound/resound";

const cue: CueName = "success";
const options: PlayOptions = { theme: "wood", volume: 0.6 };
const handle: Handle = start("loading", options);

handle.release();
bind();
play(cue);`}
          />
        </Section>

        <Section title="Next.js">
          <Lead>
            Install the package in your Next.js app. The React adapter already starts with{" "}
            <code className="font-mono text-sm">&quot;use client&quot;</code>, so it works in the App Router and
            Pages Router with no extra setting.
          </Lead>
          <CodeBlock fit language="bash" code={`npm install @resound/resound`} />
          <CodeBlock
            fit
            language="tsx" title="app/providers.tsx"
            code={`// app/providers.tsx
"use client";

import { useBind } from "@resound/resound/react";

export function SoundProvider({ children }: { children: React.ReactNode }) {
  useBind();
  return <>{children}</>;
}

// app/layout.tsx (Server Component)
import { SoundProvider } from "./providers";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body><SoundProvider>{children}</SoundProvider></body>
    </html>
  );
}`}
          />
          <Lead>
            Now add <code className="font-mono text-sm">data-resound</code> to buttons and links, or call{" "}
            <code className="font-mono text-sm">play()</code> from a click handler. In a JavaScript project,
            rename the files to <code className="font-mono text-sm">.jsx</code> and remove the type annotations.
          </Lead>
        </Section>

        <Section title="React with Vite">
          <Lead>
            Call <code className="font-mono text-sm">useBind()</code> once near the top of your app. Then use{" "}
            <code className="font-mono text-sm">useSound()</code> or{" "}
            <code className="font-mono text-sm">sound()</code> in any component. The same code works in{" "}
            <code className="font-mono text-sm">.jsx</code> and <code className="font-mono text-sm">.tsx</code>{" "}
            files.
          </Lead>
          <CodeBlock fit language="bash" code={`npm install @resound/resound`} />
          <CodeBlock
            fit
            language="tsx"
            title="src/App.tsx"
            code={`// src/App.tsx
import { useBind, useHold, useSound, sound } from "@resound/resound/react";

export default function App() {
  useBind();
  const save = useSound("success");
  const busy = useHold("loading");

  return (
    <>
      <button {...sound({ cue: "tap", emphasis: "subtle" })}>Skip</button>
      <button onClick={() => save({ emphasis: "strong" })}>Save</button>
      <button onPointerDown={busy.start} onPointerUp={busy.release}>Upload</button>
    </>
  );
}`}
          />
        </Section>

        <Section title="Vue">
          <Lead>
            Use the <code className="font-mono text-sm">v-sound</code> directive on elements, or{" "}
            <code className="font-mono text-sm">useSound()</code> in a component. Works in{" "}
            <code className="font-mono text-sm">&lt;script setup&gt;</code> with JavaScript or TypeScript.
          </Lead>
          <CodeBlock fit language="bash" code={`npm install @resound/resound`} />
          <CodeBlock
            fit
            language="vue" title="App.vue"
            code={`<script setup>
import { vSound, useSound } from "@resound/resound/vue";

const play = useSound("notify");
</script>

<template>
  <button v-sound="'open'">Open</button>
  <button @click="play()">Notify</button>
</template>`}
          />
        </Section>

        <Section title="Svelte">
          <Lead>
            Use the <code className="font-mono text-sm">sound</code> and{" "}
            <code className="font-mono text-sm">hold</code> actions. Works in Svelte with JavaScript or
            TypeScript.
          </Lead>
          <CodeBlock fit language="bash" code={`npm install @resound/resound`} />
          <CodeBlock
            fit
            language="svelte"
            title="Button.svelte"
            code={`<script>
  import { sound, hold } from "@resound/resound/svelte";
</script>

<button use:sound={"tap"}>Save</button>
<button use:hold={"loading"}>Hold me</button>`}
          />
        </Section>

        <Section title="Astro">
          <Lead>
            Add one script to your layout. <code className="font-mono text-sm">bindAstro()</code> binds the page
            and binds again after every view transition. It does nothing during server render. Inside React, Vue
            or Svelte islands, use that adapter instead.
          </Lead>
          <CodeBlock fit language="bash" code={`npm install @resound/resound`} />
          <CodeBlock
            fit
            language="astro"
            title="src/layouts/Layout.astro"
            code={`---
// src/layouts/Layout.astro
---
<slot />

<script>
  import { bindAstro } from "@resound/resound/astro";
  bindAstro();
</script>

<!-- src/pages/index.astro -->
<button data-resound="open">Show details</button>`}
          />
        </Section>

        <Section title="Angular">
          <Lead>
            Needs Angular 17.1 or newer. Add the standalone{" "}
            <code className="font-mono text-sm">ResoundDirective</code> to a component's{" "}
            <code className="font-mono text-sm">imports</code>, or inject{" "}
            <code className="font-mono text-sm">ResoundService</code> to play from code.
          </Lead>
          <CodeBlock fit language="bash" code={`npm install @resound/resound`} />
          <CodeBlock
            fit
            language="ts" title="save.component.ts"
            code={`import { Component, inject } from "@angular/core";
import { ResoundDirective, ResoundService } from "@resound/resound/angular";

@Component({
  selector: "app-save",
  standalone: true,
  imports: [ResoundDirective],
  template: \`
    <button resound>Save</button>
    <button [resound]="'success'" (click)="save()">Save</button>
  \`,
})
export class SaveComponent {
  private readonly resound = inject(ResoundService);

  save() {
    this.resound.play("success", { emphasis: "strong" });
  }
}`}
          />
        </Section>

        <Section title="Plain HTML">
          <Lead>
            Add <code className="font-mono text-sm">data-resound</code> to elements, then call{" "}
            <code className="font-mono text-sm">bind()</code> once. Works in any page, with a script tag or a
            bundler.
          </Lead>
          <CodeBlock
            fit
            language="html"
            code={`<button data-resound>Save</button>
<input data-resound placeholder="Search" />
<button data-resound="open">Show details</button>

<script type="module">
  import { bind } from "@resound/resound";
  bind();
</script>`}
          />
        </Section>

        <Section title="pnpm monorepo">
          <Lead>
            Add Resound to the app or shared UI package that owns your components. pnpm links it to that package
            only. Resound has no runtime dependencies, and React, Vue and Angular are optional peers, so nothing
            extra is installed.
          </Lead>
          <CodeBlock
            fit
            language="bash" title="pnpm-workspace.yaml"
            code={`# pnpm-workspace.yaml
packages:
  - "apps/*"
  - "packages/*"

# Add to one app
pnpm add @resound/resound --filter web

# Or add to a shared UI package
pnpm add @resound/resound --filter @acme/ui`}
          />
          <Lead>
            Import the same paths in every package:{" "}
            <code className="font-mono text-sm">@resound/resound</code>,{" "}
            <code className="font-mono text-sm">@resound/resound/react</code>, and so on. In a Next.js monorepo,
            put the <code className="font-mono text-sm">&quot;use client&quot;</code> provider in the app that
            uses it.
          </Lead>
        </Section>

        <Section title="What you get">
          <Rows
            head={["Path", "What it holds"]}
            rows={[
              ["@resound/resound", "play, start, bind, setTheme, setVolume, renderToBuffer and more"],
              ["@resound/resound/themes", "glass, wood, synth, minimal, soft, arcade, mechanical, organic, dreamy, scifi"],
              ["@resound/resound/layers", "tone, fm, noise, struck and the kit: knock, tick, click, air, thud"],
              ["@resound/resound/effects", "reverb, room, hall, echo and saturate"],
              ["@resound/resound/react", "useBind, useSound, useHold, useTheme and sound(); carries \"use client\" for Next.js"],
              ["@resound/resound/vue", "vSound directive and useSound"],
              ["@resound/resound/svelte", "sound and hold actions"],
              ["@resound/resound/astro", "bindAstro() for Astro pages and view transitions"],
              ["@resound/resound/angular", "ResoundDirective ([resound]) and ResoundService"],
            ]}
          />
        </Section>

        <Section title="Next">
          <Lead>Continue with Quick start, or open the sound library and play a few sounds in the browser.</Lead>
          <div className="flex flex-wrap gap-3">
            <a href="/docs" className="text-sm font-medium underline underline-offset-4">Quick start</a>
            <a href="/sounds" className="text-sm font-medium underline underline-offset-4">Browse sounds</a>
            <a href="/themes" className="text-sm font-medium underline underline-offset-4">Themes</a>
          </div>
        </Section>
      </div>
    );
  }

  if (slug === "cues") {
    return (
      <div className="flex flex-col gap-14">
        <Section title="Cues">
          <Lead>
            Every theme carries all eleven cues. They are matched by measured loudness, so switching
            themes changes the material of the sound, not its volume.
          </Lead>
          <Rows head={["Cue", "Used for"]} rows={CUE_LIST.map((cue) => [cue.name, cue.description])} />
        </Section>

        <Section title="Emphasis">
          <Lead>
            Emphasis rearranges a cue rather than just turning it up. <code className="font-mono text-sm">subtle</code> drops
            ornament layers and <code className="font-mono text-sm">strong</code> adds a layer only it plays.
          </Lead>
          <CodeBlock
            fit
            language="ts"
            code={`import { play } from "@resound/resound";

play("success", { emphasis: "subtle" });
play("success", { emphasis: "normal" });
play("success", { emphasis: "strong" });

// Or in markup
// <button data-resound="success" data-resound-emphasis="strong">Save</button>`}
          />
        </Section>

        <Section title="Held sounds">
          <Lead>
            Envelopes have a real sustain stage, so a cue can ring while something is happening.
            <code className="mx-1 font-mono text-sm">start()</code> returns a handle with release and stop.
          </Lead>
          <CodeBlock
            fit
            language="ts" title="upload.ts"
            code={`import { start } from "@resound/resound";

const busy = start("loading");
await upload();
busy.release();`}
          />
        </Section>
      </div>
    );
  }

  if (slug === "themes") {
    return (
      <div className="flex flex-col gap-14">
        <Section title="Themes">
          <Lead>
            A theme decides the material and the room of every cue. All themes are matched by loudness
            and registered on import, so their names work directly in code and in markup.
          </Lead>
          <Rows head={["Theme", "Character"]} rows={THEMES.map((theme) => [theme.name, theme.description])} />
        </Section>

        <Section title="Switch themes">
          <CodeBlock
            fit
            language="ts"
            code={`import { setTheme, play, sounds } from "@resound/resound";
import { wood, synth } from "@resound/resound/themes";

setTheme("wood");
play("tap", { theme: "synth" });
play(sounds.woodTap, { theme: wood });

// Or scope a theme to part of the page
// <div data-resound-theme="wood"> ... </div>`}
          />
        </Section>

        <Section title="Make your own">
          <CodeBlock
            fit
            language="ts" title="theme.ts"
            code={`import { defineCue, defineTheme, glass, play, setTheme } from "@resound/resound";
import { fm, noise, struck } from "@resound/resound/layers";
import { hall } from "@resound/resound/effects";

const bell = defineCue({
  effects: [hall({ mix: 0.3 })],
  layers: [
    fm({ frequency: 660, ratio: 3.5, index: 3.5, indexTo: 0.2, decay: 1.6, peak: 0.06 }),
    struck({ frequency: 1320, material: "bell", decay: 1.4, peak: 0.04 }),
    noise({ type: "highpass", frequency: 6000, decay: 0.01, peak: 0.08 }),
  ],
});

play(bell);
setTheme(defineTheme({ name: "mine", extends: glass, cues: { notify: bell } }));`}
          />
        </Section>
      </div>
    );
  }

  if (slug === "layers") {
    return (
      <div className="flex flex-col gap-14">
        <Section title="Layers">
          <Lead>
            A cue is a stack of layers. Each layer has its own envelope, filter, modulation and pan.
            Every layer accepts attack, decay, sustain, release, hold, peak, offset, pan and from
            (the lowest emphasis it plays at).
          </Lead>
          <Rows
            head={["Import", "Layer"]}
            rows={[
              ["@resound/resound/layers/tone", "An oscillator with glide, detune, vibrato, tremolo and an optional filter."],
              ["@resound/resound/layers/fm", "A two-operator FM voice whose index can decay, for bells, plucks and metallic hits."],
              ["@resound/resound/layers/noise", "White, pink or brown noise through a sweepable filter."],
              ["@resound/resound/layers/struck", "A struck object built from its modes: glass, marimba, bell, metal, wood."],
              ["@resound/resound/layers/kit", "knock, tick, click, air, thud: small building blocks for UI sounds."],
            ]}
          />
        </Section>

        <Section title="Example">
          <CodeBlock
            fit
            language="ts"
            code={`import { defineCue, play } from "@resound/resound";
import { fm, noise, struck } from "@resound/resound/layers";

const bell = defineCue({
  gain: 1.1,
  layers: [
    fm({ frequency: 880, ratio: 2, index: 2.5, indexTo: 0.1, decay: 0.8, peak: 0.08 }),
    struck({ frequency: 1320, material: "bell", decay: 0.9, peak: 0.05 }),
    noise({ type: "highpass", frequency: 6200, decay: 0.012, peak: 0.06 }),
  ],
});

play(bell);`}
          />
        </Section>
      </div>
    );
  }

  if (slug === "effects") {
    return (
      <div className="flex flex-col gap-14">
        <Section title="Effects">
          <Lead>
            Effects add space or colour to a cue or a theme. Send effects run in their own graph per
            play, so stopping a sound silences its wet tail too.
          </Lead>
          <Rows
            head={["Import", "Effect"]}
            rows={[
              ["@resound/resound/effects/reverb", "reverb, room, hall: a generated stereo impulse with damping."],
              ["@resound/resound/effects/echo", "echo: a ping-pong delay with a filtered feedback loop."],
              ["@resound/resound/effects/saturate", "saturate: tanh drive with a tone control."],
            ]}
          />
        </Section>

        <Section title="Example">
          <CodeBlock
            fit
            language="ts"
            code={`import { defineCue, play } from "@resound/resound";
import { hall, echo, saturate } from "@resound/resound/effects";
import { tone } from "@resound/resound/layers";

const call = defineCue({
  effects: [hall({ mix: 0.25 }), echo({ time: 0.14, feedback: 0.3, mix: 0.15 })],
  layers: [tone({ frequency: 660, decay: 0.3, peak: 0.12, glideTo: 990 })],
});

play(call);`}
          />
        </Section>
      </div>
    );
  }

  if (slug === "frameworks") {
    return (
      <div className="flex flex-col gap-14">
        <Section title="React">
          <CodeBlock
            fit
            language="tsx"
            code={`import { useBind, useHold, useSound, sound } from "@resound/resound/react";

export function SaveButton() {
  useBind();
  const save = useSound("success");
  const busy = useHold("loading");

  return (
    <>
      <button {...sound({ cue: "tap", emphasis: "subtle" })}>Skip</button>
      <button onClick={() => save({ emphasis: "strong" })}>Save</button>
      <button onPointerDown={busy.start} onPointerUp={busy.release}>Upload</button>
    </>
  );
}`}
          />
        </Section>

        <Section title="Next.js">
          <Lead>
            The React adapter ships with the <code className="font-mono text-sm">"use client"</code> directive, so hooks
            and <code className="font-mono text-sm">sound()</code> work in App Router and Pages Router alike. Mount
            <code className="mx-1 font-mono text-sm">useBind()</code> once and keep the rest in client components.
          </Lead>
          <CodeBlock
            fit
            language="tsx" title="app/providers.tsx"
            code={`// app/providers.tsx
"use client";

import { useBind } from "@resound/resound/react";

export function SoundProvider({ children }: { children: React.ReactNode }) {
  useBind();
  return <>{children}</>;
}

// app/layout.tsx (Server Component)
import { SoundProvider } from "./providers";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body><SoundProvider>{children}</SoundProvider></body>
    </html>
  );
}`}
          />
        </Section>

        <Section title="Vue">
          <CodeBlock
            fit
            language="vue"
            title="App.vue"
            code={`<script setup>
import { vSound, useSound } from "@resound/resound/vue";
const play = useSound("notify");
</script>

<template>
  <button v-sound="'open'">Open</button>
  <button @click="play()">Notify</button>
</template>`}
          />
        </Section>

        <Section title="Svelte">
          <CodeBlock
            fit
            language="svelte" title="Button.svelte"
            code={`<script>
  import { sound, hold } from "@resound/resound/svelte";
</script>

<button use:sound={"tap"}>Save</button>
<button use:hold={"loading"}>Hold me</button>`}
          />
        </Section>

        <Section title="Astro">
          <Lead>
            Call <code className="font-mono text-sm">bindAstro()</code> once in your layout script. It binds the current
            page and binds again after every Astro view transition (
            <code className="font-mono text-sm">astro:page-load</code>), so swapped markup keeps its sounds. It is a
            no-op during SSR and returns a cleanup function. Inside React, Vue or Svelte islands, use that adapter
            instead.
          </Lead>
          <CodeBlock
            fit
            language="astro"
            code={`---
// src/layouts/Layout.astro
---
<slot />

<script>
  import { bindAstro } from "@resound/resound/astro";
  bindAstro();
</script>

<!-- src/pages/index.astro -->
<button data-resound="open">Show details</button>
<input data-resound placeholder="Search" />`}
          />
        </Section>

        <Section title="Angular">
          <Lead>
            Import the standalone <code className="font-mono text-sm">ResoundDirective</code> into any standalone
            component. Use an empty attribute for the element&apos;s default cue, or bind a cue name or options object.
            <code className="mx-1 font-mono text-sm">ResoundService</code> is root-provided for calls from code.
          </Lead>
          <CodeBlock
            fit
            language="ts" title="save.component.ts"
            code={`import { Component, inject } from "@angular/core";
import { ResoundDirective, ResoundService } from "@resound/resound/angular";

@Component({
  selector: "app-save",
  standalone: true,
  imports: [ResoundDirective],
  template: \`
    <button resound>Save</button>
    <button [resound]="'success'" (click)="save()">Save</button>
    <button [resound]="{ cue: 'open', emphasis: 'strong' }">Open</button>
    <input resound placeholder="Search" />
  \`,
})
export class SaveComponent {
  private readonly resound = inject(ResoundService);
  save() {
    this.resound.play("success", { emphasis: "strong" });
  }
}`}
          />
        </Section>

        <Section title="Plain HTML">
          <CodeBlock
            fit
            language="html"
            code={`<button data-resound>Save</button>
<input data-resound placeholder="Search" />
<select data-resound></select>
<button data-resound="open">Show details</button>

<script type="module">
  import { bind } from "@resound/resound";
  bind();
</script>`}
          />
        </Section>

        <Section title="TypeScript">
          <Lead>
            Every entry point ships its own types. Cue names, options and handles are exported from the package root, so
            strict projects and both <code className="font-mono text-sm">bundler</code> and{" "}
            <code className="font-mono text-sm">node16</code> module resolution work without extra setup.
          </Lead>
          <CodeBlock
            fit
            language="ts" title="types.ts"
            code={`import { play, start, type CueName, type Handle, type PlayOptions } from "@resound/resound";

const cue: CueName = "success";
const options: PlayOptions = { theme: "wood", emphasis: "strong", volume: 0.6 };
const handle: Handle = start(cue, options);

handle.release();
play(cue, { emphasis: "subtle" });`}
          />
        </Section>

        <Section title="pnpm monorepos">
          <Lead>
            Resound has no runtime dependencies, and React, Vue and Angular are optional peers, so pnpm installs it once
            and links it into every app or shared UI package that asks for it. Put it in the package that owns your
            components and import the same entry points everywhere.
          </Lead>
          <CodeBlock
            fit
            language="bash" title="pnpm-workspace.yaml"
            code={`# pnpm-workspace.yaml
packages:
  - "apps/*"
  - "packages/*"

# add it to one app, or to a shared UI package
pnpm add @resound/resound --filter web
pnpm add @resound/resound --filter @acme/ui`}
          />
        </Section>
      </div>
    );
  }

  if (slug === "settings") {
    return (
      <div className="flex flex-col gap-14">
        <Section title="Settings">
          <Lead>
            Resound persists nothing. Your app owns the controls and calls these functions.
          </Lead>
          <Rows
            head={["Function", "What it does"]}
            rows={[
              ["setVolume(0-1)", "Sets the master volume. 0.5 is half as loud."],
              ["setEnabled(boolean)", "Turns all playback on or off."],
              ["unlock()", "Call it in the click that turns sound on."],
              ["stopAll()", "Stops every playing cue and its wet tail."],
              ["setTheme(name | theme)", "Sets the active theme for cues without a theme option."],
              ["renderToBuffer(cue, options)", "Renders a cue into an AudioBuffer for previews or tests."],
            ]}
          />
        </Section>

        <Section title="Example">
          <CodeBlock
            fit
            language="ts" title="settings.ts"
            code={`import { setEnabled, setVolume, stopAll, unlock } from "@resound/resound";

setVolume(0.7);
setEnabled(true);

// In the click that turns sound on
unlock();`}
          />
        </Section>

        <Section title="Behaviour">
          <Rows
            head={["Topic", "Detail"]}
            rows={[
              ["Audio context", "One lazy AudioContext, suspended when idle and resumed on the next cue."],
              ["Repeats", "A cue played again releases its previous voice, unless retrigger is stack."],
              ["Voices", "A global cap of 32 voices steals the oldest."],
              ["Variation", "Frequent cues vary pitch and force a little on every play."],
              ["Output", "Subsonic cut, gentle compressor and soft clipper, then master volume."],
            ]}
          />
        </Section>
      </div>
    );
  }

  if (slug === "ai-agents") {
    return (
      <div className="flex flex-col gap-14">
        <Section title="AI & agents">
          <Lead>
            Copy a prompt and paste it into your coding agent. The agent gets the install command,
            the API, the themes and the cues it needs to wire Resound into your project.
          </Lead>
          <CopyForAi prompt={AI_PROMPT} variant="default" className="self-start" />
          <CodeBlock fit language="md" code={AI_PROMPT} />
        </Section>

        <Section title="What the agent can do">
          <Rows
            head={["Task", "Prompt"]}
            rows={[
              ["Bind markup", "Add Resound to every button. Use data-resound cues and the wood theme."],
              ["Play from code", "Play a success sound after the form saves, with emphasis strong."],
              ["Held sounds", "Start a loading sound while the upload runs and release it when done."],
              ["Custom cue", "Define a custom notify cue from FM and struck layers with hall reverb."],
            ]}
          />
        </Section>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-14">
      <Section title="Quick start">
        <Lead>Install the package, bind your markup and play your first sound.</Lead>
        <InstallCommand />
      </Section>

      <Section title="1. Add the attribute">
        <Lead>
          Add <code className="font-mono text-sm">data-resound</code> to buttons, links, inputs, selects and
          checkboxes. <code className="font-mono text-sm">bind()</code> picks the event from the element.
        </Lead>
        <CodeBlock
          fit
          language="html"
          code={`<button data-resound>Save</button>
<input data-resound placeholder="Search" />
<select data-resound>
  <option>One</option>
</select>
<button data-resound="open">Show details</button>`}
        />
      </Section>

      <Section title="2. Bind it">
        <CodeBlock
          fit
          language="ts"
          code={`import { bind, play } from "@resound/resound";

bind();

// Or play a semantic cue directly from code
play("success", { emphasis: "strong" });`}
        />
      </Section>

      <Section title="3. Play a library sound">
        <Lead>
          The <code className="font-mono text-sm">@resound/resound</code> package exports its 244 library sounds on
          the <code className="font-mono text-sm">sounds</code> object. Pass a sound to{" "}
          <code className="font-mono text-sm">play()</code> to use theme, emphasis, pitch, volume, pan, delay,
          stretch and seed.
        </Lead>
        <CodeBlock
          fit
          language="ts" title="play.ts"
          code={`import { play, sounds } from "@resound/resound";

play(sounds.softTap, { theme: "wood", emphasis: "strong" });
play(sounds.successChime, { theme: "dreamy", pitch: 2 });`}
        />
      </Section>

      <Section title="Recipe sounds (Interface and Video)">
        <Lead>
          The other 200 sounds (the Interface 100 and Video 100 categories) are recipe sounds. They are not on
          the <code className="font-mono text-sm">sounds</code> object. They live in this app and play through the
          async <code className="font-mono text-sm">playSound</code> helper in{" "}
          <code className="font-mono text-sm">apps/lib/play-sound.ts</code> (import{" "}
          <code className="font-mono text-sm">@/lib/play-sound</code>). It renders the recipe with Web Audio and
          returns a promise.
        </Lead>
        <CodeBlock
          fit
          language="ts"
          code={`import { playSound } from "@/lib/play-sound";

// Play a recipe sound from an event handler
await playSound("pebble", { theme: "dreamy", pitch: 2, stretch: 1.2 });

// Options that work: emphasis, theme, pitch, volume, pan, delay, stretch
await playSound("lensPull", { theme: "wood", emphasis: "strong", volume: 0.8 });`}
        />
        <Lead>
          Recipe sounds do not use <code className="font-mono text-sm">seed</code> or{" "}
          <code className="font-mono text-sm">data-resound</code>. Call{" "}
          <code className="font-mono text-sm">playSound</code> from a click handler or event handler instead.
          To use recipe sounds in another project, copy <code className="font-mono text-sm">apps/lib/play-sound.ts</code>{" "}
          and <code className="font-mono text-sm">packages/sound-data/</code> with the Resound package.
        </Lead>
      </Section>

      <Section title="Attributes">
        <Rows head={["Attribute", "Meaning"]} rows={DATA_ATTRIBUTES.map((attr) => [attr.name, attr.description])} />
      </Section>

      <Section title="Cues">
        <Rows head={["Cue", "Used for"]} rows={CUE_LIST.map((cue) => [cue.name, cue.description])} />
      </Section>

      <Section title="Next steps">
        <ul className="flex list-disc flex-col gap-2 pl-5 text-base text-muted-foreground">
          <li>
            <a href="/sounds" className="font-medium text-foreground underline underline-offset-4">Browse all sounds</a> and open a sound page with its playground.
          </li>
          <li>
            <a href="/themes" className="font-medium text-foreground underline underline-offset-4">Try the {THEMES.length} themes</a> and listen to the same sound in different materials.
          </li>
          <li>
            <a href="/docs/cues" className="font-medium text-foreground underline underline-offset-4">Read about cues and emphasis</a>.
          </li>
        </ul>
      </Section>

      <Section title="Quick reference">
        <Rows
          head={["API", "What it does"]}
          rows={[
            ["play(cue, options)", "Plays a cue or a custom cue with emphasis, theme, pitch, volume, pan, delay and stretch."],
            ["start(cue, options)", "Starts a held cue and returns a handle with release() and stop()."],
            ["bind(root?)", "Binds every [data-resound] element on the page or inside root."],
            ["setTheme(name)", "Sets the active theme by name."],
            ["renderToBuffer(cue, options)", "Renders a cue into an AudioBuffer."],
            ["playSound(name, options)", "App helper for the 200 recipe sounds. Async. Works with theme, emphasis, pitch, volume, pan, delay and stretch. Not in @resound/resound."],
          ]}
        />
      </Section>
    </div>
  );
}
