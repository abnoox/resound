import { RESOUND_SOUNDS, categoryOf, soundLabel, THEMES } from "@/lib/resound";

export interface SearchSound {
  name: string;
  label: string;
  category: string;
}

export interface SearchTheme {
  name: string;
  title: string;
  description: string;
}

export interface SearchIndex {
  sounds: SearchSound[];
  themes: SearchTheme[];
}

/** A small, serializable index of the library for the header's search palette. */
export function buildSearchIndex(): SearchIndex {
  return {
    sounds: RESOUND_SOUNDS.map((name) => ({
      name,
      label: soundLabel(name),
      category: categoryOf(name),
    })),
    themes: THEMES.map((theme) => ({
      name: theme.name,
      title: theme.title,
      description: theme.description,
    })),
  };
}
