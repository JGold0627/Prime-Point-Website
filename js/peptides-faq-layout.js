(() => {
  const layout = document.querySelector('.peptides-faq-layout');
  const list = layout?.querySelector('.peptides-faq-list');
  if (!list) return;

  const desktop = window.matchMedia('(min-width: 901px)');
  const items = [...list.querySelectorAll('.peptides-faq-item')];
  let measuredWidth = -1;
  let frame = 0;
  const pixels = value => parseFloat(value) || 0;

  const measure = () => {
    frame = 0;
    if (!desktop.matches) {
      layout.style.removeProperty('--peptides-faq-photo-height');
      return;
    }

    // Only question headings, borders and gaps count toward the closed height.
    // Answers never enter this measurement, even during an accordion transition.
    const listStyle = getComputedStyle(list);
    const height = items.reduce((total, item) => {
      const question = item.querySelector('h3');
      const style = getComputedStyle(item);
      return total + question.getBoundingClientRect().height
        + pixels(style.borderTopWidth) + pixels(style.borderBottomWidth)
        + pixels(style.paddingTop) + pixels(style.paddingBottom);
    }, pixels(listStyle.rowGap) * Math.max(0, items.length - 1)
      + pixels(listStyle.paddingTop) + pixels(listStyle.paddingBottom)
      + pixels(listStyle.borderTopWidth) + pixels(listStyle.borderBottomWidth));
    if (height > 0) layout.style.setProperty('--peptides-faq-photo-height', `${Math.ceil(height)}px`);
  };

  const schedule = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(measure);
  };

  if ('ResizeObserver' in window) {
    new ResizeObserver(([entry]) => {
      const width = entry.contentRect.width;
      // Opening an answer changes height, never the photograph's dimensions.
      if (Math.abs(width - measuredWidth) < 0.5) return;
      measuredWidth = width;
      schedule();
    }).observe(list);
  }
  window.addEventListener('resize', schedule);
  desktop.addEventListener('change', schedule);
  document.fonts?.ready.then(schedule);
  document.fonts?.addEventListener('loadingdone', schedule);
  measure();
})();
