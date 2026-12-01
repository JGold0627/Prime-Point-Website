(() => {
  const root = document.querySelector('[data-bloodwork-pricing]');
  if (!root) return;

  const formatButtons = [...root.querySelectorAll('[data-bw-format]')];
  const formatSelect = root.querySelector('[data-bw-format-select]');
  const formatPanels = [...root.querySelectorAll('[data-bw-format-panel]')];
  const tierButtons = [...root.querySelectorAll('[data-bw-tier]')];
  const tierSelect = root.querySelector('[data-bw-tier-select]');
  const offers = [...root.querySelectorAll('[data-bw-offer]')];
  const cardNav = root.querySelector('[data-bw-card-nav]');
  const cardButtons = [...root.querySelectorAll('[data-bw-card]')];
  const compactCards = window.matchMedia('(max-width: 900px)');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const audiences = { men: 'Men\u2019s', women: 'Women\u2019s' };
  let currentAudience = 'men';
  const labels = { quest: 'Quest', mobile: 'Mobile Phlebotomy' };
  const notes = {
    quest: 'Collection at a Quest location.',
    mobile: 'Blood collection by a mobile phlebotomist.'
  };
  const money = amount => new Intl.NumberFormat('en-US', {
    style: 'currency', currency: 'USD', maximumFractionDigits: 0
  }).format(amount);

  const activeOffer = () => offers.find(offer => !offer.hidden);

  function updateCardView(offer = activeOffer()) {
    if (!offer || !compactCards.matches || !offer.clientWidth) return;
    const maxScroll = offer.scrollWidth - offer.clientWidth;
    const showingTests = maxScroll > 0 && offer.scrollLeft > maxScroll / 2;
    const purchase = offer.querySelector('.bw-pricing-purchase');
    // Keep both cards level with pricing; long marker lists scroll inside the details card.
    const trackStyle = getComputedStyle(offer);
    const height = purchase.offsetHeight +
      parseFloat(trackStyle.paddingTop) + parseFloat(trackStyle.paddingBottom);
    offer.style.setProperty('--bw-card-height', `${purchase.offsetHeight}px`);
    offer.style.setProperty('--bw-card-track-height', `${Math.ceil(height)}px`);
    offer.querySelector('.bw-pricing-marker-list').setAttribute('tabindex', showingTests ? '0' : '-1');
    cardButtons.forEach(button => {
      const testsButton = button.dataset.bwCard === 'tests';
      button.setAttribute('aria-pressed', String(testsButton === showingTests));
      button.setAttribute('aria-controls', `${offer.id}-${testsButton ? 'tests' : 'pricing'}`);
    });
  }

  function resetCardView() {
    const offer = activeOffer();
    if (!offer) return;
    offer.scrollLeft = 0;
    offer.querySelector('.bw-pricing-marker-list').scrollTop = 0;
    requestAnimationFrame(() => updateCardView(offer));
  }

  function goToCard(tests) {
    const offer = activeOffer();
    if (!offer || !compactCards.matches) return;
    offer.scrollTo({
      left: tests ? offer.scrollWidth - offer.clientWidth : 0,
      behavior: reducedMotion.matches ? 'instant' : 'smooth'
    });
  }

  function setCardLayout() {
    if (cardNav) cardNav.hidden = !compactCards.matches;
    offers.forEach(offer => {
      const markers = offer.querySelector('.bw-pricing-marker-list');
      if (compactCards.matches) {
        offer.setAttribute('tabindex', '0');
        markers.setAttribute('tabindex', '-1');
      }
      else {
        offer.removeAttribute('tabindex');
        markers.removeAttribute('tabindex');
        offer.style.removeProperty('--bw-card-height');
        offer.style.removeProperty('--bw-card-track-height');
      }
    });
    resetCardView();
  }

  function showFormat(format) {
    if (!formatButtons.some(button => button.dataset.bwFormat === format)) return;
    if (formatSelect) formatSelect.value = format;
    const target = format === 'tasso' ? 'tasso' : 'lab';
    if (Object.hasOwn(audiences, format)) currentAudience = format;
    formatButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.bwFormat === format)));
    formatPanels.forEach(panel => {
      panel.hidden = panel.dataset.bwFormatPanel !== target;
      if (panel.dataset.bwFormatPanel === 'lab') {
        panel.setAttribute('aria-label', `${audiences[currentAudience]} Lab & Mobile Panels`);
      }
    });
    offers.forEach(updateOffer);
    resetCardView();
  }

  function showTier(tier) {
    if (!offers.some(offer => offer.dataset.bwOffer === tier)) return;
    if (tierSelect) tierSelect.value = tier;
    tierButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.bwTier === tier)));
    offers.forEach(offer => { offer.hidden = offer.dataset.bwOffer !== tier; });
    resetCardView();
  }

  function updateOffer(offer) {
    const method = offer.querySelector('[data-bw-collection]').value;
    const amount = Number(offer.getAttribute(`data-${currentAudience}-${method}`) ?? offer.dataset[method]);
    if (!Object.hasOwn(labels, method) || !Number.isFinite(amount)) return;
    offer.querySelector('[data-bw-price]').textContent = money(amount);
    offer.querySelector('[data-bw-method-note]').textContent = notes[method];
    const audience = audiences[currentAudience];
    offer.querySelector('[data-bw-audience]').textContent = audience;
    offer.querySelectorAll('[data-bw-marker-audience]').forEach(marker => {
      marker.hidden = marker.dataset.bwMarkerAudience !== currentAudience;
    });
    const name = `${audience} ${offer.dataset.name}`;
    offer.querySelector('[data-bw-choose]')?.setAttribute('aria-label', `Choose ${name}, ${labels[method]}, ${money(amount)}`);
  }

  formatButtons.forEach(button => button.addEventListener('click', () => showFormat(button.dataset.bwFormat)));
  formatSelect?.addEventListener('change', () => showFormat(formatSelect.value));
  tierButtons.forEach(button => button.addEventListener('click', () => showTier(button.dataset.bwTier)));
  tierSelect?.addEventListener('change', () => showTier(tierSelect.value));

  document.querySelectorAll('[data-bw-start-basic]').forEach(link => {
    link.addEventListener('click', () => {
      const basic = offers.find(offer => offer.dataset.bwOffer === 'basic');
      if (!basic) return;
      // Show the collection option and panel advertised by the $149 hero CTA.
      basic.querySelector('[data-bw-collection]').value = 'quest';
      showFormat('men');
      showTier('basic');
    });
  });

  offers.forEach(offer => {
    offer.querySelector('.bw-pricing-purchase').id = `${offer.id}-pricing`;
    offer.querySelector('.bw-pricing-copy').id = `${offer.id}-tests`;
    let scrollFrame = 0;
    offer.addEventListener('scroll', () => {
      if (scrollFrame) return;
      scrollFrame = requestAnimationFrame(() => {
        scrollFrame = 0;
        updateCardView(offer);
      });
    }, { passive: true });
    offer.addEventListener('keydown', event => {
      // Leave native collection-select arrow keys alone.
      if (event.target !== offer || !compactCards.matches) return;
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
      event.preventDefault();
      goToCard(event.key === 'ArrowRight');
    });
    offer.querySelector('[data-bw-collection]').addEventListener('change', () => updateOffer(offer));
    updateOffer(offer);
  });
  cardButtons.forEach(button => button.addEventListener('click', () => goToCard(button.dataset.bwCard === 'tests')));
  if ('ResizeObserver' in window) {
    const cardResize = new ResizeObserver(() => updateCardView());
    offers.forEach(offer => cardResize.observe(offer.querySelector('.bw-pricing-purchase')));
  } else {
    window.addEventListener('resize', () => updateCardView());
  }
  compactCards.addEventListener('change', setCardLayout);
  setCardLayout();
  const requestedPanel = new URLSearchParams(window.location.search).get('panel');
  if (requestedPanel === 'tasso') showFormat('tasso');
  else if (requestedPanel) showTier(requestedPanel);
  window.addEventListener('pageshow', () => {
    const selected = formatButtons.find(button => button.getAttribute('aria-pressed') === 'true');
    showFormat(selected?.dataset.bwFormat ?? 'men');
    const selectedTier = tierButtons.find(button => button.getAttribute('aria-pressed') === 'true');
    showTier(selectedTier?.dataset.bwTier ?? 'advanced');
  });
})();
