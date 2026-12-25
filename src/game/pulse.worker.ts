/** A clock that goes on when the page is out of sight. A browser lets such a page do hardly anything, but its workers go on, and with others the world must not wait. */
onmessage = ({ data }: MessageEvent<number>) => void setInterval(() => postMessage(0), data);
