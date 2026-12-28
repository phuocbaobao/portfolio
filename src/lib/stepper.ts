/**
 * Runs a figure that has numbered steps. `[data-go]` buttons jump to a step and `[data-run]` replays them all.
 * It plays once by itself when it comes into view, unless the reader prefers less motion.
 */
export function stepper(figure: HTMLElement, waits: number[], show: (step: number) => void) {
  const buttons = figure.querySelectorAll<HTMLButtonElement>('[data-go]');
  let timer = 0;
  const go = (step: number) => {
    figure.dataset.step = String(step);
    buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(i === step)));
    show(step);
  };
  const play = () => {
    clearTimeout(timer);
    go(0);
    const next = (step: number) => {
      timer = window.setTimeout(() => {
        go(step);
        if (step < waits.length) next(step + 1);
      }, waits[step - 1]);
    };
    next(1);
  };
  const seen = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    seen.disconnect();
    play();
  }, { threshold: 0.6 });
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) seen.observe(figure.querySelector('[data-scene]')!);
  buttons.forEach((b, i) => b.addEventListener('click', () => { clearTimeout(timer); seen.disconnect(); go(i); }));
  figure.querySelector('[data-run]')!.addEventListener('click', () => { seen.disconnect(); play(); });
}
