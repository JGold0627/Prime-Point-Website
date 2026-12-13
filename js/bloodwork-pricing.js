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
  const phone = window.matchMedia('(max-width: 700px)');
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

  // The same checkout and test list are side by side on larger screens.
  function showPage(offer, markers) {
    const toggle = offer.querySelector('.bw-page-toggle');
    const checkout = offer.querySelector('.bw-pricing-purchase');
    const included = offer.querySelector('.bw-pricing-included');
    offer.classList.remove('is-dragging');
    offer.style.removeProperty('--turn');
    offer.classList.toggle('is-markers', markers);
    toggle.textContent = markers ? 'Back to checkout' : 'Scroll to see Markers';
    toggle.setAttribute('aria-expanded', String(markers));
    checkout.inert = phone.matches && markers;
    included.inert = phone.matches && !markers;
  }

  tiers.forEach(key => {
    const offer = offers.get(key);
    const toggle = offer.querySelector('.bw-page-toggle');
    const onMarkers = () => offer.classList.contains('is-markers');
    let swipe;

    toggle.addEventListener('click', () => showPage(offer, !onMarkers()));
    toggle.addEventListener('keydown', event => {
      if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      showPage(offer, event.key === 'ArrowRight');
    });
    offer.addEventListener('pointerdown', event => {
      if (!phone.matches || !event.isPrimary || event.button !== 0 || event.target.closest('select, label, a, button')) return;
      const page = offer.querySelector(onMarkers() ? '.bw-pricing-included' : '.bw-pricing-purchase');
      const rect = page.getBoundingClientRect();
      if (event.clientY < rect.top) return;
      if (event.pointerType === 'mouse') event.preventDefault();
      swipe = { id: event.pointerId, x: event.clientX, y: event.clientY, width: rect.width,
        edge: event.clientX < rect.left || event.clientX > rect.right };
      offer.setPointerCapture(event.pointerId);
    });
    offer.addEventListener('pointermove', event => {
      if (swipe?.id !== event.pointerId) return;
      const dx = swipe.x - event.clientX;
      if (Math.abs(dx) < 7 || Math.abs(dx) < Math.abs(swipe.y - event.clientY)) return;
      offer.classList.add('is-dragging');
      if (reducedMotion.matches) return;
      const progress = (onMarkers() ? 1 : 0) + dx / swipe.width;
      offer.style.setProperty('--turn', Math.max(0, Math.min(1, progress)));
    });
    offer.addEventListener('pointerup', event => {
      if (swipe?.id !== event.pointerId) return;
      const dx = swipe.x - event.clientX;
      const dy = swipe.y - event.clientY;
      const turn = Math.abs(dx) > Math.max(38, Math.abs(dy));
      const tapEdge = swipe.edge && Math.hypot(dx, dy) < 8;
      showPage(offer, turn ? dx > 0 : tapEdge ? !onMarkers() : onMarkers());
      swipe = null;
    });
    offer.addEventListener('lostpointercapture', event => {
      if (swipe?.id !== event.pointerId) return;
      swipe = null;
      showPage(offer, onMarkers());
    });
    phone.addEventListener('change', () => {
      swipe = null;
      showPage(offer, false);
    });
  });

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
    if (selected !== 'tasso') {
      const offer = offers.get(selected);
      updateOffer(offer);
      showPage(offer, false);
    }
    const box = lineup.querySelector('[data-position="center"]:not([hidden])');
    const lid = box.querySelector('.bw-lid');
    browser.inert = true;
    details.hidden = false;
    if (selected !== 'tasso') offers.get(selected).querySelector('.bw-pricing-marker-list').scrollTop = 0;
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
