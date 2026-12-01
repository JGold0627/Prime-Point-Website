// Optional controls for the homepage's native, independently scrollable rails.
(() => {
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const tolerance = 2;

  document.querySelectorAll('[data-home-collection]').forEach(section => {
    const track = section.querySelector('[data-collection-track]');
    const controls = section.querySelector('[data-collection-controls]');
    const previous = section.querySelector('[data-collection-prev]');
    const next = section.querySelector('[data-collection-next]');
    const position = section.querySelector('[data-collection-position]');
    if (!track || !controls || !previous || !next) return;

    const cards = [...track.children].filter(card => card.matches('li'));
    let frame = 0;

    const maxScroll = () => Math.max(0, track.scrollWidth - track.clientWidth);
    const currentScroll = () => Math.max(0, Math.min(maxScroll(), track.scrollLeft));

    const update = () => {
      frame = 0;
      const maximum = maxScroll();
      const overflowing = cards.length > 0 && maximum > tolerance;
      const current = currentScroll();
      controls.hidden = !overflowing;
      track.tabIndex = overflowing ? 0 : -1;
      previous.disabled = !overflowing || current <= tolerance;
      next.disabled = !overflowing || current >= maximum - tolerance;
      if (!position) return;
      if (!cards.length) {
        position.textContent = '';
        return;
      }

      let first = 0;
      let last = cards.length - 1;
      if (overflowing) {
        const bounds = track.getBoundingClientRect();
        const left = bounds.left + track.clientLeft;
        const right = left + track.clientWidth;
        const visible = [];
        let mostVisible = 0;
        let widestOverlap = -1;
        cards.forEach((card, index) => {
          const rect = card.getBoundingClientRect();
          const overlap = Math.max(0, Math.min(rect.right, right) - Math.max(rect.left, left));
          // A small preview of the next card does not count as a displayed card.
          if (rect.left >= left - tolerance && rect.right <= right + tolerance) visible.push(index);
          if (overlap > widestOverlap) {
            widestOverlap = overlap;
            mostVisible = index;
          }
        });
        first = visible.length ? visible[0] : mostVisible;
        last = visible.length ? visible[visible.length - 1] : mostVisible;
      }
      const range = first === last ? String(first + 1) : `${first + 1}\u2013${last + 1}`;
      const label = `${range} of ${cards.length}`;
      if (position.textContent !== label) position.textContent = label;
    };

    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    const scrollTo = (left, behavior = motion.matches ? 'instant' : 'smooth') => {
      track.scrollTo({
        left: Math.max(0, Math.min(maxScroll(), left)),
        behavior
      });
      scheduleUpdate();
    };

    const move = (direction, behavior) => {
      if (!cards.length) return;
      const first = cards[0].getBoundingClientRect();
      const stride = cards.length > 1
        ? Math.abs(cards[1].getBoundingClientRect().left - first.left)
        : first.width;
      scrollTo(currentScroll() + direction * stride, behavior);
    };

    previous.addEventListener('click', () => move(-1));
    next.addEventListener('click', () => move(1));
    track.addEventListener('scroll', scheduleUpdate, { passive: true });
    if (track.hasAttribute('data-collection-wheel')) {
      let wheelDistance = 0;
      let lastWheelTime = 0;
      track.addEventListener('wheel', event => {
        if (!event.cancelable || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey ||
            Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;
        const forward = event.deltaY > 0;
        const remaining = forward ? maxScroll() - currentScroll() : currentScroll();
        if (remaining <= tolerance) return; // Resume normal page scrolling at either end.

        event.preventDefault();
        if (event.timeStamp - lastWheelTime > 200 || (wheelDistance > 0) !== forward) wheelDistance = 0;
        lastWheelTime = event.timeStamp;
        const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? track.clientHeight : 1;
        wheelDistance += event.deltaY * unit;
        if (Math.abs(wheelDistance) >= 40) {
          move(Math.sign(wheelDistance), 'instant');
          wheelDistance = 0;
        }
      }, { passive: false });
    }
    track.addEventListener('keydown', event => {
      if (event.target !== track || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || maxScroll() <= tolerance) return;
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      if (event.key === 'Home') scrollTo(0);
      else if (event.key === 'End') scrollTo(maxScroll());
      else move(event.key === 'ArrowLeft' ? -1 : 1);
    });

    if ('ResizeObserver' in window) {
      const observer = new ResizeObserver(scheduleUpdate);
      observer.observe(track);
      if (cards[0]) observer.observe(cards[0]);
    } else {
      window.addEventListener('resize', scheduleUpdate, { passive: true });
    }
    window.addEventListener('pageshow', scheduleUpdate);
    update();
  });
})();
