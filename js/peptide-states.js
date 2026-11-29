// A single pass from central Texas. The completed map remains visible without JS.
(() => {
  const section = document.querySelector('[data-peptide-states]');
  if (!section) return;
  const viewport = section.querySelector('.peptide-states-map-scroll');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let observer;
  let finishTimer;
  let frame;
  let inView = false;
  let started = false;

  const finish = () => {
    clearTimeout(finishTimer);
    cancelAnimationFrame(frame);
    viewport.classList.remove('is-waiting', 'is-playing');
  };

  const play = () => {
    finish();
    if (motion.matches) return;
    viewport.classList.add('is-waiting');
    // Commit the starting styles before the CSS route animations begin.
    viewport.getBoundingClientRect();
    frame = requestAnimationFrame(() => {
      viewport.classList.remove('is-waiting');
      viewport.classList.add('is-playing');
      finishTimer = setTimeout(finish, 4400);
    });
  };

  // On phones, begin with Texas in view. Panning remains native and unrestricted.
  const syncViewport = () => {
    const overflows = viewport.scrollWidth > viewport.clientWidth + 1;
    if (overflows) viewport.setAttribute('tabindex', '0');
    else viewport.removeAttribute('tabindex');
  };
  syncViewport();
  if (viewport.scrollWidth > viewport.clientWidth) {
    viewport.scrollLeft = Math.max(0, viewport.scrollWidth * (440 / 1050) - viewport.clientWidth / 2);
  }
  if ('ResizeObserver' in window) new ResizeObserver(syncViewport).observe(viewport);
  else window.addEventListener('resize', syncViewport, { passive: true });

  if (!motion.matches && 'IntersectionObserver' in window) {
    viewport.classList.add('is-waiting');
    const startWhenVisible = () => {
      if (started || !inView || motion.matches) return;
      if (document.documentElement.classList.contains('pp-reveal-ready') && !section.classList.contains('pp-scene-active')) return;
      started = true;
      observer.disconnect();
      play();
    };
    section.addEventListener('pp:scene-enter', startWhenVisible);
    observer = new IntersectionObserver((entries) => {
      inView = entries.some((entry) => entry.isIntersecting);
      startWhenVisible();
    }, { threshold: .2 });
    observer.observe(viewport);
  }

  motion.addEventListener('change', () => {
    observer?.disconnect();
    finish();
  });
  window.addEventListener('pagehide', () => {
    observer?.disconnect();
    finish();
  });
})();
