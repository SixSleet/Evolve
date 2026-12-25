/** What the version for the PC can do that a page in a browser cannot. Its window puts this there (`desktop/preload.cjs`). */
export interface Desktop {
  version: string;
  /** Whether it fills the screen when the game starts. */
  full: boolean;
  turn(on: boolean): Promise<void>;
  onFull(tell: (on: boolean) => void): void;
  quit(): void;
}
/** Only the build for the PC looks for it. In the browser version this is nothing, whatever the page holds. */
export const DESKTOP: Desktop | null = import.meta.env.MODE === 'pc' ? ((globalThis as { desktop?: Desktop }).desktop ?? null) : null;

/** Where the game is played in a browser, and where the program is downloaded. */
export const PLAY_PAGE = 'https://sixsleet.github.io/Evolve/';
export const PC_PAGE = 'https://sixsleet.github.io/Evolve/pc/';
declare const __SHELL__: string;
/** Whether there is a newer program than this one. The game in it updates itself, the program does not. */
export const outdated = (): boolean => !!DESKTOP && DESKTOP.version.localeCompare(__SHELL__, 'en', { numeric: true }) < 0;

/** Whether the game may reach other players. The window of the first program did not allow it. */
export const connects = (): boolean => !DESKTOP || DESKTOP.version.localeCompare('1.1.0', 'en', { numeric: true }) >= 0;

let full = DESKTOP?.full ?? false;
const told = new Set<(on: boolean) => void>();
DESKTOP?.onFull((on) => {
  full = on;
  for (const tell of told) tell(on);
});

/** Whether the game fills the screen. */
export const filled = (): boolean => (DESKTOP ? full : !!document.fullscreenElement);
export const canFill = (): boolean => !!DESKTOP || document.fullscreenEnabled;
/** Fills the screen, or stops doing so. In a window of its own the Escape key stays with the game. */
export const turnFull = (): Promise<void> => (DESKTOP ? DESKTOP.turn(!full) : document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()).catch(() => {});
/** Calls `tell` whenever that changes, for as long as `el` is on the page. */
export function onFull(el: HTMLElement, tell: (on: boolean) => void): void {
  if (!DESKTOP) document.onfullscreenchange ??= () => told.forEach((tell) => tell(filled()));
  const mine = (on: boolean) => (el.isConnected ? tell(on) : void told.delete(mine));
  told.add(mine);
}
