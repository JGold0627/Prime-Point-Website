// Optional controls for the homepage's native, independently scrollable rails.
(() => {
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const mouseHover = window.matchMedia('(hover: hover) and (pointer: fine)');
  const glideDuration = 720;
  const tolerance = 2;

  document.querySelectorAll('[data-home-collection]').forEach(section => {
    const track = section.querySelector('[data-collection-track]');
    const controls = section.querySelector('[data-collection-controls]');
    const previous = section.querySelector('[data-collection-prev]');
    const next = section.querySelector('[data-collection-next]');
    const position = section.querySelector('[data-collection-position]');
    if (!track || !controls || !previous || !next) return;

    const cards = [...track.children].filter(card => card.matches('li'));
    const wheelEnabled = track.hasAttribute('data-collection-wheel');
    let frame = 0;
    let glideFrame = 0;
    let destination = null;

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

    const stopGlide = () => {
      if (destination === null) return;
      window.cancelAnimationFrame(glideFrame);
      destination = null;
      track.style.removeProperty('scroll-snap-type');
    };

    const scrollTo = left => {
      const target = Math.max(0, Math.min(maxScroll(), left));
      const start = currentScroll();
      if (!wheelEnabled || motion.matches || Math.abs(target - start) <= tolerance) {
        stopGlide();
        track.scrollTo({ left: target, behavior: motion.matches || wheelEnabled ? 'instant' : 'smooth' });
        scheduleUpdate();
        return;
      }

      window.cancelAnimationFrame(glideFrame);
      destination = target;
      // Allow intermediate positions during a button or wheel glide on snapping tracks.
      track.style.scrollSnapType = 'none';
      const startTime = performance.now();
      const step = now => {
        const progress = Math.min(1, Math.max(0, (now - startTime) / glideDuration));
        const eased = progress * progress * (3 - 2 * progress);
        track.scrollTo({ left: start + (target - start) * eased, behavior: 'instant' });
        if (progress < 1) glideFrame = window.requestAnimationFrame(step);
        else stopGlide();
      };
      glideFrame = window.requestAnimationFrame(step);
    };

    const cardStride = () => {
      if (!cards.length) return 0;
      const first = cards[0].getBoundingClientRect();
      return cards.length > 1
        ? Math.abs(cards[1].getBoundingClientRect().left - first.left)
        : first.width;
    };

    const move = direction => {
      // Measure one card plus its gap, even if the pointer stopped between cards.
      scrollTo((destination ?? currentScroll()) + direction * cardStride());
    };

    previous.addEventListener('click', () => move(-1));
    next.addEventListener('click', () => move(1));
    track.addEventListener('scroll', scheduleUpdate, { passive: true });

    if (track.hasAttribute('data-collection-edge-scroll')) {
      let direction = 0;
      let timer;
      let hoverFrame = 0;
      const stopHover = () => {
        if (!direction) return;
        window.clearTimeout(timer);
        window.cancelAnimationFrame(hoverFrame);
        direction = 0;
      };

      const startHover = () => {
        stopGlide();
        const speed = Math.min(420, cardStride());
        let left = currentScroll();
        let lastTime = performance.now();
        let velocity = 0;

        // Keep fractional pixels across frames and ease up to speed only once.
        const advance = now => {
          const seconds = Math.max(0, Math.min(0.05, (now - lastTime) / 1000));
          lastTime = now;
          velocity += (speed - velocity) * (1 - Math.exp(-seconds * 14));
          left += direction * velocity * seconds;
          const maximum = maxScroll();
          track.scrollTo({ left: Math.max(0, Math.min(maximum, left)), behavior: 'instant' });
          if (direction > 0 ? left >= maximum : left <= 0) return stopHover();
          hoverFrame = window.requestAnimationFrame(advance);
        };
        hoverFrame = window.requestAnimationFrame(advance);
      };

      // Include the narrow gutters outside the row, right up to the viewport edge.
      document.addEventListener('pointermove', event => {
        if (!mouseHover.matches || motion.matches || event.pointerType !== 'mouse' || event.buttons) return stopHover();
        const width = document.documentElement.clientWidth;
        const edge = Math.min(56, width * 0.04);
        const side = event.clientX < edge ? -1 : event.clientX > width - edge ? 1 : 0;
        if (!side || event.target.closest('a, button, .home-program-actions')) return stopHover();
        const top = track.getBoundingClientRect().top;
        if (event.clientY < top || event.clientY >= top + track.clientHeight) return stopHover();
        if (side === direction) return;
        stopHover();
        direction = side;
        timer = window.setTimeout(startHover, 160);
      }, { passive: true });

      document.documentElement.addEventListener('pointerleave', stopHover);
      document.addEventListener('pointerdown', stopHover, { passive: true });
      document.addEventListener('keydown', stopHover);
      document.addEventListener('wheel', stopHover, { passive: true });
      document.addEventListener('visibilitychange', stopHover);
      window.addEventListener('scroll', stopHover, { passive: true });
      window.addEventListener('resize', stopHover);
      window.addEventListener('blur', stopHover);
      mouseHover.addEventListener('change', stopHover);
      motion.addEventListener('change', stopHover);
    }

    if (wheelEnabled) {
      let wheelDistance = 0;
      let lastWheelTime = 0;
      track.addEventListener('pointerdown', stopGlide, { passive: true });
      motion.addEventListener('change', () => {
        if (motion.matches && destination !== null) scrollTo(destination);
      });
      track.addEventListener('wheel', event => {
        if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey ||
            Math.abs(event.deltaX) >= Math.abs(event.deltaY)) {
          stopGlide();
          return;
        }
        if (!event.cancelable) return;
        const forward = event.deltaY > 0;
        const current = currentScroll();
        if (destination !== null && (destination > current) === forward) {
          event.preventDefault();
          return; // One card per glide, even when a wheel sends a burst of events.
        }
        const origin = destination ?? current;
        const remaining = forward ? maxScroll() - origin : origin;
        if (remaining <= tolerance) return; // Resume normal page scrolling at either end.

        event.preventDefault();
        if (event.timeStamp - lastWheelTime > 200 || (wheelDistance > 0) !== forward) wheelDistance = 0;
        lastWheelTime = event.timeStamp;
        const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? track.clientHeight : 1;
        wheelDistance += event.deltaY * unit;
        if (Math.abs(wheelDistance) >= 80) {
          move(Math.sign(wheelDistance));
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
