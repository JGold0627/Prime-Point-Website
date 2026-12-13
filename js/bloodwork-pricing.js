(() => {
  const root = document.querySelector('[data-bloodwork-pricing]');
  if (!root) return;

  const stage = root.querySelector('.bw-pricing-selector');
  const browser = stage.querySelector('.bw-browser');
  const lineup = browser.querySelector('.bw-lineup');
  const learn = browser.querySelector('.bw-learn');
  const status = browser.querySelector('.bw-selection');
  const details = stage.querySelector('.bw-details');
  const back = details.querySelector('.bw-back');
  const formats = browser.querySelectorAll('[data-bw-format]');
  const steps = browser.querySelectorAll('[data-bw-step]');
  const boxes = [...lineup.querySelectorAll('[data-bw-tier]')];
  const offers = new Map([...details.querySelectorAll('[data-bw-offer]')].map(offer => [offer.dataset.bwOffer, offer]));
  const tiers = boxes.map(box => box.dataset.bwTier).filter(tier => tier !== 'tasso');
  const photos = lineup.querySelectorAll('[data-bw-kit]');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const audiences = { men: 'Men’s', women: 'Women’s' };
  const notes = { quest: 'Collection at a Quest location.', mobile: 'Blood collection by a mobile phlebotomist.' };
  const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
  let format = 'men';
  let tier = 'advanced';
  let opening = [];

  function price(offer, method) {
    const value = offer.getAttribute(`data-${format}-${method}`) ?? offer.dataset[method];
    return money.format(Number(value));
  }

  function updateOffer(offer) {
    const method = offer.querySelector('[data-bw-collection]').value;
    const startLink = offer.querySelector('.bw-contact');
    startLink.href = startLink.getAttribute(`data-${format}-${method}-url`) || 'contact.html';
    offer.querySelector('[data-bw-price]').textContent = price(offer, method);
    offer.querySelector('[data-bw-method-note]').textContent = notes[method];
    offer.querySelector('[data-bw-audience]').textContent = audiences[format];
    offer.querySelectorAll('[data-bw-marker-audience]').forEach(marker => {
      marker.hidden = marker.dataset.bwMarkerAudience !== format;
    });
  }

  function render() {
    const home = format === 'tasso';
    const current = home ? 'tasso' : tier;
    const next = tiers[(tiers.indexOf(tier) + 1) % tiers.length];
    stage.dataset.panel = current;
    formats.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.bwFormat === format)));
    photos.forEach(img => { img.hidden = img.dataset.bwKit !== format; });
    steps.forEach(button => { button.hidden = home; });

    boxes.forEach(box => {
      const key = box.dataset.bwTier;
      const offer = offers.get(key);
      box.hidden = (key === 'tasso') !== home;
      if (box.hidden) return;
      let name = offer.dataset.name;
      if (!home) {
        const caption = 'From ' + price(offer, 'quest');
        box.querySelector('.bw-caption').textContent = caption;
        name = `${audiences[format]} ${name}, ${caption}`;
      }
      const selected = key === current;
      box.dataset.position = selected ? 'center' : key === next ? 'right' : 'left';
      const label = box.disabled ? 'Coming Soon' : 'Learn more';
      const action = box.disabled ? label + ': ' + name : label + ' about ' + name;
      box.setAttribute('aria-label', selected ? action : 'Focus ' + name);
      if (selected) {
        learn.disabled = box.disabled;
        learn.querySelector('[data-bw-learn-label]').textContent = label;
        learn.querySelector('[aria-hidden]').hidden = box.disabled;
        learn.setAttribute('aria-label', action);
        status.textContent = box.disabled ? action : name;
      }
    });
  }

  function step(direction) {
    if (format === 'tasso') return;
    tier = tiers[(tiers.indexOf(tier) + direction + tiers.length) % tiers.length];
    render();
  }

  function finishOpening() {
    opening.forEach(animation => animation.cancel());
    opening = [];
    browser.hidden = true;
    browser.inert = false;
    details.inert = false;
  }

  // The case remains in place while its hinged lid rises. Expand the exposed
  // tray to the measured details frame without stretching its contents.
  function openBox(animate = true) {
    if (!details.hidden || learn.disabled) return;
    const selected = stage.dataset.panel;
    offers.forEach((offer, key) => { offer.hidden = key !== selected; });
    if (selected !== 'tasso') updateOffer(offers.get(selected));
    const box = lineup.querySelector('[data-position="center"]:not([hidden])');
    const lid = box.querySelector('.bw-lid');
    browser.inert = true;
    details.hidden = false;
    const frame = details.getBoundingClientRect();
    if (animate && (frame.top < 0 || (frame.top > 32 && frame.bottom > innerHeight))) {
      details.scrollIntoView({ block: 'start', behavior: reducedMotion.matches ? 'instant' : 'smooth' });
    }
    if (reducedMotion.matches || !animate || !lid.animate) {
      finishOpening();
      if (animate) back.focus({ preventScroll: true });
      return;
    }

    details.inert = true;
    const tray = box.querySelector('.bw-case').getBoundingClientRect();
    const inset = [tray.top - frame.top, frame.right - tray.right, Math.max(0, frame.bottom - tray.bottom), tray.left - frame.left];
    const expand = details.animate([
      { clipPath: `inset(${inset.map(n => n + 'px').join(' ')} round 5px)`, opacity: 0 },
      { opacity: 1, offset: .25 },
      { clipPath: 'inset(0px 0px 0px 0px round 20px)', opacity: 1 }
    ], { delay: 710, duration: 570, easing: 'cubic-bezier(.25,.75,.2,1)', fill: 'backwards' });
    opening = [
      lid.animate([{ transform: getComputedStyle(lid).transform }, { transform: 'rotateX(109deg)' }],
        { delay: 130, duration: 740, easing: 'cubic-bezier(.45,0,.18,1)', fill: 'both' }),
      browser.animate([{ opacity: 1 }, { opacity: 0 }], { delay: 780, duration: 260, fill: 'forwards' }),
      details.querySelector('.bw-details-bar').animate([{ opacity: 0 }, { opacity: 1 }],
        { delay: 940, duration: 260, fill: 'backwards' }),
      offers.get(selected).animate([{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }],
        { delay: 900, duration: 380, easing: 'ease-out', fill: 'backwards' }),
      expand
    ];
    expand.onfinish = () => {
      if (!opening.includes(expand)) return;
      finishOpening();
      if (document.activeElement === document.body) back.focus({ preventScroll: true });
    };
  }

  function closeBox(restoreFocus = true) {
    if (details.hidden) return;
    finishOpening();
    details.hidden = true;
    browser.hidden = false;
    if (!restoreFocus) return;
    learn.focus({ preventScroll: true });
    root.querySelector('.bw-pricing-heading').scrollIntoView({ block: 'start', behavior: reducedMotion.matches ? 'instant' : 'smooth' });
    if (!reducedMotion.matches && browser.animate) {
      browser.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 300, easing: 'ease-out' });
    }
  }

  function selectFormat(value) {
    closeBox(false);
    format = value;
    render();
  }

  formats.forEach(button => button.addEventListener('click', () => selectFormat(button.dataset.bwFormat)));
  steps.forEach(button => button.addEventListener('click', () => step(Number(button.dataset.bwStep))));
  boxes.forEach(box => box.addEventListener('click', () => {
    if (box.dataset.position === 'center') return openBox();
    tier = box.dataset.bwTier;
    render();
  }));
  learn.addEventListener('click', () => openBox());
  back.addEventListener('click', () => closeBox());
  browser.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    step(event.key === 'ArrowLeft' ? -1 : 1);
    if (lineup.contains(event.target)) lineup.querySelector('[data-position="center"]:not([hidden])').focus({ preventScroll: true });
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !details.hidden && !event.defaultPrevented &&
      (details.contains(event.target) || opening.length)) closeBox();
  });
  let start;
  lineup.addEventListener('touchstart', event => { start = event.touches[0]; }, { passive: true });
  lineup.addEventListener('touchend', event => {
    if (!start || event.touches.length) return;
    const dx = event.changedTouches[0].clientX - start.clientX;
    const dy = event.changedTouches[0].clientY - start.clientY;
    if (Math.abs(dx) > Math.max(42, Math.abs(dy))) step(dx < 0 ? 1 : -1);
    start = null;
  }, { passive: true });

  details.querySelectorAll('[data-bw-collection]').forEach(select => {
    select.addEventListener('change', () => updateOffer(select.closest('[data-bw-offer]')));
  });
  document.querySelectorAll('.bw-guide-tiers').forEach(link => link.addEventListener('click', () => closeBox(false)));
  document.querySelectorAll('[data-bw-start-basic]').forEach(link => link.addEventListener('click', () => {
    tier = 'basic';
    offers.get(tier).querySelector('[data-bw-collection]').value = 'quest';
    selectFormat('men');
  }));

  const requested = new URLSearchParams(location.search).get('panel');
  if (requested === 'tasso') format = requested;
  else if (tiers.includes(requested)) tier = requested;
  render();
  if (offers.has(requested)) openBox(false);
})();
