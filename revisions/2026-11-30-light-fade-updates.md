# Lighter website fades

Removed the continuous whole-section dimming and the additional page-load/navigation fades. Content now has a single 600ms opacity entrance, then remains visible when scrolling in either direction. Initial viewport content stays clear immediately. Backgrounds, videos, sticky layouts, forms, maps and FAQ sizing retain their existing behavior.

This is an interim reduction of the heavy effect, not a verified identical copy of New Solutions. The reference page's readable content was available, but its animation source and live browser behavior could not be inspected. One source-fetch attempt was blocked by automatic review because it attempted unrelated telemetry; direct requests to the intended site timed out.

## Changed files

Shared implementation:

- `script.js`
- `css/global.css`
- `js/peptide-states.js`
- `js/care-path.js`
- `styles.css` (shared stylesheet version)

Pages with refreshed asset versions (bloodwork also has an updated implementation comment):

- `blood-work.html`
- `bpc-157.html`
- `bpc-157-tb4.html`
- `cancellation-policy.html`
- `contact.html`
- `epitalon.html`
- `faq.html`
- `forgot-password.html`
- `forgot-username.html`
- `ghk-cu.html`
- `glutathione.html`
- `glutathione-nasal.html`
- `index.html`
- `kpv.html`
- `member-home.html`
- `mic-b12.html`
- `mots-c.html`
- `nad-plus.html`
- `nad-plus-nasal.html`
- `peptides.html`
- `prime-point-difference.html`
- `privacy-policy.html`
- `semaglutide.html`
- `semaglutide-tablets.html`
- `semax.html`
- `sermorelin.html`
- `shipping-policy.html`
- `supplement-planning.html`
- `telehealth-consent.html`
- `terms-of-service.html`
- `tirzepatide.html`
- `tirzepatide-tablets.html`
- `treatments.html`

Change record:

- `revisions/2026-11-30-light-fade-updates.md`

## Verification

- JavaScript syntax checks passed for all three edited scripts.
- Simulated DOM/observer checks passed for one-time entrances, restored scroll positions, tall content, hidden tabs, keyboard focus, anchors, reduced motion and no-observer fallback.
- All 33 public pages use the updated shared assets; page content is unchanged apart from asset versions and the bloodwork implementation comment.
- Whitespace checks passed.
- No live browser rendering was available for visual comparison with the reference.
