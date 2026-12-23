export type Child = Node | string | number | null | undefined | false | Child[];
type Props = Record<string, unknown>;

function put(el: Element, c: Child): void {
  if (c === null || c === undefined || c === false) return;
  if (Array.isArray(c)) for (const x of c) put(el, x);
  else el.append(c instanceof Node ? c : String(c));
}

function apply(el: Element, props: Props): void {
  for (const [k, v] of Object.entries(props)) {
    if (v === undefined || v === null || v === false) continue;
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v as EventListener);
    else if (k === 'style' && typeof v === 'object') for (const [p, x] of Object.entries(v as Record<string, string>)) (el as HTMLElement).style.setProperty(p, x);
    else el.setAttribute(k, v === true ? '' : String(v));
  }
}

export function h<K extends keyof HTMLElementTagNameMap>(tag: K, props: Props = {}, ...children: Child[]): HTMLElementTagNameMap[K] {
  const el = document.createElement(tag);
  apply(el, props);
  put(el, children);
  return el;
}

export function svg<K extends keyof SVGElementTagNameMap>(tag: K, props: Props = {}, ...children: Child[]): SVGElementTagNameMap[K] {
  const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
  apply(el, props);
  put(el, children);
  return el;
}

export function fill(el: Element, ...children: Child[]): void {
  el.replaceChildren();
  put(el, children);
}

/** How much larger or smaller the player wants text and buttons. */
export const uiScale = (): number => Number(document.getElementById('app')?.style.getPropertyValue('--ui')) || 1;
