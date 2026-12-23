(() => {
  // Paused while backend configuration is completed. To restore, enable this
  // flag and restore the "single" options in the five supporting product pages.
  const singlePurchasesEnabled = false;
  // Pricing source of truth: edit rates here when a product's cost changes.
  // Product dropdowns, selected prices, CTA labels, and catalog starting prices
  // all read these amounts. Keep prices in cents; URL parameters only select plans.
  // Rates are monthly unless priceBasis is 'plan' (the total for that duration).
  // All Treatments lists products with rates. Use forms for distinct formulations,
  // listed: false to hide a product, and image for a custom packshot (default: vial).
  const products = {
    'semaglutide': {
      name: 'Semaglutide', rates: { '1': 12900, '3': 9900 },
      category: "weight-loss",
      description: "Science-backed weight support",
      image: "assets/glp-page-pieces/semaglutide-bottle-gold-v4.png"
    },
    'semaglutide-tablets': {
      name: 'Semaglutide Sublingual Drops', rates: { '1': 12900, '3': 11600 },
      category: "weight-loss",
      description: "Science-backed weight support",
      image: "assets/glp-sublingual/semaglutide-sublingual-bottle-gold-v2.png"
    },
    'tirzepatide': {
      name: 'Tirzepatide', rates: { '1': 19900, '3': 14900 },
      category: "weight-loss",
      description: "Science-backed weight support",
      image: "assets/glp-page-pieces/tirzepatide-bottle-gold-v3.png"
    },
    'tirzepatide-tablets': {
      name: 'Tirzepatide Sublingual Drops', priceBasis: 'plan', rates: { '1': 18900, '3': 35700 },
      category: "weight-loss",
      description: "Science-backed weight support",
      image: "assets/glp-sublingual/tirzepatide-sublingual-bottle-gold-v2.png"
    },
    'sermorelin': {
      name: 'Sermorelin', rates: { '1': 13900, '3': 12900 },
      category: "metabolic-health",
      description: "Support natural growth hormone and unlock better sleep, recovery, and lean muscle",
      image: "assets/glp-page-pieces/sermorelin-bottle-navy-v3.png"
    },
    'glutathione': {
      name: 'Glutathione', singlePurchase: true, rates: { '1': 12900, '3': 11600 },
      category: "metabolic-health",
      description: "Natural antioxidant support",
      image: "assets/glp-page-pieces/glutathione-bottle-navy-v4.png"
    },
    'glutathione-nasal': {
      name: 'Glutathione Nasal Spray', singlePurchase: true, rates: { '1': 13900, '3': 12500 },
      category: "metabolic-health",
      description: "Natural antioxidant support",
      image: "assets/glp-page-pieces/glutathione-nasal-upright-navy-v3.png",
      nasal: true
    },
    'mic-b12': {
      name: 'MIC + B12', singlePurchase: true, rates: { '1': 11900, '3': 10700 },
      category: "longevity",
      description: "Support for fatigue, brain fog, and metabolic processes.",
      image: "assets/glp-page-pieces/MIC Plus B12 Bottle V2.png"
    },
    'nad-plus': {
      name: 'NAD+', singlePurchase: true, rates: { '1': 13900, '3': 12500 },
      category: "longevity",
      description: "Supports energy and metabolism",
      image: "assets/glp-page-pieces/NAD Plus Bottle Upright V3.png"
    },
    'nad-plus-nasal': {
      name: 'NAD+ Nasal', singlePurchase: true, spec: '300 mg/mL · 15 mL', rates: { '1': 14900, '3': 13500 },
      category: "longevity",
      description: "Supports energy and metabolism",
      image: "assets/glp-page-pieces/NAD Plus Nasal V2.png",
      nasal: true
    },
    'bpc-157': {
      name: 'BPC-157', priceBasis: 'plan', rates: { '1': 24900, '2': 48900 },
      category: "peptide-therapy",
      description: "Studied for its role in tissue repair"
    },
    'bpc-157-tb4': {
      name: 'BPC-157 / TB-4', priceBasis: 'plan', rates: { '1': 34900, '2': 68900 },
      category: "peptide-therapy",
      description: "Studied for its role in tissue recovery and inflammation"
    },
    'mots-c': {
      name: 'MOTS-c', priceBasis: 'plan', rates: { '1': 22900, '2': 44900 },
      category: "peptide-therapy",
      description: "Studied for its role in energy use and exercise"
    },
    'kpv': { name: 'KPV', rates: {} },
    'semax': {
      name: 'Semax Nasal', priceBasis: 'plan', rates: { '1': 24900, '2': 48900 },
      category: "peptide-therapy",
      description: "Studied for its effects on focus and memory",
      nasal: true
    },
    'epitalon': {
      name: 'Epitalon', priceBasis: 'plan', rates: { '1': 39900, '2': 78900 },
      category: "peptide-therapy",
      description: "Studied for its role in cellular aging and sleep patterns"
    },
    'ghk-cu': {
      name: 'GHK-Cu', rates: { 'cream-monthly': 13900, 'hair-monthly': 13900, 'injectable-monthly': 17900 }, startingPlans: ['cream-monthly'],
      category: "peptide-therapy",
      forms: {
        "cream-monthly": {"name":"GHK-Cu Facial Cream","image":"assets/products/ghk-cu-facial-cream-packshot.png","description":"Studied for its role in collagen production and skin repair"},
        "hair-monthly": {"name":"GHK-Cu Hair Foam","image":"assets/treatments/ghk-cu-hair-foam-packshot.png","description":"Topical foam with finasteride and latanoprost"},
        "injectable-monthly": { listed: false }
      }
    }
  };
  const money = cents => new Intl.NumberFormat('en-US', {
    style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 2
  }).format(cents / 100);
  // Supply selectors and the selected price show the full cost for the duration.
  const planTotal = (product, months) => product.rates[months] * (product.priceBasis === 'plan' ? 1 : Number(months));
  const syncOptionPrices = (select, product) => {
    for (const option of select.options) {
      const rate = product.rates[option.value === 'single' ? '1' : option.value];
      if (!Number.isFinite(rate)) continue;
      if (/^\d+$/.test(option.value)) {
        option.textContent = `${option.value} Month Supply - ${money(planTotal(product, option.value))}`;
      } else {
        // Other products keep their existing plan names, units, and wording.
        option.textContent = option.textContent.replace(/\$[\d,]+(?:\.\d+)?/, money(rate));
      }
      if (option.hasAttribute('data-price')) option.dataset.price = money(rate);
    }
  };
  window.renderTreatmentCatalog?.(products);
  document.querySelectorAll('[data-product-starting-price]').forEach(badge => {
    const product = products[badge.dataset.productStartingPrice];
    if (!product) return;
    const plan = badge.dataset.productCardPlan;
    const plans = plan ? [plan] : product.startingPlans || Object.keys(product.rates);
    const rates = plans.map(plan => product.rates[plan]).filter(Number.isFinite);
    // Program previews keep their price period and qualifying plan alongside
    // the amount. Existing single-line catalog badges retain their wording.
    const amount = badge.querySelector('[data-product-starting-price-value]');
    if (amount && rates.length) {
      // Plan cards quote a monthly price even when the rate is stored as a full plan total.
      const monthlyRate = Number(plan) > 0 ? planTotal(product, plan) / Number(plan) : Math.min(...rates);
      amount.textContent = money(monthlyRate);
      return;
    }
    badge.textContent = rates.length ? `Starting from ${money(Math.min(...rates))}` : 'View pricing';
  });
  // Product cards can show one formulation's monthly rate (including the
  // combined BPC-157 / TB-4 vial), or the lowest offered formulation.
  document.querySelectorAll('[data-product-card-price]').forEach(badge => {
    const product = products[badge.dataset.productCardPrice];
    if (!product) return;
    const plan = badge.dataset.productCardPlan;
    const plans = plan ? [plan] : product.startingPlans || Object.keys(product.rates);
    const rates = plans.map(key => product.rates[key]).filter(Number.isFinite);
    badge.textContent = rates.length
      ? `${plan ? '' : 'From '}${money(Math.min(...rates))} / month`
      : 'View pricing';
  });
  // Peptide pages keep their own formulation, photo, and availability controls.
  // Hydrate their option prices before their inline selection scripts run.
  document.querySelectorAll('[data-product-option-prices]').forEach(panel => {
    const product = products[panel.dataset.productOptionPrices];
    const select = panel.querySelector('select[name="plan"]');
    if (product && select) syncOptionPrices(select, product);
  });
  const selection = (productId, plan) => {
    if (!Object.hasOwn(products, productId)) return null;
    const product = products[productId];
    const oneTime = singlePurchasesEnabled && plan === 'single' && product.singlePurchase === true;
    const ratePlan = oneTime ? '1' : plan;
    if (!Object.hasOwn(product.rates, ratePlan)) return null;
    const months = Number(ratePlan);
    const price = planTotal(product, ratePlan);
    return { productId, name: product.name, spec: product.spec, plan, months, price, oneTime };
  };
  const params = new URLSearchParams(window.location.search);
  const panel = document.querySelector('[data-product-plans]');
  if (panel) {
    const planSelect = panel.querySelector('select[name="plan"]');
    const productId = panel.dataset.productPlans;
    if (!Object.hasOwn(products, productId)) return;
    syncOptionPrices(planSelect, products[productId]);
    const requested = selection(productId, params.get('plan'));
    if (requested) {
      planSelect.value = requested.plan;
    }
    const update = () => {
      const selected = selection(productId, planSelect.value);
      if (!selected) return;
      const details = panel.closest('.wellness-product-details, .semaglutide-details-panel');
      details.querySelector('[data-plan-price]').textContent = money(selected.price);
      const period = details.querySelector('[data-plan-period]');
      if (period) period.textContent = selected.oneTime ? 'one-time'
        : selected.months > 1 ? `/ ${selected.months} Months` : '/ Month';
      const button = panel.querySelector('[data-plan-cta]');
      if (!button) return; // Coming-soon pages still display selectable plan pricing.
      const actionLabel = button.querySelector('span').textContent.trim();
      const planLabel = selected.oneTime ? 'Single Month Purchase' : `${selected.months} Month Supply`;
      const pricePeriod = selected.oneTime ? 'one-time'
        : `total for ${selected.months} ${selected.months === 1 ? 'Month' : 'Months'}`;
      const priceLabel = `${money(selected.price)} ${pricePeriod}`;
      button.setAttribute('aria-label', `${actionLabel} with ${selected.name}, ${planLabel}, ${priceLabel}`);
    };
    panel.addEventListener('change', update);
    window.addEventListener('pageshow', update);
    update();
    document.querySelectorAll(`[data-product-start="${productId}"]`).forEach(button => {
      button.addEventListener('click', () => {
        panel.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' });
        planSelect.focus({ preventScroll: true });
      });
    });
  }
})();
