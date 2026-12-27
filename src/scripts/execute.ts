/** Execution counter, as in Jupyter: [*] while running, then the next number. */
let count = document.querySelectorAll('[data-cell]').length - 1;
const timers = new WeakMap<Element, number>();

export function execute(from: Element, done?: () => void) {
  const label = from.closest('[data-cell]')!.querySelector('[data-n]')!;
  clearTimeout(timers.get(label));
  label.textContent = 'In [*]';
  timers.set(label, window.setTimeout(() => {
    label.textContent = `In [${++count}]`;
    done?.();
  }, 180));
}
