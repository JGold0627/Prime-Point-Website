(() => {
  const timeline = document.querySelector('[data-home-guided]');
  if (!timeline) return;
  const steps = [...timeline.children];
  let pending = false;

  function update() {
    pending = false;
    const cursor = window.innerHeight * 0.45;
    const centers = steps.map(step => {
      const box = step.querySelector('.care-marker').getBoundingClientRect();
      return box.top + box.height / 2;
    });
    const current = Math.max(0, centers.findLastIndex(y => y <= cursor));
    steps.forEach((step, i) => {
      if (i === current) step.setAttribute('aria-current', 'step');
      else step.removeAttribute('aria-current');
      step.classList.toggle('is-past', i < current);
      if (i === steps.length - 1) return;
      const progress = (cursor - centers[i]) / (centers[i + 1] - centers[i]);
      step.style.setProperty('--progress', Math.max(0, Math.min(1, progress)) * 100 + '%');
    });
  }

  function schedule() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(update);
  }

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  window.addEventListener('pageshow', schedule);
  new ResizeObserver(schedule).observe(timeline);
  update();
})();
