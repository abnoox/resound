import { play } from "./engine.js";
import { clamp } from "./layer.js";
import type { Cue, CueName, Handle, PlayOptions } from "./types.js";

export interface RangeMapOptions {
	minOut?: number;
	maxOut?: number;
}

export interface PitchTrackerOptions extends PlayOptions {
	semitones?: readonly [number, number];
	minStep?: number;
	minIntervalMs?: number;
	panSpread?: number;
}

function normalize(value: number, min: number, max: number): number {
	if (!Number.isFinite(value) || !Number.isFinite(min) || !Number.isFinite(max))
		return 0.5;
	if (max === min) return 0.5;
	return clamp((value - min) / (max - min), 0, 1);
}

/** Maps a continuous value in [min, max] to a semitone pitch offset. */
export function pitchFor(
	value: number,
	min = 0,
	max = 1,
	options: RangeMapOptions = {},
): number {
	const minOut = options.minOut ?? -6;
	const maxOut = options.maxOut ?? 6;
	return minOut + normalize(value, min, max) * (maxOut - minOut);
}

/** Maps a continuous value in [min, max] to a stereo pan in [-1, 1]. */
export function panFor(
	value: number,
	min = 0,
	max = 1,
	options: RangeMapOptions = {},
): number {
	const minOut = clamp(options.minOut ?? -0.85, -1, 1);
	const maxOut = clamp(options.maxOut ?? 0.85, -1, 1);
	return clamp(minOut + normalize(value, min, max) * (maxOut - minOut), -1, 1);
}

/** Computes stereo pan from an element's horizontal center relative to a container or viewport. */
export function panForElement(
	element: Element,
	container?: Element | null,
	spread = 0.85,
): number {
	if (typeof window === "undefined") return 0;
	const rect = element.getBoundingClientRect();
	const center = rect.left + rect.width / 2;
	if (container) {
		const bounds = container.getBoundingClientRect();
		return panFor(center, bounds.left, bounds.right, {
			minOut: -spread,
			maxOut: spread,
		});
	}
	return panFor(center, 0, window.innerWidth || 1, {
		minOut: -spread,
		maxOut: spread,
	});
}

/** Creates a throttled pitch-tracking player for continuous UI interactions like sliders. */
export function createPitchTracker(
	cue: CueName | Cue = "tap",
	options: PitchTrackerOptions = {},
): {
	update: (
		value: number,
		min?: number,
		max?: number,
		overrides?: PlayOptions,
	) => Handle | null;
	reset: () => void;
} {
	const {
		semitones = [-6, 6],
		minStep = 0.04,
		minIntervalMs = 35,
		panSpread = 0,
		...baseOptions
	} = options;

	let lastNorm: number | null = null;
	let lastTime = 0;

	return {
		update(value, min = 0, max = 1, overrides) {
			const norm = normalize(value, min, max);
			const now =
				typeof performance !== "undefined" ? performance.now() : Date.now();
			if (
				lastNorm !== null &&
				(Math.abs(norm - lastNorm) < minStep || now - lastTime < minIntervalMs)
			) {
				return null;
			}

			lastNorm = norm;
			lastTime = now;

			const pitch = semitones[0] + norm * (semitones[1] - semitones[0]);
			const pan =
				panSpread > 0
					? clamp(-panSpread + norm * panSpread * 2, -1, 1)
					: baseOptions.pan;

			return play(cue, {
				...baseOptions,
				...overrides,
				pitch,
				...(pan !== undefined ? { pan } : {}),
			});
		},
		reset() {
			lastNorm = null;
			lastTime = 0;
		},
	};
}
