// Run from anywhere: node scripts/check-product-pricing.cjs
// Exercises the real pricing and inline page scripts with small DOM fixtures.
// Price-change scenarios run in memory and never modify the website files.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const source = read('js/product-plans.js');
const peptideVisit = 'https://start.joinprimepoint.com/peptide-therapy';
const attributes = text => Object.fromEntries([...text.matchAll(/([\w-]+)="([^"]*)"/g)].map(match => [match[1], match[2]]));
const dataset = attrs => Object.fromEntries(Object.entries(attrs).filter(([key]) => key.startsWith('data-')).map(([key, value]) => [key.slice(5).replace(/-([a-z])/g, (_, letter) => letter.toUpperCase()), value]));
const money = value => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: Number.isInteger(value) ? 0 : 2 }).format(value);

// treatments.js generates cards from a single template before product-plans.js
// formats their prices. Run both scripts so a missing or mislinked card fails.
class Art {
  classList = { add() {} };
  setAttribute() {}
  append() {}
}

function catalogCard() {
  const badge = { dataset: {}, querySelector: () => null };
  const children = {
    '.treatment-card-price span': badge,
    '.treatment-card-visual': new Art(),
    h2: {}, p: {}
  };
  return { dataset: {}, badge, querySelector: selector => children[selector] };
}

