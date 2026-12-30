import { describe, expect, it } from "vitest";
import { soundNames, sounds } from "../packages/resound/src/index.js";
import { LUMEN_SOUND_PRESETS } from "../packages/resound/src/sounds/lumen-data.js";
import { EXTRA_SOUNDS } from "../packages/sound-data/src/catalog.js";

const EXPECTED_TOTAL = 444;

describe("sound catalog integrity", () => {
	it("has unique names and unique recipes across all 444 sounds", () => {
		const lumenSettings = new Map(
			LUMEN_SOUND_PRESETS.map(({ id, settings }) => [
				`lumen${id.charAt(0).toUpperCase()}${id.slice(1)}`,
				JSON.stringify(settings),
			]),
		);

		const allNames = [...soundNames, ...EXTRA_SOUNDS.map((sound) => sound.name)];
		expect(allNames).toHaveLength(EXPECTED_TOTAL);
		expect(new Set(allNames).size).toBe(EXPECTED_TOTAL);

		const signatures = new Map<string, string>();
		for (const name of soundNames) {
			const cue = (sounds as Record<string, unknown>)[name];
			expect(cue, `missing cue definition for ${name}`).toBeDefined();
			const sig = lumenSettings.get(name) ?? JSON.stringify(cue);
			expect(signatures.has(sig), `duplicate recipe for ${name} (matches ${signatures.get(sig)})`).toBe(false);
			signatures.set(sig, name);
		}

		for (const sound of EXTRA_SOUNDS) {
			expect(sound.recipe, `missing recipe for ${sound.name}`).toBeDefined();
			const sig = JSON.stringify(sound.recipe);
			expect(signatures.has(sig), `duplicate recipe for ${sound.name} (matches ${signatures.get(sig)})`).toBe(false);
			signatures.set(sig, sound.name);
		}
	});
});
