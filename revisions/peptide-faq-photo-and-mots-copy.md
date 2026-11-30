# Peptide FAQ layout and MOTS-c copy

- The peptide landing-page FAQ now places its eight questions on the left and a new, reference-inspired generated editorial bottle image on the right. The title remains above the columns.
- The photo matches the closed FAQ list height on desktop. Opening answers does not stretch or reposition it. Width and font changes update the closed-height measurement. Below 901px, the photo stacks after the questions at a consistent portrait ratio.
- Existing question text, answers, button interactions, accessibility attributes and scroll entrances remain intact.
- Removed the final MOTS-c sentence beginning “These mechanisms” from the peptide lineup and both matching descriptions on the MOTS-c page.

Validation: JavaScript syntax and whitespace checks passed. Mock checks cover all eight answers expanding/collapsing, responsive width changes, font loading, mobile/desktop switches and fallback behavior. Content comparisons confirm FAQ copy and ARIA links are preserved and MOTS-c descriptions match. Image dimensions and the new script reference were verified. Rendered browser validation was unavailable.

Modified or added files:

- `peptides.html`
- `mots-c.html`
- `css/peptides.css`
- `js/peptides-faq-layout.js`
- `assets/Peptides/faq-editorial-bottles.png`
- `revisions/peptide-faq-photo-and-mots-copy.md`
