# Peptide maps and shared scroll fades

- Imported the peptide states section above the FAQs on all seven individual peptide pages. The map preserves its 36 served, 9 in-progress and 5 not-yet-licensed states, animation, legend and expandable list.
- Changed the shared section fades to follow scroll progress with a broad, smooth blend between adjacent sections. Long sections remain fully visible through their reading area.
- Preserved section dimensions and sticky layouts. Keyboard focus, anchors, reduced motion and printing retain readable content.
- Map and care-path animations wait for their section to become visible.
- Refreshed shared asset versions across all 33 public pages.

## Changed files

Shared implementation:

- `script.js`
- `css/global.css`
- `css/home.css`
- `css/peptide-states.css`
- `js/peptide-states.js`
- `js/care-path.js`
- `styles.css`

Individual peptide pages with the map import and refreshed shared asset references:

- `bpc-157.html`
- `bpc-157-tb4.html`
- `mots-c.html`
- `kpv.html`
- `semax.html`
- `ghk-cu.html`
- `epitalon.html`

Other pages with refreshed shared asset references (bloodwork also has an updated implementation comment):

- `blood-work.html`
- `cancellation-policy.html`
- `contact.html`
- `faq.html`
- `forgot-password.html`
- `forgot-username.html`
- `glutathione-nasal.html`
- `glutathione.html`
- `index.html`
- `member-home.html`
- `mic-b12.html`
- `nad-plus-nasal.html`
- `nad-plus.html`
- `peptides.html`
- `prime-point-difference.html`
- `privacy-policy.html`
- `semaglutide-tablets.html`
- `semaglutide.html`
- `sermorelin.html`
- `shipping-policy.html`
- `supplement-planning.html`
- `telehealth-consent.html`
- `terms-of-service.html`
- `tirzepatide-tablets.html`
- `tirzepatide.html`
- `treatments.html`

Change record:

- `revisions/2026-11-29-map-and-fade-updates.md`

## Verification

- Map imports checked for exact source coverage, routes, unique IDs, FAQ placement and preservation of existing content.
- JavaScript syntax and whitespace checks passed.
- Simulated scroll/DOM checks passed for continuous opacity, forward/reverse scrolling, no blank midpoint, tall sections, rapid scrolling, focus, anchors, reduced motion and accordion height changes.
- All 33 public pages use the updated shared assets; existing page content was preserved apart from the requested map imports and an implementation comment.
- Browser rendering was not available in this session; visual feel should be reviewed on the local pages.
