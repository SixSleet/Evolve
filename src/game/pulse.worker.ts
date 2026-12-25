/** A clock for a page that is out of sight. Browsers let a hidden page do hardly anything, but its workers go on, and with others the world must not wait. */
let timer: ReturnType<typeof setInterval> | undefined;
/** Milliseconds between two beats. 0: none. */
onmessage = ({ data }: MessageEvent<number>) => {
  clearInterval(timer);
  if (data) timer = setInterval(() => postMessage(0), data);
};
