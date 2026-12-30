import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const handles = vi.hoisted(() => [] as { release: ReturnType<typeof vi.fn> }[]);

vi.mock("../src/core/engine", () => ({
	play: vi.fn(() => ({ release: vi.fn(), stop: vi.fn() })),
	start: vi.fn(() => {
		const handle = { release: vi.fn(), stop: vi.fn() };
		handles.push(handle);
		return handle;
	}),
}));

const { getTheme, setTheme } = await import("../src/core/registry");
const { hold, useBind, useTheme } = await import("../src/svelte");

beforeEach(() => {
	handles.length = 0;
	document.body.innerHTML = "";
	setTheme("glass");
});

afterEach(() => {
	setTheme("glass");
});

describe("svelte adapter", () => {
	it("preserves caller-managed aria-pressed on hold", () => {
		const button = document.createElement("button");
		button.setAttribute("aria-pressed", "true");
		document.body.appendChild(button);

		const action = hold(button, "loading");
		button.dispatchEvent(new Event("pointerdown"));
		expect(button.getAttribute("aria-pressed")).toBe("true");

		button.dispatchEvent(new Event("pointerup"));
		expect(button.getAttribute("aria-pressed")).toBe("true");

		action.destroy();
		expect(button.getAttribute("aria-pressed")).toBe("true");
	});

	it("manages aria-pressed on hold when not already set", () => {
		const button = document.createElement("button");
		document.body.appendChild(button);

		const action = hold(button, "loading");
		button.dispatchEvent(new Event("pointerdown"));
		expect(button.getAttribute("aria-pressed")).toBe("true");

		button.dispatchEvent(new Event("pointerup"));
		expect(button.getAttribute("aria-pressed")).toBe("false");

		action.destroy();
		expect(button.hasAttribute("aria-pressed")).toBe(false);
	});

	it("reverts useTheme only when its applied theme is still active", () => {
		const stopA = useTheme("wood");
		expect(getTheme().name).toBe("wood");
		setTheme("arcade");
		stopA();
		expect(getTheme().name).toBe("arcade");

		setTheme("glass");
		const stopB = useTheme("wood");
		expect(getTheme().name).toBe("wood");
		stopB();
		expect(getTheme().name).toBe("glass");
	});

	it("supports useBind with null or an element", () => {
		const noop = useBind(null);
		noop();
		const div = document.createElement("div");
		const unbind = useBind(div);
		unbind();
	});
});
