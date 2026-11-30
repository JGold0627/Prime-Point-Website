# Peptide product card grid

Replaced the landing page carousel with seven responsive product cards under **Understand your options**.

The cards use Prime Point's existing bottle-only catalog artwork, ivory/navy/gold styling, existing product-page links, and current pricing from `js/product-plans.js`. BPC-157 / TB-500 is shown as one combined vial. The six paused products retain their Coming soon status; GHK-Cu links to its formulation options. No reference-site products, prices, or shipping promises were imported.

Full existing overview and Potential function text remains inside native **What we know** disclosures. Short descriptions come from the existing treatments catalog, except the blend description identifies the single vial requested by the user. **Questions about care** links to each product's existing FAQ; these pages do not have dedicated safety-information anchors.

After the user's follow-up, the scenic photo backgrounds were replaced with the existing transparent vial/spray components from `treatments.html` and its GHK-Cu jar asset, set over a small CSS spotlight. The blend uses one vial with its combined label. All original image files remain unchanged.

Images have fixed panel dimensions at each responsive layout and do not resize when disclosures open. Shorter visual panels, compact title/description spacing, and smaller controls substantially reduce the closed card height. Each card uses the website's existing downward-scroll reveal effect.

## Files changed for this request

- `peptides.html`: replaced lineup section, changed heading, and updated CSS/script references.
- `css/peptide-catalog.css`: new responsive grid and card styling.
- `js/product-plans.js`: scoped card-price hydration, including the blend's specific rate.
- `revisions/peptide-carousel-backup/lineup-section.html`: original section snapshot.
- `revisions/peptide-carousel-backup/peptide-lineup.css`: original carousel stylesheet snapshot.
- `revisions/peptide-carousel-backup/peptide-lineup.js`: original carousel behavior snapshot.
- `revisions/peptide-carousel-backup/README.md`: section-only restoration instructions.
- `revisions/peptide-product-card-grid.md`: this change record.

The original `css/peptide-lineup.css` and `js/peptide-lineup.js` were left intact. Existing FAQ, map, hero, and site-wide animation work was preserved.

## Verification

Static checks passed for all seven cards, every product/FAQ link and asset, unique IDs, the single combined vial, unchanged full overview/function copy, and byte-for-byte carousel CSS/JS backups. A JavaScript execution check confirmed all six numeric card prices, including the blend's $349 rate, while preserving the existing treatment catalog price output. Inline and shared pricing JavaScript syntax and whitespace checks passed. CSS keeps images absolutely positioned in width-defined panels, independent of disclosure height. Live browser rendering was not available for this pass.