function page(file, script = source, search = '') {
  const html = read(file).replace(/<!--[\s\S]*?-->/g, '');
  const events = {};
  const listen = (event, fn) => (events[event] ||= []).push(fn);
  const options = [...html.matchAll(/<option\b([^>]*)>(.*?)<\/option>/g)].map(match => {
    const attrs = attributes(match[1]);
    return { value: attrs.value, dataset: dataset(attrs), textContent: match[2], fallback: match[2], selected: /\bselected\b/.test(match[1]), hasAttribute: key => key in attrs, get text() { return this.textContent; } };
  });
  const select = {
    options, value: (options.find(option => option.selected) || options[0])?.value,
    get selectedOptions() { return options.filter(option => option.value === this.value); },
    addEventListener: listen
  };
  const price = {}, period = {}, spec = {}, title = {}, image = {}, thumbnail = {};
  const makeCta = markup => ({ ...attributes(markup), querySelector: () => ({ textContent: 'Get Started' }), setAttribute(key, value) { this[key] = value; }, removeAttribute(key) { delete this[key]; } });
  const ctaMatch = html.match(/<(?:a|button)\b[^>]*(?:data-plan-cta|class="wellness-product-cta product-plan-continue")[^>]*>/);
  const cta = ctaMatch ? makeCta(ctaMatch[0]) : null;
  const productActions = [...html.matchAll(/<div\b[^>]*\bdata-ghk-product-action\b[^>]*>\s*(<a\b[^>]*>)/g)].map((match, index) => {
    const actionCta = index === 0 ? cta : makeCta(match[1]);
    return { hidden: false, querySelector: () => actionCta };
  });
  const photo = { dataset: dataset(attributes(html.match(/<button[^>]+data-product-image[^>]+>/)?.[0] || '')), setAttribute() {}, querySelector: () => thumbnail, click() {} };
  const track = { firstElementChild: { cloneNode: () => ({ setAttribute() {} }) }, append() {} };
  const strip = { querySelector: () => track, classList: { add() {} } };
  const standard = html.match(/data-product-plans="([^"]+)"/)?.[1];
  const custom = html.match(/data-product-option-prices="([^"]+)"/)?.[1];
  const panel = {
    dataset: { productPlans: standard, productOptionPrices: custom },
    querySelector: selector => selector === 'select[name="plan"]' ? select : cta,
    closest: () => ({ querySelector: selector => selector === '[data-plan-price]' ? price : period }),
    addEventListener: listen
  };
  const catalog = [];
  const badges = [...html.matchAll(/<li\b([^>]*data-product-starting-price="[^"]+"[^>]*)>([\s\S]*?)<\/li>/g)].map(match => {
    const fallback = match[2].match(/<strong data-product-starting-price-value>([^<]+)<\/strong>\s*\/\s*Month/)[1];
    const amount = { textContent: fallback };
    return { dataset: dataset(attributes(match[1])), fallback, amount, querySelector: selector => selector === '[data-product-starting-price-value]' ? amount : null };
  });
  const cards = [...html.matchAll(/<span\b([^>]*data-product-card-price="[^"]+"[^>]*)>([^<]+)<\/span>/g)].map(match => ({ dataset: dataset(attributes(match[1])), textContent: match[2] }));
  const nodes = {
    '[data-product-plans]': standard ? panel : null,
    '[data-product-image]': photo, '[data-product-photo]': image,
    '[data-product-title-name]': title, '.product-plan-price strong': price,
    '.product-plan-price span': period, '.glutathione-product-spec': spec,
    '.product-plan-continue': cta,
    '.care-strip': strip,
    '.treatments-catalog': { append(card) { catalog.push(card); badges.push(card.badge); } },
    '#treatment-card-template': { content: { firstElementChild: { cloneNode: catalogCard } } }
  };
  const context = vm.createContext({
    Intl, URLSearchParams, encodeURIComponent, Image: Art,
    window: { location: { search, hash: '' }, addEventListener: listen },
    document: {
      createElementNS: () => new Art(),
      getElementById: () => select,
      querySelector: selector => { assert(selector in nodes, selector); return nodes[selector]; },
      querySelectorAll: selector => {
        if (selector === '[data-treatment-category]') return catalog;
        if (selector === '.treatments-filter' || selector.startsWith('.pp-footer-medications ')) return [];
        if (selector === '[data-product-starting-price]') return badges;
        if (selector === '[data-product-card-price]') return cards;
        if (selector === '[data-product-option-prices]') return custom ? [panel] : [];
        if (selector === '[data-product-photo], .peptide-standard-vial img') return [image];
        if (selector === '[data-ghk-product-action]') return productActions;
        if (selector.startsWith('[data-product-start=')) return [];
        throw new Error(`Unexpected selector: ${selector}`);
      }
    }
  });
  assert(/<script src="js\/product-plans\.js\?v=\d+"><\/script>/.test(html), `${file}: missing shared pricing script`);
  if (file === 'treatments.html') {
    assert.match(html, /id="treatment-card-template"/);
    assert.match(html, /src="treatments\.js[^"]*"[\s\S]*src="js\/product-plans\.js/);
    vm.runInContext(read('treatments.js'), context, { filename: 'treatments.js' });
  }
  vm.runInContext(script, context, { filename: 'product-plans.js' });
  if (custom) {
    assert(html.indexOf('js/product-plans.js') < html.indexOf('<script>'), `${file}: pricing must load before selection logic`);
    for (const match of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) vm.runInContext(match[1], context, { filename: file });
  }
  return { html, badges, cards, catalog, options, select, price, period, title, spec, thumbnail, cta, productActions, image, fire: event => (events[event] || []).forEach(fn => fn()) };
}

// Reference plan totals in dollars. The displayed price must be the total
// divided by the selected duration, regardless of how the rate is stored.
const supplies = {
  'semaglutide': [129, 3, 297, 'semaglutide-injection'],
  'semaglutide-tablets': [129, 3, 348, 'semaglutide-sublingual'],
  'tirzepatide': [199, 3, 447, 'tirzepatide-injection'],
  'tirzepatide-tablets': [189, 3, 357, null],
  'sermorelin': [139, 3, 387, 'sermorelin-injection'],
  'glutathione': [129, 3, 348, 'glutathione-injection'],
  'glutathione-nasal': [139, 3, 375, 'glutathione-nasal-spray'],
  'mic-b12': [119, 3, 321, 'lipo-b-injection'],
  'nad-plus': [139, 3, 375, 'nad-injection'],
  'nad-plus-nasal': [149, 3, 405, 'nad-nasal-spray'],
  'bpc-157': [249, 2, 489, 'peptide-therapy'],
  'bpc-157-tb4': [349, 2, 689, 'peptide-therapy'],
  'mots-c': [229, 2, 449, 'peptide-therapy'],
  'semax': [249, 2, 489, 'peptide-therapy'],
  'epitalon': [399, 2, 789, 'peptide-therapy']
};

