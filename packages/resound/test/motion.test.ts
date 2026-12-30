import { beforeEach, describe, expect, it, vi } from "vitest";

const played = vi.hoisted(() => [] as [unknown, Record<string, unknown>][]);

vi.mock("../src/core/engine", () => ({
	play: vi.fn((cue: unknown, options: Record<string, unknown> = {}) => {
		played.push([cue, options]);
		return { playing: true, release: vi.fn(), stop: vi.fn() };
	}),
}));

const { createPitchTracker, panFor, panForElement, pitchFor } = await import(
	"../src/core/motion"
);

beforeEach(() => {
	played.length = 0;
});

describe("motion helpers", () => {
	it("maps continuous values to pitch and stereo pan", () => {
		expect(pitchFor(0, 0, 100)).toBe(-6);
		expect(pitchFor(50, 0, 100)).toBe(0);
		expect(pitchFor(100, 0, 100)).toBe(6);

		expect(panFor(0, 0, 10, { minOut: -1, maxOut: 1 })).toBe(-1);
		expect(panFor(5, 0, 10, { minOut: -1, maxOut: 1 })).toBe(0);
		expect(panFor(10, 0, 10, { minOut: -1, maxOut: 1 })).toBe(1);
	});

	it("computes pan from element bounding rect", () => {
		const container = document.createElement("div");
		container.getBoundingClientRect = () =>
			({ left: 0, right: 200, width: 200 }) as DOMRect;
		const item = document.createElement("button");
		item.getBoundingClientRect = () =>
			({ left: 180, right: 200, width: 20 }) as DOMRect;

		expect(panForElement(item, container, 1)).toBeCloseTo(0.9);
	});

	it("throttles pitch tracker updates", () => {
		vi.useFakeTimers();
		vi.setSystemTime(1000);
		const tracker = createPitchTracker("tap", {
			semitones: [-12, 12],
			minIntervalMs: 50,
			panSpread: 0.5,
		});

		const first = tracker.update(0, 0, 100);
		expect(first).not.toBeNull();
		expect(played[0]?.[1]).toMatchObject({ pitch: -12, pan: -0.5 });

		// Too soon -> throttled
		expect(tracker.update(50, 0, 100)).toBeNull();

		vi.advanceTimersByTime(60);
		const second = tracker.update(100, 0, 100);
		expect(second).not.toBeNull();
		expect(played[1]?.[1]).toMatchObject({ pitch: 12, pan: 0.5 });
		vi.useRealTimers();
	});
});
