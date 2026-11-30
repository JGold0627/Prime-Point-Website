# Original peptide carousel

This folder preserves the carousel that preceded the product-card grid on `peptides.html`.

Saved files:

- `lineup-section.html`: the complete original section, including all seven profiles, copy, templates, and fallback links.
- `peptide-lineup.css`: the carousel stylesheet at the time of replacement.
- `peptide-lineup.js`: the carousel behavior at the time of replacement.

To restore the carousel without reverting later changes elsewhere on the page:

1. Replace only the `<section id="peptide-lineup">` section in `peptides.html` with `lineup-section.html`.
2. Restore the saved stylesheet to `css/peptide-lineup.css` and the script to `js/peptide-lineup.js` if those original files have since changed.
3. Replace the `css/peptide-catalog.css` stylesheet reference (including its current version suffix) with `css/peptide-lineup.css?v=14`.
4. Replace the `js/product-plans.js?v=20261130-peptide-cards` script reference with `js/peptide-lineup.js?v=14`. Keep the pricing script if a later feature also needs it.
5. Set `#lineup-title` to the latest approved heading, **Understand your options**. The snapshot keeps the old heading for a faithful record.

The original carousel files also remain in their original locations. The grid's shared pricing enhancement can stay; it only runs for elements with `data-product-card-price`.
