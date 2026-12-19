(() => {
  const section = document.querySelector('.home-reviews');
  const viewport = section.querySelector('.reviews-window');
  const track = viewport.firstElementChild;
  const button = section.querySelector('button');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const cards = [...track.children];
  const copies = cards.map(card => {
    const copy = card.cloneNode(true);
    copy.setAttribute('aria-hidden', 'true');
    return copy;
  });
  let paused = reduced.matches;
  let motion;

  function syncPlayback() {
    button.classList.toggle('is-paused', paused);
    button.setAttribute('aria-label', paused ? 'Play scrolling reviews' : 'Pause scrolling reviews');
    if (paused || (matchMedia('(hover: hover)').matches && viewport.matches(':hover'))) motion?.pause();
    else motion?.play();
  }

  function setup() {
    motion?.cancel();
    copies.forEach(copy => copy.remove());
    button.hidden = track.scrollWidth <= viewport.clientWidth;
    viewport.classList.toggle('is-moving', !button.hidden && !reduced.matches);
    if (button.hidden || reduced.matches) {
      button.hidden = true;
      viewport.tabIndex = 0;
      return;
    }
    viewport.tabIndex = -1;
    viewport.scrollLeft = 0;
    track.append(...copies);
    const distance = copies[0].getBoundingClientRect().left - cards[0].getBoundingClientRect().left;
    motion = track.animate([{ transform: 'translateX(0)' }, { transform: `translateX(-${distance}px)` }],
      { duration: distance / 28 * 1000, iterations: Infinity });
    syncPlayback();
  }

  button.addEventListener('click', () => {
    paused = !paused;
    syncPlayback();
  });
  viewport.addEventListener('mouseenter', syncPlayback);
  viewport.addEventListener('mouseleave', syncPlayback);
  reduced.addEventListener('change', () => { paused = reduced.matches; setup(); });
  new ResizeObserver(setup).observe(viewport);
})();
