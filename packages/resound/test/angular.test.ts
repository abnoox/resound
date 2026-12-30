import { beforeEach, describe, expect, it, vi } from "vitest";

const calls = vi.hoisted(() => ({
	played: [] as [unknown, Record<string, unknown> | undefined][],
	volume: [] as number[],
	enabled: [] as boolean[],
	stopped: 0,
}));

vi.mock("../src/core/engine", () => ({
	play: (cue: unknown, options?: Record<string, unknown>) => {
		calls.played.push([cue, options]);
		return { release() {}, stop() {} };
	},
	start: () => ({ release() {}, stop() {} }),
	stopAll: () => {
		calls.stopped++;
	},
	setEnabled: (value: boolean) => {
		calls.enabled.push(value);
	},
	setVolume: (value: number) => {
		calls.volume.push(value);
	},
	unlock: async () => true,
}));

const { ResoundService } = await import("../src/angular");

beforeEach(() => {
	calls.played.length = 0;
	calls.volume.length = 0;
	calls.enabled.length = 0;
	calls.stopped = 0;
});

describe("ResoundService", () => {
	it("plays cues with options through the engine", () => {
		const service = new ResoundService();
		service.play("success", { theme: "wood", emphasis: "strong" });
		expect(calls.played).toEqual([["success", { theme: "wood", emphasis: "strong" }]]);
	});

	it("forwards settings and playback controls", async () => {
		const service = new ResoundService();
		service.setVolume(0.4);
		service.setEnabled(false);
		service.stopAll();
		await expect(service.unlock()).resolves.toBe(true);
		expect(calls.volume).toEqual([0.4]);
		expect(calls.enabled).toEqual([false]);
		expect(calls.stopped).toBe(1);
	});
});