function verify(script, bump = 0) {
  const starting = new Map();
  const peptides = page('peptides.html', script);
  const { catalog } = page('treatments.html', script);
  for (const [id, [one, months, total, route]] of Object.entries(supplies)) {
    const file = id + '.html';
    const product = page(file, script);
    const visit = route && 'https://start.joinprimepoint.com/' + route;
    const storedAsTotal = months === 2 || id === 'tirzepatide-tablets';
    const monthly = {
      1: one + bump,
      [months]: (total + (storedAsTotal ? bump : bump * months)) / months
    };
    starting.set(file, money(Math.min(...Object.values(monthly))));
    const checkSelection = (state, plan) => {
      const price = money(monthly[plan]);
      assert.equal(state.select.value, String(plan), id);
      assert.equal(state.price.textContent, price, id + ' selected price');
      assert.equal(state.period.textContent, '/ Month', id + ' selected period');
      if (visit) {
        assert.equal(state.cta.href, visit, id);
        assert(state.cta['aria-label'].includes(plan + ' Month Supply'), id);
        assert(state.cta['aria-label'].includes(price + ' per month'), id + ' accessible price');
      } else {
        assert.equal(state.cta, null, id + ' must stay unavailable');
      }
    };
    checkSelection(product, 1);
    checkSelection(page(file, script, '?plan=' + months + '&price=1'), months);
    checkSelection(page(file, script, '?plan=single&price=1'), 1);
    assert.deepEqual(product.options.map(option => option.value), ['1', String(months)], id);
    if (!bump) {
      assert(product.html.includes('<strong data-plan-price>' + money(one) + '</strong><span data-plan-period>/ Month</span>'), id);
      const visits = [...product.html.matchAll(/<a\b[^>]*href="(https:\/\/(?:start|begin)\.joinprimepoint\.com\/[^"]+)"/g)].map(m => m[1]);
      if (visit) {
        assert(visits.length && visits.every(href => href === visit), id + ' checkout destinations');
        if (visit === peptideVisit) assert.equal(visits.length, 3, id);
      } else {
        assert.equal(visits.length, 0, id);
        assert.equal((product.html.match(/aria-disabled="true"[^>]*>Coming soon<\/a>/g) || []).length, 8, id);
      }
    }
    for (const option of product.options) {
      const expected = option.value + ' Month Supply - ' + money(monthly[option.value]) + ' / Month';
      assert.equal(option.textContent, expected, id + ' menu');
      if (!bump) assert.equal(option.fallback, expected, id + ' HTML fallback');
    }
    for (const plan of [months, 1]) {
      product.select.value = String(plan);
      product.fire('change');
      checkSelection(product, plan);
      product.fire('pageshow');
      checkSelection(product, plan);
    }
    if (/^(semaglutide|tirzepatide)/.test(id)) {
      const comparison = product.html.match(/<section class="sema-quality"[^>]*>[\s\S]*?<\/section>/)?.[0];
      assert(comparison, id + ' missing care comparison');
      const action = comparison.match(/<a\b([^>]*)>(.*?)<\/a>/);
      assert(action, id + ' missing comparison action');
      const attrs = attributes(action[1]);
      if (visit) {
        assert.equal(attrs.href, visit, id + ' comparison destination');
        assert.match(action[2], /^Get Started/);
      } else {
        assert.equal(attrs.href, undefined);
        assert.equal(attrs['aria-disabled'], 'true');
        assert.equal(action[2], 'Coming soon');
      }
      assert.deepEqual(product.badges.map(b => b.dataset.productCardPlan), ['1', '3'], id);
      for (const badge of product.badges) {
        assert.equal(badge.dataset.productStartingPrice, id);
        const price = money(monthly[badge.dataset.productCardPlan]);
        assert.equal(badge.amount.textContent, price, id + ' closing card');
        if (!bump) assert.equal(badge.fallback, price, id + ' closing card fallback');
      }
    }
  }

  const ghk = page('ghk-cu.html', script);
  assert.equal(ghk.productActions.length, 3);
  assert.deepEqual(ghk.options.map(o => o.dataset.form), ['cream', 'hair', 'injectable']);
  const visits = { cream: 'ghk-cu-topical', hair: 'ghk-cu-finasteride-latanoprost-hair-foam', injectable: 'peptide-therapy' };
  for (const option of ghk.options) {
    const form = option.dataset.form;
    const price = money((form === 'injectable' ? 179 : 139) + bump);
    const visit = 'https://start.joinprimepoint.com/' + visits[form];
    if (form !== 'injectable') starting.set('ghk-cu.html?plan=' + option.value, price);
    ghk.select.value = option.value;
    ghk.fire('change');
    ghk.fire('pageshow');
    assert.equal(ghk.price.textContent, price);
    assert.equal(ghk.period.textContent, '/ Month');
    assert.match(option.text, /^(Cream|Hair Foam|Injectable) \u00b7 1 Month Supply - /);
    assert(option.text.endsWith(price + ' / Month'));
    if (!bump) assert.equal(option.fallback, option.text);
    assert.equal(option.dataset.checkoutUrl, visit);
    for (const action of ghk.productActions) {
      const link = action.querySelector('a');
      assert.equal(action.hidden, false);
      assert.equal(link.href, visit);
      assert.equal(link['aria-disabled'], undefined);
      assert.equal(link.tabindex, undefined);
      assert.equal(link['aria-label'], 'Start Now with GHK-Cu ' + option.text);
    }
    assert.equal(ghk.title.textContent, option.dataset.productTitle);
    assert.equal(ghk.thumbnail.src, ghk.image.src);
    assert(fs.existsSync(path.join(root, ghk.image.src.split('?')[0])), 'Missing image for ' + form);
    if (form === 'hair') {
      assert.equal(ghk.title.textContent, 'GHK-Cu Hair Foam');
      assert.equal(ghk.spec.textContent, 'Contains Finasteride and latanoprost');
      assert.equal(ghk.image.src, 'assets/products/ghk-cu-hair-foam-glass-pump.png');
    }
  }
  assert.equal(peptides.cards.length, 6);
  for (const card of peptides.cards) {
    const { productCardPrice: id, productCardPlan: plan } = card.dataset;
    const price = id === 'ghk-cu' ? 139 : supplies[id][0];
    assert.equal(card.textContent, (plan ? '' : 'From ') + money(price + bump) + ' / month', id);
  }
  assert.deepEqual(catalog.map(card => card.href).sort(), [...starting.keys()].sort());
  for (const card of catalog) {
    assert.equal(card.badge.textContent, 'From ' + starting.get(card.href) + ' / Month', card.href);
  }
}

