/** Measures how many pictures per second reach the screen. It changes nothing by itself: that is up to the player. */
export class Meter {
  /** Pictures per second over the last second. */
  rate = 0;
  private frames = 0;
  private sum = 0;
  private low = 0;
  private wait = 6;

  /** Right after loading, frames wait for shaders and textures, which says nothing about the machine. */
  settle(): void {
    this.wait = 6;
    this.low = 0;
  }

  /** Takes the time of one frame. True once a second, when there is a new rate. */
  frame(ms: number): boolean {
    this.wait -= ms / 1000;
    this.frames++;
    this.sum += ms;
    if (this.sum < 1000) return false;
    this.rate = (this.frames * 1000) / this.sum;
    this.low = this.wait < 0 && this.rate < 24 ? this.low + 1 : 0;
    this.frames = this.sum = 0;
    return true;
  }

  /** Too slow to enjoy for several seconds in a row. */
  get slow(): boolean {
    return this.low >= 6;
  }
}
