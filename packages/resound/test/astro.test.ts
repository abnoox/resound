import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const played = vi.hoisted(() => [] as [unknown, Record<string, unknown>][]);

vi.mock("../src/core/engine", () => ({
	play: (cue: unknown, options: Record<string, unknown>) => {
		played.push([cue, options]);
	},
}));

const { bindAstro } = await import("../src/astro");

let cleanup: (() => void) | undefined;

beforeEach(() => {
	played.length = 0;
	document.body.innerHTML = "";
});

afterEach(() => {
	cleanup?.();
	cleanup = undefined;
});

const html = (markup: string) => {
	document.body.innerHTML = markup;
};

describe("bindAstro", () => {
	it("binds markup on first run", () => {
		html(`<button data-resound="open">Open</button>`);
		cleanup = bindAstro();
		document.querySelector("button")!.click();
		expect(played.map(([cue]) => cue)).toEqual(["open"]);
	});

	it("binds again after an Astro view transition without playing twice", () => {
		html(`<button data-resound="open">Open</button>`);
		cleanup = bindAstro();
		// Astro swaps the page body, then fires astro:page-load.
		html(`<button data-resound="success">Save</button>`);
		document.dispatchEvent(new Event("astro:page-load"));
		document.querySelector("button")!.click();
		expect(played.map(([cue]) => cue)).toEqual(["success"]);
	});

	it("skips a pass when root returns null and supports a scoped root", () => {
		html(`<div id="app"><button data-resound="notify">Ping</button></div><button data-resound="error">Out</button>`);
		let root: HTMLElement | null = document.getElementById("app");
		cleanup = bindAstro({ root: () => root });
		document.querySelectorAll("button")[0]!.click();
		document.querySelectorAll("button")[1]!.click();
		expect(played.map(([cue]) => cue)).toEqual(["notify"]);

		root = null;
		document.dispatchEvent(new Event("astro:page-load"));
		document.querySelectorAll("button")[0]!.click();
		expect(played).toHaveLength(1);
	});

	it("removes its listeners on cleanup", () => {
		html(`<button data-resound="open">Open</button>`);
		cleanup = bindAstro();
		cleanup();
		cleanup = undefined;
		document.querySelector("button")!.click();
		expect(played).toHaveLength(0);
	});

	it("cancels DOMContentLoaded if astro:page-load fires first while loading", () => {
		html(`<button data-resound="open">Open</button>`);
		const original = Object.getOwnPropertyDescriptor(document, "readyState");
		Object.defineProperty(document, "readyState", { configurable: true, get: () => "loading" });
		try {
			cleanup = bindAstro();
			document.dispatchEvent(new Event("astro:page-load"));
			document.dispatchEvent(new Event("DOMContentLoaded"));
			document.querySelector("button")!.click();
			expect(played.map(([cue]) => cue)).toEqual(["open"]);
		} finally {
			if (original) Object.defineProperty(document, "readyState", original);
			else delete (document as { readyState?: string }).readyState;
		}
	});
});
