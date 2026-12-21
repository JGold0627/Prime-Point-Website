function treatmentArt(product) {
  const style = product.nasal ? 'nasal' : product.category === 'weight-loss' ? 'weight' : '';
  let art;
  if (product.image) {
    art = new Image();
    art.src = product.image;
    art.alt = '';
  } else {
    const svg = tag => document.createElementNS('http://www.w3.org/2000/svg', tag);
    art = svg('svg');
    art.setAttribute('viewBox', '0 0 1024 1536');
    art.setAttribute('aria-hidden', 'true');
    const use = svg('use');
    use.setAttribute('href', product.nasal ? '#catalog-peptide-spray' : '#catalog-peptide-vial');
    const text = svg('text');
    text.setAttribute('x', product.nasal ? 510 : 517);
    text.setAttribute('y', product.nasal ? 1125 : 947);
    text.textContent = product.label || product.name.replace(/ Nasal$/, '').toUpperCase();
    if (text.textContent.length > 10) {
      text.setAttribute('textLength', '390');
      text.setAttribute('lengthAdjust', 'spacingAndGlyphs');
    }
    art.append(use, text);
  }
  art.classList.add('treatment-card-product');
  if (style) art.classList.add('treatment-card-product--' + style);
  return art;
}

// Populate before product-plans.js hydrates the price badges.
window.renderTreatmentCatalog = products => {
  const catalog = document.querySelector('.treatments-catalog');
  const template = document.querySelector('#treatment-card-template');
  for (const [id, product] of Object.entries(products)) {
    if (product.listed === false) continue;
    const plans = product.forms ? Object.keys(product.rates) : [null];
    for (const plan of plans) {
      const rates = plan ? [product.rates[plan]] : Object.values(product.rates);
      if (!rates.some(Number.isFinite)) continue;
      const item = plan ? { ...product, ...product.forms[plan] } : product;
      if (item.listed === false) continue;
      const card = template.content.firstElementChild.cloneNode(true);
      card.href = id + '.html' + (plan ? '?plan=' + encodeURIComponent(plan) : '');
      card.dataset.treatmentCategory = item.category || 'other';
      const badge = card.querySelector('.treatment-card-price span');
      badge.dataset.productStartingPrice = id;
      if (plan) badge.dataset.productCardPlan = plan;
      card.querySelector('.treatment-card-visual').append(treatmentArt(item));
      card.querySelector('h2').textContent = item.name;
      card.querySelector('p').textContent = item.description || '';
      catalog.append(card);
    }
  }

  const treatmentFilters = document.querySelectorAll(".treatments-filter");
  const treatmentCards = document.querySelectorAll("[data-treatment-category]");

  treatmentFilters.forEach((filter) => {
    filter.addEventListener("click", () => {
      const selectedCategory = filter.id || "all";

      treatmentFilters.forEach((option) => {
        const isSelected = option === filter;
        option.classList.toggle("is-active", isSelected);
        option.setAttribute("aria-pressed", String(isSelected));
      });

      treatmentCards.forEach((card) => {
        card.hidden = selectedCategory !== "all"
          && card.dataset.treatmentCategory !== selectedCategory;
      });
    });
  });

  const syncTreatmentCategoryLink = () => {
    const requestedCategory = window.location.hash.slice(1);
    // Keep older shared category links working after the label change.
    const category = requestedCategory === "energy-recovery" ? "longevity" : requestedCategory;
    const filter = Array.from(treatmentFilters).find((item) => item.id === category && category);
    if (filter) filter.click();
  };

  window.addEventListener("hashchange", syncTreatmentCategoryLink);
  document.querySelectorAll('.pp-footer-medications a[href*="treatments.html#"]').forEach((link) => {
    link.addEventListener("click", () => {
      const filter = document.getElementById(link.hash.slice(1));
      if (filter) filter.click();
    });
  });
  syncTreatmentCategoryLink();
};
