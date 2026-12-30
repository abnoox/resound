import { attach, bind, type SoundParam } from "./core/bind.js";
import { play, start } from "./core/engine.js";
import type { Cue, CueName, Handle, PlayOptions } from "./core/types.js";

export interface AstroSoundsOptions {
	/**
	 * The root to bind. Return the element that holds your markup, or leave it
	 * out to bind the whole document. Return null to skip a pass.
	 */
	root?: () => ParentNode | null | undefined;
}

/**
 * Binds every [data-resound] element on the current page and binds again after
 * each Astro view transition (astro:page-load), so markup swapped in by the
 * router keeps its sounds without a reload. Safe during SSR: it does nothing
 * when there is no window.
 *
 * ```astro
 * <script>
 *   import { bindAstro } from "@resound/resound/astro";
 *   bindAstro();
 * </script>
 * ```
 */
export function bindAstro(options: AstroSoundsOptions = {}): () => void {
	if (typeof window === "undefined" || typeof document === "undefined")
		return () => {};
	const target: EventTarget = document;
	let teardown: (() => void) | undefined;

	const stop = () => {
		teardown?.();
		teardown = undefined;
	};
	const startPass = () => {
		stop();
		const root = options.root ? options.root() : document;
		if (root === null) return;
		teardown = bind(root ?? document);
	};
	// Astro fires astro:page-load on the first load and after every view transition.
	const onDomReady = () => {
		startPass();
	};
	const onPageLoad = () => {
		document.removeEventListener("DOMContentLoaded", onDomReady);
		startPass();
	};

	target.addEventListener("astro:page-load", onPageLoad);
	if (document.readyState === "loading") {
		// Still parsing: bind as soon as the document is ready. If Astro's router
		// fires astro:page-load first, the DOMContentLoaded listener is cancelled.
		document.addEventListener("DOMContentLoaded", onDomReady, { once: true });
	} else {
		// A plain script or a static page with no Astro router: bind right away.
		startPass();
	}

	return () => {
		target.removeEventListener("astro:page-load", onPageLoad);
		document.removeEventListener("DOMContentLoaded", onDomReady);
		stop();
	};
}

export { attach, play, start };
export type { Cue, CueName, Handle, PlayOptions, SoundParam };
