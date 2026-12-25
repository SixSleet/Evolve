/** What the version for the PC can do that a page in a browser cannot. Its window puts this there (`desktop/preload.cjs`). */
export interface Desktop {
  version: string;
  /** Whether it fills the screen right now. */
  full: boolean;
  turn(on: boolean): Promise<void>;
  onFull(tell: (on: boolean) => void): void;
  quit(): void;
}
export const DESKTOP: Desktop | null = (globalThis as { desktop?: Desktop }).desktop ?? null;
