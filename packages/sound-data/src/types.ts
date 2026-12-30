import type { Recipe } from "./render-sound";

export interface RawSound {
  id: string;
  name: string;
  category: string;
  description: string;
  tags?: string;
  recipe: Recipe;
}
