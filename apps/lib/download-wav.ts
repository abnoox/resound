"use client";

import { encodeWav, renderToBuffer, type Cue, type CueName, type RenderOptions } from "@resound/resound";

/** Renders a cue or cue name offline and triggers a browser .wav file download. */
export async function downloadCueWav(
  cue: CueName | Cue,
  filename: string,
  options: RenderOptions = {},
): Promise<void> {
  const buffer = await renderToBuffer(cue, options);
  const blob = encodeWav(buffer);
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename.endsWith(".wav") ? filename : `${filename}.wav`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
