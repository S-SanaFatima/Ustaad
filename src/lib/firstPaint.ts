/**
 * Swaps the pre-rendered page for the live React page without a blank screen.
 *
 * Every page arrives as finished HTML in #root. React builds its own copy in a new, empty
 * container above it, and the pre-rendered copy is removed only in the same frame that the
 * live copy is ready to be painted. Clearing #root first is what caused a white flash.
 */
let prerendered: HTMLElement | null = null;

/** Keeps the pre-rendered page on screen and returns the container React should render into. */
export function holdPrerender(root: HTMLElement): HTMLElement {
  prerendered = root;
  const live = document.createElement('div');
  root.id = 'prerendered';
  live.id = 'root';
  // Above the old copy, so id lookups and measurements find the live elements.
  root.before(live);
  return live;
}

/** True while the visitor is still looking at the pre-rendered page. */
export function isPrerenderShown(): boolean {
  return prerendered !== null;
}

/** Shows the live page in place of the pre-rendered one. Safe to call more than once. */
export function showLivePage(): void {
  prerendered?.remove();
  prerendered = null;
}