verify(source);
// Increase stored amounts by $7.12 in memory. Both month-based and total-based
// plans must refresh their labels and associated cards, including partial cents.
const changed = source.replace(/rates: \{([^}]+)\}/g, (_, rates) =>
  'rates: {' + rates.replace(/: (\d+)/g, (_, cents) => ': ' + (Number(cents) + 712)) + '}');
verify(changed, 7.12);

// The face cream sets the starting price even if injection becomes cheaper.
const cheaperInjection = source.replace(/'injectable-monthly': \d+/, "'injectable-monthly': 100");
const cream = page('peptides.html', cheaperInjection).cards.find(card => card.dataset.productCardPrice === 'ghk-cu');
assert.equal(cream.textContent, 'From $139 / month');

// A changed formulation link must propagate to all three actions on reselection.
const ghk = page('ghk-cu.html', source, '?plan=hair-monthly');
assert.equal(ghk.select.value, 'hair-monthly');
ghk.select.selectedOptions[0].dataset.checkoutUrl = 'https://example.test/hair-checkout';
for (const value of ['cream-monthly', 'injectable-monthly', 'hair-monthly', 'cream-monthly']) {
  ghk.select.value = value;
  ghk.fire('change');
  ghk.fire('pageshow');
  for (const action of ghk.productActions) {
    assert.equal(action.querySelector('a').href, ghk.select.selectedOptions[0].dataset.checkoutUrl);
  }
}
assert.equal(page('kpv.html').options[0].textContent, 'KPV plan');
console.log('PASS: Monthly supplies, catalog and product cards, rate changes, selection, checkout destinations and unavailable plans.');
