// Native scrolling stacks the steps only when their full content fits onscreen.
(() => {
  const stack = document.querySelector('.bw-guide-stack');
  if (!stack || !('ResizeObserver' in window)) return;

  const steps = [...stack.querySelectorAll(':scope > .bw-guide-step')];
  if (steps.length < 2) return;
  const labels = steps.map((step) => step.querySelector(':scope > .bw-guide-step-label'));
  if (labels.some((label) => !label)) return;

  const desktop = window.matchMedia('(min-width: 901px)');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const header = document.querySelector('.site-header');
  const navigation = document.querySelector('.bw-guide-navigation');
  const previous = navigation?.querySelector('[data-bw-guide-prev]');
  const next = navigation?.querySelector('[data-bw-guide-next]');
  const position = navigation?.querySelector('[data-bw-guide-position]');
  const baselineArt = stack.querySelector('.bw-baseline-art');
  const baselineCopy = baselineArt?.closest('.bw-guide-step').querySelector('.bw-guide-step-copy');
  let frame = 0;

  const currentStep = () => {
    const distance = steps[1].offsetLeft - steps[0].offsetLeft;
    return Math.max(0, Math.min(steps.length - 1, Math.round(stack.scrollLeft / distance)));
  };

  const updateNavigation = () => {
    if (!navigation || !previous || !next || !position) return;
    navigation.hidden = desktop.matches;
    if (desktop.matches) return;
    const index = currentStep();
    previous.disabled = index === 0;
    next.disabled = index === steps.length - 1;
    const label = `Step ${index + 1} of ${steps.length}`;
    if (position.textContent !== label) position.textContent = label;
  };

  const moveToStep = (index) => {
    if (desktop.matches) return;
    const step = steps[Math.max(0, Math.min(steps.length - 1, index))];
    stack.scrollTo({
      left: step.offsetLeft - steps[0].offsetLeft,
      behavior: reducedMotion.matches ? 'instant' : 'smooth',
    });
  };

  previous?.addEventListener('click', () => moveToStep(currentStep() - 1));
  next?.addEventListener('click', () => moveToStep(currentStep() + 1));
  stack.addEventListener('scroll', updateNavigation, { passive: true });
  stack.addEventListener('keydown', (event) => {
    if (desktop.matches || event.target !== stack) return;
    const destinations = {
      ArrowLeft: currentStep() - 1,
      ArrowRight: currentStep() + 1,
      Home: 0,
      End: steps.length - 1,
    };
    if (!(event.key in destinations)) return;
    event.preventDefault();
    moveToStep(destinations[event.key]);
  });

  const update = () => {
    frame = 0;
    updateNavigation();
    if (!desktop.matches || reducedMotion.matches) {
      stack.classList.remove('is-stacking');
      return;
    }

    const headerStyle = header && getComputedStyle(header);
    const pinnedHeader = headerStyle && ['fixed', 'sticky'].includes(headerStyle.position);
    const top = 24 + (pinnedHeader ? header.offsetHeight : 0);
    const sizes = steps.map((step, index) => {
      const style = getComputedStyle(step);
      const inset = parseFloat(style.borderTopWidth) + parseFloat(style.paddingTop);
      const label = labels[index];
      const gap = parseFloat(style.rowGap);
      const strip = inset + label.getBoundingClientRect().height + gap;
      const copy = step.querySelector('.bw-guide-step-copy');
      const art = step.querySelector('.bw-guide-art');
      const body = Math.max(copy.getBoundingClientRect().height, art.getBoundingClientRect().height);
      return {
        strip: Math.floor(strip),
        natural: Math.ceil(strip + body + parseFloat(style.paddingBottom) + parseFloat(style.borderBottomWidth)),
      };
    });

    // The next card covers both content columns and leaves only the label row.
    const available = window.innerHeight - top - 24;
    const offsets = [0];
    sizes.slice(0, -1).forEach(({ strip }, i) => offsets.push(offsets[i] + strip));
    const depth = Math.max(...sizes.map(({ natural }, i) => offsets[i] + natural));
    if (depth > available) {
      stack.classList.remove('is-stacking');
      return;
    }

    // Reserve the shared sticky depth outside each card so its border hugs the content.
    const readingGap = Math.ceil(window.innerHeight - top - depth + window.innerHeight * 0.2);
    stack.style.setProperty('--bw-stack-reading-gap', `${readingGap}px`);
    let bottom = 0;
    steps.forEach((step, index) => {
      const offset = offsets[index];
      // On narrower screens, a shorter card must still cover the preceding card.
      bottom = Math.max(bottom, offset + sizes[index].natural);
      step.style.setProperty('--bw-stack-top', `${top + offset}px`);
      step.style.setProperty('--bw-stack-height', `${bottom - offset}px`);
      step.style.setProperty('--bw-stack-tail', `${depth - bottom}px`);
      step.style.setProperty('--bw-stack-order', index + 1);
    });
    stack.classList.add('is-stacking');
  };

  const scheduleUpdate = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };

  // Capture each closed row in its natural position, even when a mobile label wraps.
  const panels = baselineCopy?.querySelector('.bw-guide-panels');
  const sizePanels = () => {
    if (!panels || !('name' in HTMLDetailsElement.prototype)) return;
    const closed = panels.cloneNode(true);
    closed.classList.remove('is-layered');
    closed.style.cssText = 'position: absolute; visibility: hidden;';
    closed.style.width = `${panels.getBoundingClientRect().width}px`;
    closed.querySelectorAll('details').forEach(panel => {
      panel.removeAttribute('name');
      panel.open = false;
    });
    panels.after(closed);
    const group = closed.getBoundingClientRect();
    const rows = Array.from(closed.children, row => row.getBoundingClientRect());
    closed.remove();

    panels.style.setProperty('--bw-closed-height', `${group.height}px`);
    rows.forEach((row, i) => {
      panels.children[i].style.setProperty('--row-top', `${row.top - group.top}px`);
      panels.children[i].style.setProperty('--row-height', `${row.height}px`);
    });
    panels.classList.add('is-layered');
  };

  panels?.addEventListener('toggle', ({ target }) => {
    if (target.open) target.querySelector('.bw-guide-panel-content').scrollTop = 0;
  }, true);

  panels?.addEventListener('keydown', event => {
    const active = panels.querySelector('details[open]');
    if (event.key !== 'Escape' || !active) return;
    active.open = false;
    active.querySelector('summary').focus({ preventScroll: true });
  });

  const refreshLayout = () => {
    sizePanels();
    if (desktop.matches && baselineCopy) {
      const height = baselineCopy.getBoundingClientRect().height;
      baselineArt.style.setProperty('--bw-baseline-height', `${height}px`);
    }
    scheduleUpdate();
  };

  // Restore a card's natural starting point for deep links or covered keyboard focus.
  const showStep = (step) => {
    if (!stack.classList.contains('is-stacking')) return;
    const index = steps.indexOf(step);
    if (index < 0) return;
    let top = window.scrollY + stack.getBoundingClientRect().top;
    for (let i = 0; i < index; i += 1) {
      top += steps[i].getBoundingClientRect().height + parseFloat(getComputedStyle(steps[i]).marginBottom)
        + parseFloat(getComputedStyle(steps[i + 1]).marginTop);
    }
    window.scrollTo({
      top: top - parseFloat(step.style.getPropertyValue('--bw-stack-top')),
      behavior: 'instant',
    });
  };

  const revealHash = () => {
    let id;
    try { id = decodeURIComponent(window.location.hash.slice(1)); } catch { return; }
    const target = id && document.getElementById(id);
    if (target) showStep(target.closest('.bw-guide-step'));
  };

  stack.addEventListener('focusin', (event) => {
    const step = event.target.closest('.bw-guide-step');
    const next = steps[steps.indexOf(step) + 1];
    if (next && next.getBoundingClientRect().top < event.target.getBoundingClientRect().bottom + 16) {
      showStep(step);
    }
  });

  const observer = new ResizeObserver(scheduleUpdate);
  observer.observe(stack);
  steps.forEach((step) => [...step.children].forEach((child) => observer.observe(child)));
  if (header) observer.observe(header);
  window.addEventListener('resize', refreshLayout);
  window.addEventListener('hashchange', revealHash);
  desktop.addEventListener('change', refreshLayout);
  reducedMotion.addEventListener('change', scheduleUpdate);
  if (document.fonts) document.fonts.ready.then(refreshLayout);
  refreshLayout();
  requestAnimationFrame(revealHash);
})();

// Show one sample result at a time in the speech bubble above the laptop.
const sampleMarker = document.getElementById('bw-marker');
if (sampleMarker) {
  const bubble = sampleMarker.closest('.bw-callout');
  const showResult = () => {
    const { value, unit, low, high } = sampleMarker.selectedOptions[0].dataset;
    bubble.querySelector('[data-marker-value]').textContent = value;
    bubble.querySelector('[data-marker-unit]').textContent = unit;
    bubble.querySelector('[data-marker-range]').textContent = low ? `${low}\u2013${high}` : `<${high}`;

    // One-sided ranges begin at zero. The upper limit sits at 85% of the bar.
    const start = low ? 15 : 0;
    const min = Number(low ?? 0);
    const fraction = (Number(value) - min) / (Number(high) - min);
    bubble.style.setProperty('--band-start', `${start}%`);
    bubble.style.setProperty('--reading', `${start + fraction * (85 - start)}%`);
  };

  sampleMarker.disabled = false;
  sampleMarker.addEventListener('change', showResult);
  showResult();
}
