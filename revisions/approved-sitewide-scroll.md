# Approved sitewide scroll animation

The approved peptide-page entrance is now the shared default across all 33 active website pages: a 1.3-second fade and gentle upward lift (32px on desktop, 22px on small screens). It plays on downward passes, stays static going up, and rearms after content moves fully below the viewport for a later downward pass.

The peptide hero's existing 100ms and 180ms delays remain. GLP scrolling tickers retain their independent animation, and bloodwork's desktop sticky guide retains its opaque stacked cards. Reduced-motion, print, focus and hash navigation remain accessible. Asset version references were refreshed on every active page, including the legacy stylesheet entrypoint.

Validation: JavaScript syntax and whitespace checks passed. Controller mock checks cover default downward-only behavior, upward reversal, replay after returning to the top or jumping, tall content, explicit modes, focus/hash navigation, reduced motion and missing IntersectionObserver. Content comparisons verify that all 33 pages retain their existing copy, links, maps, pricing and anchors. Rendered browser validation was unavailable in this session. Changes are in the local website files.

## Modified files

Shared implementation and page-specific animation safeguards:

- `script.js`
- `css/global.css`
- `css/peptides.css`
- `css/bloodwork-guide.css`
- `styles.css`

Pages with refreshed asset references (the four GLP pages also exclude their existing scrolling ticker from the content entrance):

- `blood-work.html`
- `bpc-157-tb4.html`
- `bpc-157.html`
- `cancellation-policy.html`
- `contact.html`
- `epitalon.html`
- `faq.html`
- `forgot-password.html`
- `forgot-username.html`
- `ghk-cu.html`
- `glutathione-nasal.html`
- `glutathione.html`
- `index.html`
- `kpv.html`
- `member-home.html`
- `mic-b12.html`
- `mots-c.html`
- `nad-plus-nasal.html`
- `nad-plus.html`
- `peptides.html`
- `prime-point-difference.html`
- `privacy-policy.html`
- `semaglutide-tablets.html`
- `semaglutide.html`
- `semax.html`
- `sermorelin.html`
- `shipping-policy.html`
- `supplement-planning.html`
- `telehealth-consent.html`
- `terms-of-service.html`
- `tirzepatide-tablets.html`
- `tirzepatide.html`
- `treatments.html`

Change record:

- `revisions/approved-sitewide-scroll.md`
