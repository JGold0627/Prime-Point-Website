(() => {
  const layout = document.querySelector('.faq-layout');
  const questions = layout?.querySelector('.faq-column');
  const copy = layout?.querySelector('.closing-copy');
  if (!questions || !copy) return;

  const desktop = window.matchMedia('(min-width: 871px)');
  let measuredWidth = -1;
  let measurementFrame = 0;

  const sizePanel = () => {
    measurementFrame = 0;
    if (!desktop.matches) {
      layout.style.removeProperty('--faq-panel-height');
      return;
    }

    // Measure closed questions without altering the answers the visitor opened.
    const measure = questions.cloneNode(true);
    measure.setAttribute('aria-hidden', 'true');
    measure.inert = true;
    measure.removeAttribute('id');
    measure.querySelectorAll('[id]').forEach((item) => item.removeAttribute('id'));
    measure.querySelectorAll('details').forEach((item) => {
      item.removeAttribute('open');
      item.removeAttribute('name');
    });
    measure.style.cssText = `position:absolute;top:0;left:0;width:${questions.getBoundingClientRect().width}px;height:auto;min-height:0;visibility:hidden;pointer-events:none;translate:none;transform:none;transition:none;`;
    layout.append(measure);
    const height = Math.ceil(Math.max(measure.getBoundingClientRect().height, copy.getBoundingClientRect().height + 2));
    measure.remove();
    layout.style.setProperty('--faq-panel-height', `${height}px`);
  };

  const scheduleMeasurement = () => {
    cancelAnimationFrame(measurementFrame);
    measurementFrame = requestAnimationFrame(sizePanel);
  };

  if ('ResizeObserver' in window) {
    new ResizeObserver(([entry]) => {
      // Opening an answer changes height only; the photograph must stay still.
      const width = entry.contentRect.width;
      if (Math.abs(width - measuredWidth) < 0.5) return;
      measuredWidth = width;
      scheduleMeasurement();
    }).observe(questions);
  } else {
    window.addEventListener('resize', scheduleMeasurement);
  }
  desktop.addEventListener('change', scheduleMeasurement);
  document.fonts?.ready.then(scheduleMeasurement);
  document.fonts?.addEventListener('loadingdone', scheduleMeasurement);
  sizePanel();
})();
