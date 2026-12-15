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
const bpcVisit = 'https://start.joinprimepoint.com/bpc-157-injection';
const attributes = text => Object.fromEntries([...text.matchAll(/([\w-]+)="([^"]*)"/g)].map(match => [match[1], match[2]]));
const dataset = attrs => Object.fromEntries(Object.entries(attrs).filter(([key]) => key.startsWith('data-')).map(([key, value]) => [key.slice(5).replace(/-([a-z])/g, (_, letter) => letter.toUpperCase()), value]));
const amount = text => Number(text.match(/\$([\d,.]+)/)?.[1].replaceAll(',', ''));
const money = value => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 2 }).format(value);

function page(file, script = source, search = '') {
  const html = read(file).replace(/<!--[\s\S]*?-->/g, '');
  const events = {};
  const listen = (event, fn) => (events[event] ||= []).push(fn);
  const options = [...html.matchAll(/<option\b([^>]*)>(.*?)<\/option>/g)].map(match => {
    const attrs = attributes(match[1]);
    return { value: attrs.value, dataset: dataset(attrs), textContent: match[2], selected: /\bselected\b/.test(match[1]), hasAttribute: key => key in attrs, get text() { return this.textContent; } };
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
  const badges = [...html.matchAll(/<span data-product-starting-price="([^"]+)">([^<]+)<\/span>/g)].map(match => ({ dataset: { productStartingPrice: match[1] }, textContent: match[2], querySelector: () => null }));
  const cards = [...html.matchAll(/<span\b([^>]*data-product-card-price="[^"]+"[^>]*)>([^<]+)<\/span>/g)].map(match => ({ dataset: dataset(attributes(match[1])), textContent: match[2] }));
  const nodes = {
    '[data-product-plans]': standard ? panel : null,
    '[data-product-image]': photo, '[data-product-photo]': image,
    '[data-product-title-name]': title, '.product-plan-price strong': price,
    '.product-plan-price span': period, '.glutathione-product-spec': spec,
    '.product-plan-continue': cta,
    '.care-strip': strip
  };
  const context = vm.createContext({
    Intl, URLSearchParams, encodeURIComponent,
    window: { location: { search }, addEventListener: listen },
    document: {
      getElementById: () => select,
      querySelector: selector => { assert(selector in nodes, selector); return nodes[selector]; },
      querySelectorAll: selector => {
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
  vm.runInContext(script, context, { filename: 'product-plans.js' });
  if (custom) {
    assert(html.indexOf('js/product-plans.js') < html.indexOf('<script>'), `${file}: pricing must load before selection logic`);
    for (const match of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) vm.runInContext(match[1], context, { filename: file });
  }
  return { html, badges, cards, options, select, price, period, title, spec, thumbnail, cta, productActions, image, fire: event => (events[event] || []).forEach(fn => fn()) };
}

function verify(script, checkFallbacks = false) {
  const peptides = page('peptides.html', script);
  const catalog = page('treatments.html', script);
  assert.equal(peptides.cards.length, 6);
  assert.equal(catalog.badges.length, 15);
  for (const card of peptides.cards) {
    const { productCardPrice: id, productCardPlan: plan } = card.dataset;
    const product = page(`${id}.html`, script);
    if (plan) {
      product.select.value = plan;
      product.fire('change');
    }
    assert.equal(card.textContent, `${plan ? '' : 'From '}${product.price.textContent} / month`, id);
  }
  for (const badge of catalog.badges) {
    const id = badge.dataset.productStartingPrice;
    const product = page(`${id}.html`, script);
    const eligible = id === 'ghk-cu' ? product.options.filter(option => option.dataset.form === 'cream') : product.options;
    const prices = eligible.map(option => {
      product.select.value = option.value;
      product.fire('change');
      const total = amount(product.price.textContent);
      // The existing catalog quotes monthly rates except for the drops priced per plan.
      return option.value === '3' && id !== 'tirzepatide-tablets' ? total / 3 : total;
    }).filter(Number.isFinite);
    const expected = prices.length ? `Starting from ${money(Math.min(...prices))}` : 'Coming Soon';
    assert.equal(badge.textContent, expected, id);
    if (checkFallbacks) {
      const fallback = catalog.html.match(new RegExp(`data-product-starting-price="${id}">([^<]+)`))?.[1];
      assert.equal(fallback, 'View pricing', `${id}: badge must not duplicate a price`);
    }
    for (const option of product.options) {
      product.select.value = option.value;
      product.fire('change');
      product.fire('pageshow');
      const value = amount(option.textContent);
      assert.equal(product.price.textContent, Number.isFinite(value) ? money(value) : 'Coming Soon', `${id}: selected price`);
      if (/^\d+$/.test(option.value)) {
        assert.equal(option.textContent, `${option.value} Month Supply - ${money(value)}`, id);
        assert.equal(product.period.textContent, option.value === '1' ? '/ Month' : `/ ${option.value} Months`, id);
        if (product.cta) assert(product.cta['aria-label'].includes(`${option.value} Month Supply, ${money(value)} total`), id);
      }
      if (checkFallbacks) assert(product.html.includes('>' + option.textContent + '</option>'), `${id}: HTML and runtime labels must match`);
      if (id === 'ghk-cu') {
        assert.match(option.text, /^(Cream|Hair Foam|Injectable) · 1 Month Supply - \$[\d,.]+$/);
        assert.match(option.dataset.checkoutUrl, /^https:\/\/(?:start|begin)\.joinprimepoint\.com\/.+/, `Missing checkout for ${option.value}`);
        assert.equal(product.productActions.length, 3, 'GHK-Cu: hero, overview, and bottom CTAs must be present');
        for (const action of product.productActions) {
          assert.equal(action.hidden, false);
          const link = action.querySelector('a');
          assert.equal(link.href, option.dataset.checkoutUrl);
          assert.equal(link['aria-disabled'], undefined);
          assert.equal(link.tabindex, undefined);
          assert.equal(link['aria-label'], `Start Now with GHK-Cu ${option.text}`);
        }
        assert.equal(product.title.textContent, option.dataset.productTitle);
        assert.equal(product.thumbnail.src, product.image.src);
        assert(fs.existsSync(path.join(root, product.image.src)), `Missing ${option.dataset.form} product image`);
        if (option.dataset.form === 'hair') {
          assert.equal(product.title.textContent, 'GHK-Cu Hair Foam');
          assert.equal(product.spec.textContent, 'Contains Finasteride and latanoprost');
          assert.equal(product.image.src, 'assets/products/ghk-cu-hair-foam-glass-pump.png');
        }
      }
    }
  }
  const combo = page('bpc-157-tb4.html', script);
  assert.equal(combo.select.value, '1');
  for (const months of ['2', '1']) {
    combo.select.value = months;
    combo.fire('change');
    combo.fire('pageshow');
    const price = combo.select.selectedOptions[0].textContent.match(/\$[\d,.]+/)[0];
    assert.equal(combo.price.textContent, price);
    assert.equal(combo.period.textContent, months === '2' ? '/ 2 Months' : '/ Month');
    assert(combo.cta['aria-label'].includes(`${months} Month Supply, ${price}`));
    assert.equal(combo.cta.href, bpcVisit);
  }
  for (const id of ['glutathione', 'glutathione-nasal', 'nad-plus', 'nad-plus-nasal', 'mic-b12']) {
    const product = page(`${id}.html`, script, '?plan=single&price=1');
    assert.equal(product.select.value, '1', `${id}: paused single purchase must not reactivate`);
    assert(product.cta['aria-label'].includes('Supply'));
  }
  return { peptides, catalog };
}

const original = verify(source, true);
for (const [id, one, two, visit] of [
  ['bpc-157', 249, 489, bpcVisit],
  ['bpc-157-tb4', 349, 689, bpcVisit],
  ['mots-c', 229, 449, 'https://start.joinprimepoint.com/mots-c-injection'],
  ['semax', 249, 489, 'https://start.joinprimepoint.com/semax-nasal-spray'],
  ['epitalon', 399, 789, 'https://start.joinprimepoint.com/epithalon-injection']
]) {
  const product = page(`${id}.html`);
  assert.equal(product.cta.href, visit, id);
  const links = [...product.html.matchAll(/<a\b[^>]*>\s*<span>Start Now<\/span>/gi)];
  assert.deepEqual(links.map(([tag]) => attributes(tag).href), [visit, visit, visit], id);
  assert.equal(product.select.value, '1', id);
  assert.equal(product.price.textContent, money(one), id);
  assert.deepEqual(product.options.map(option => option.textContent), [
    `1 Month Supply - ${money(one)}`, `2 Month Supply - ${money(two)}`
  ], id);
  const extended = page(`${id}.html`, source, '?plan=2&price=1');
  assert.equal(extended.price.textContent, money(two), id);
  assert.equal(extended.period.textContent, '/ 2 Months', id);
  assert.equal(extended.cta.href, visit, id);
}
// Direct plan links select a duration and cannot override its total.
const semaglutide = page('semaglutide.html', source, '?plan=3&price=1');
assert.equal(semaglutide.price.textContent, '$297');
assert.equal(semaglutide.period.textContent, '/ 3 Months');
assert(semaglutide.cta['aria-label'].includes('$297 total for 3 Months'));
assert.equal(semaglutide.cta.href, 'https://start.joinprimepoint.com/semaglutide-injection');
semaglutide.select.value = '1';
semaglutide.fire('change');
assert.equal(semaglutide.price.textContent, '$129');
assert.equal(semaglutide.period.textContent, '/ Month');
assert(semaglutide.cta['aria-label'].includes('$129 total for 1 Month'));
assert.equal(original.catalog.badges.find(badge => badge.dataset.productStartingPrice === 'semaglutide').textContent, 'Starting from $99');
// Three-month totals include the existing discounts and any precomputed total.
for (const [id, one, three] of [
  ['semaglutide', 129, 297],
  ['semaglutide-tablets', 129, 348],
  ['tirzepatide', 199, 447],
  ['tirzepatide-tablets', 189, 357],
  ['sermorelin', 139, 387],
  ['glutathione', 129, 348],
  ['glutathione-nasal', 139, 375],
  ['mic-b12', 119, 321],
  ['nad-plus', 139, 375],
  ['nad-plus-nasal', 149, 405]
]) {
  const product = page(`${id}.html`, source, '?plan=3&price=1');
  assert.deepEqual(product.options.map(option => option.textContent), [
    `1 Month Supply - ${money(one)}`, `3 Month Supply - ${money(three)}`
  ], id);
  assert.equal(product.price.textContent, money(three), id);
  assert.equal(product.period.textContent, '/ 3 Months', id);
}
// Change every numeric rate by $7.12. All displayed prices must follow, including
// fractional amounts, without modifying a product page or either card listing.
const changed = source.replace(/rates: \{([^}]+)\}/g, (_, rates) => `rates: {${rates.replace(/: (\d+)/g, (_, cents) => `: ${Number(cents) + 712}`)}}`);
const updated = verify(changed);
for (let i = 0; i < original.catalog.badges.length; i++) {
  const oldPrice = amount(original.catalog.badges[i].textContent);
  if (Number.isFinite(oldPrice)) assert.equal(updated.catalog.badges[i].textContent, `Starting from ${money(oldPrice + 7.12)}`);
}
// The face cream sets the starting price even if the injection price changes.
verify(source.replace(/'injectable-monthly': \d+/, "'injectable-monthly': 100"));
// Switching formulations must always use that option's checkout URL.
const ghk = page('ghk-cu.html');
const creamVisit = 'https://start.joinprimepoint.com/ghk-cu-topical';
assert.deepEqual(
  ghk.options.filter(option => option.dataset.checkoutUrl === creamVisit).map(option => option.dataset.form),
  ['cream'],
  'Only GHK-Cu Cream should use the topical intake'
);
const hair = ghk.options.find(option => option.dataset.form === 'hair');
hair.dataset.checkoutUrl = 'https://example.test/hair-checkout';
for (const value of ['hair-monthly', 'cream-monthly', 'injectable-monthly', 'hair-monthly', 'cream-monthly']) {
  ghk.select.value = value;
  ghk.fire('change');
  ghk.fire('pageshow');
  const option = ghk.select.selectedOptions[0];
  for (const action of ghk.productActions) {
    const link = action.querySelector('a');
    assert.equal(action.hidden, !option.dataset.checkoutUrl);
    assert.equal(link.href, option.dataset.checkoutUrl || undefined);
    assert.equal(link['aria-disabled'], option.dataset.checkoutUrl ? undefined : 'true');
    assert.equal(link.tabindex, option.dataset.checkoutUrl ? undefined : '-1');
  }
}
assert.equal(ghk.options.find(option => option.dataset.form === 'injectable').dataset.checkoutUrl, 'https://begin.joinprimepoint.com/start-online-visit/peptides');
console.log('PASS: 21 cards, 16 product pages, price-change propagation, supply selection, CTA availability, and paused one-time plans.');
