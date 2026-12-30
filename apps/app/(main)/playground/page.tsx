import type { Metadata } from "next";
import { SoundDesigner } from "@/components/sound-designer";

export const metadata: Metadata = {
  title: "Sound Designer Playground - Resound",
  description:
    "Stack tone, FM, noise, and struck layers, shape envelopes and effects, preview live, export WAV, and copy generated defineCue() TypeScript code.",
};

export default function PlaygroundPage() {
  return (
    <div className="mx-auto w-full max-w-[1440px] px-4 pt-8 pb-20 sm:px-8 lg:px-12">
      <header className="max-w-3xl border-b pb-8">
        <h1 className="text-4xl leading-[1.05] font-semibold tracking-tight md:text-5xl">
          Sound Designer
        </h1>
        <p className="mt-4 text-base leading-relaxed text-foreground/70 text-pretty sm:text-lg">
          Stack <code className="font-mono text-sm">tone</code>, <code className="font-mono text-sm">fm</code>,{" "}
          <code className="font-mono text-sm">noise</code>, and <code className="font-mono text-sm">struck</code>{" "}
          layers, shape envelopes and effects, preview live, and export{" "}
          <code className="font-mono text-sm">defineCue(...)</code> or <code className="font-mono text-sm">.wav</code>.
        </p>
      </header>

      <div className="mt-10">
        <SoundDesigner />
      </div>
    </div>
  );
}
