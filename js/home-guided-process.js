(() => {
  const root = document.querySelector('[data-home-guided]');
  if (!root) return;

  const tabs = [...root.querySelectorAll('[role="tab"]')];
  const panels = [...root.querySelectorAll('[role="tabpanel"]')];
  const stack = root.querySelector('.home-guided-panels');
  const previous = root.querySelector('[data-guided-prev]');
  const next = root.querySelector('[data-guided-next]');
  const status = root.querySelector('[role="status"]');
  let current = 0;

  function show(index, focusTab = false) {
    if (index < 0 || index >= panels.length || index === current) return;
    const focusPanel = panels[current].contains(document.activeElement);
    const tabWasFocused = tabs[current] === document.activeElement;
    root.dataset.direction = index > current ? 'forward' : 'back';
    current = index;
    tabs.forEach((tab, i) => {
      tab.setAttribute('aria-selected', String(i === current));
      tab.tabIndex = i === current ? 0 : -1;
      panels[i].setAttribute('aria-hidden', String(i !== current));
      panels[i].inert = i !== current;
      panels[i].tabIndex = i === current ? 0 : -1;
    });
    previous.setAttribute('aria-disabled', String(current === 0));
    next.setAttribute('aria-disabled', String(current === panels.length - 1));
    if (focusTab || tabWasFocused) tabs[current].focus({ preventScroll: true });
    else if (focusPanel) panels[current].focus({ preventScroll: true });
    status.textContent = tabs[current].getAttribute('aria-label');
  }

  previous.addEventListener('click', () => show(current - 1));
  next.addEventListener('click', () => show(current + 1));
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => { show(index); });
  });
  root.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const onTab = tabs.includes(event.target);
    if (!onTab && event.target !== panels[current]) return;
    let target;
    switch (event.key) {
      case 'ArrowDown': case 'ArrowRight': target = current + 1; break;
      case 'ArrowUp': case 'ArrowLeft': target = current - 1; break;
      case 'Home': target = 0; break;
      case 'End': target = panels.length - 1; break;
      default: return;
    }
    if (onTab) target = (target + panels.length) % panels.length;
    else if (target < 0 || target >= panels.length) return;
    event.preventDefault();
    show(target, onTab);
  });

  function canAdvance(direction) {
    return direction > 0 ? current < panels.length - 1 : current > 0;
  }

  // Treat the trailing wheel events from a single trackpad swipe as one gesture.
  let lastWheel = -Infinity;
  let wheelDirection = 0;
  let wheelDistance = 0;
  let advanced = false;
  stack.addEventListener('wheel', event => {
    if (!event.cancelable || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey ||
        Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
    const direction = Math.sign(event.deltaY);
    if (event.timeStamp - lastWheel > 160 || direction !== wheelDirection) {
      advanced = false;
      wheelDistance = 0;
    }
    lastWheel = event.timeStamp;
    wheelDirection = direction;
    if (!advanced && !canAdvance(direction)) return;
    const bounds = stack.getBoundingClientRect();
    const visibleHeight = Math.min(bounds.bottom, innerHeight) - Math.max(bounds.top, 0);
    if (visibleHeight < Math.min(bounds.height, innerHeight) / 2) return;
    event.preventDefault();
    if (advanced) return;
    const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerHeight : 1;
    wheelDistance += Math.abs(event.deltaY) * unit;
    if (wheelDistance >= 36) {
      show(current + direction);
      advanced = true;
    }
  }, { passive: false });

  // Let the page bring a partially visible or tall card into view on touchscreens.
  let touchStart;
  let swiped = false;
  stack.addEventListener('touchstart', event => {
    const bounds = stack.getBoundingClientRect();
    touchStart = event.touches.length === 1 && bounds.top >= 0 && bounds.bottom <= innerHeight
      ? event.touches[0] : null;
    swiped = false;
  }, { passive: true });
  stack.addEventListener('touchmove', event => {
    if (!touchStart || event.touches.length !== 1 || !event.cancelable) return;
    const dy = touchStart.clientY - event.touches[0].clientY;
    const dx = touchStart.clientX - event.touches[0].clientX;
    if (Math.abs(dy) <= Math.abs(dx) || (!swiped && !canAdvance(Math.sign(dy)))) return;
    event.preventDefault();
    if (!swiped && Math.abs(dy) >= 44) {
      show(current + Math.sign(dy));
      swiped = true;
    }
  }, { passive: false });
  root.querySelectorAll('[data-guided-biomarker]').forEach(button => {
    button.addEventListener('click', () => {
      const choices = [...root.querySelectorAll('[data-guided-biomarker]')];
      const responses = [...root.querySelectorAll('.home-guided-responses > [aria-hidden]')];
      choices.forEach((choice, i) => {
        const selected = choice === button;
        choice.setAttribute('aria-pressed', String(selected));
        responses[i].setAttribute('aria-hidden', String(!selected));
      });
    });
  });
})();
