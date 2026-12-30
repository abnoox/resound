import {
	Directive,
	ElementRef,
	Injectable,
	type OnDestroy,
	effect,
	inject,
	input,
} from "@angular/core";
import { attach, type SoundParam } from "./core/bind.js";
import {
	play,
	setEnabled,
	setVolume,
	start,
	stopAll,
	unlock,
} from "./core/engine.js";
import { getTheme, setTheme } from "./core/registry.js";
import type { Cue, CueName, Handle, PlayOptions, Theme } from "./core/types.js";

/**
 * An empty attribute keeps the element's own default cue: tap on buttons,
 * type on text fields, select on choices. A value sets it explicitly.
 */
function paramOf(value: SoundParam | "" | undefined): SoundParam {
	return value === "" || value === undefined ? { cue: undefined } : value;
}

/**
 * Plays a sound for the host element. Works with a cue name, an options object
 * or an empty attribute, and stays in step when the bound value changes.
 *
 * ```html
 * <button resound>Save</button>
 * <button [resound]="'success'">Save</button>
 * <button [resound]="{ cue: 'open', theme: 'wood', emphasis: 'strong' }">Open</button>
 * ```
 */
@Directive({
	selector: "[resound]",
	standalone: true,
})
export class ResoundDirective implements OnDestroy {
	private readonly host = inject<ElementRef<Element>>(ElementRef);
	private attached: ReturnType<typeof attach> | undefined;

	/** A cue name or a sound options object. An empty attribute uses the element's default cue. */
	readonly resound = input<SoundParam | "" | undefined>("");

	constructor() {
		effect(() => {
			const param = paramOf(this.resound());
			if (this.attached) this.attached.update(param);
			else this.attached = attach(this.host.nativeElement, param);
		});
	}

	ngOnDestroy(): void {
		this.attached?.destroy();
		this.attached = undefined;
	}
}

/**
 * The library from code in an Angular app. Inject it wherever you need it;
 * playback is zone-friendly because the audio graph never touches Angular
 * change detection.
 *
 * ```ts
 * private readonly resound = inject(ResoundService);
 * save() { this.resound.play("success", { emphasis: "strong" }); }
 * ```
 */
@Injectable({ providedIn: "root" })
export class ResoundService {
	play(cue: CueName | Cue = "tap", options?: PlayOptions): Handle {
		return play(cue, options);
	}

	start(cue: CueName | Cue, options?: PlayOptions): Handle {
		return start(cue, options);
	}

	stopAll(): void {
		stopAll();
	}

	setEnabled(value: boolean): void {
		setEnabled(value);
	}

	setVolume(value: number): void {
		setVolume(value);
	}

	setTheme(theme: string | Theme): void {
		setTheme(theme);
	}

	getTheme(): Theme {
		return getTheme();
	}

	unlock(): Promise<boolean> {
		return unlock();
	}
}

export { attach, play, start };
export type { Cue, CueName, Handle, PlayOptions, SoundParam, Theme };
