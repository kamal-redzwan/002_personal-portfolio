/*
 * Letter wave: on hover, every letter in a line drops out of view while an
 * identical copy parked just above falls into its place, rippling outward
 * from the letter under the cursor. Desktop, fine pointer, motion allowed.
 *
 * Styling lives in global.css (.has-letter-wave, .letter-wave-clone,
 * .wave-letter); hosts add their own tweaks.
 */

const WAVE = {
  duration: 600,
  stagger: 23,
  // close to GSAP back.out(2): a quick drop with a small settle
  easing: 'cubic-bezier(0.18, 0.89, 0.32, 1.4)',
};

const waveQuery = window.matchMedia(
  '(hover: hover) and (pointer: fine) and (min-width: 761px)'
);
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

interface Options {
  /** Elements inside the host whose text is split into letters. */
  textSelector: string;
  /** Ignore hovers until this many ms after setup (e.g. an entrance animation). */
  readyAfter?: number;
}

export function letterWave(host: HTMLElement, { textSelector, readyAfter = 0 }: Options) {
  if (!waveQuery.matches || reduceMotion.matches) return;

  host.querySelectorAll<HTMLElement>(textSelector).forEach((el) => {
    el.innerHTML = [...(el.textContent ?? '')]
      .map((ch) => `<span class="wave-letter">${ch === ' ' ? '&nbsp;' : ch}</span>`)
      .join('');
  });

  // a plain span holding copies of the host's children (never a second heading)
  const clone = document.createElement('span');
  clone.append(...[...host.childNodes].map((node) => node.cloneNode(true)));
  clone.className = 'letter-wave-clone';
  clone.setAttribute('aria-hidden', 'true');
  host.prepend(clone);
  host.classList.add('has-letter-wave');

  const letters = [...host.querySelectorAll<HTMLElement>('.wave-letter')].filter(
    (el) => !clone.contains(el)
  );
  const cloneLetters = [...clone.querySelectorAll<HTMLElement>('.wave-letter')];
  const readyAt = performance.now() + readyAfter;
  let running = false;

  host.addEventListener('mouseover', (event) => {
    if (running || !waveQuery.matches || performance.now() < readyAt) return;
    const from = letters.indexOf(event.target as HTMLElement);
    if (from === -1) return;
    running = true;

    const animations = [letters, cloneLetters].flatMap((set) =>
      set.map((el, i) =>
        el.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(100%)' }], {
          duration: WAVE.duration,
          delay: Math.abs(i - from) * WAVE.stagger,
          easing: WAVE.easing,
          fill: 'forwards',
        })
      )
    );

    Promise.all(animations.map((a) => a.finished)).then(() => {
      // the clone now sits exactly where the original was: swap back instantly
      animations.forEach((a) => a.cancel());
      running = false;
    });
  });
}
