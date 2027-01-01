// Canonical public header: new pages inherit it by loading global.css and this script.
const currentPage = window.location.pathname.split("/").pop()?.toLowerCase() || "index.html";
const activeHeaderSection = (() => {
  if (["peptides.html", "prime-point-difference.html"].includes(currentPage) || document.body.classList.contains("peptide-profile-page")) {
    return "peptides";
  }

  if ([
    "semaglutide.html",
    "tirzepatide.html",
    "semaglutide-tablets.html",
    "tirzepatide-tablets.html",
  ].includes(currentPage)) {
    return "weight-loss";
  }

  if (currentPage === "blood-work.html") {
    return "blood-work";
  }

  if (["nad-plus.html", "mic-b12.html", "nad-plus-nasal.html"].includes(currentPage)) {
    return "longevity";
  }

  if (["sermorelin.html", "glutathione.html", "glutathione-nasal.html"].includes(currentPage)) return "metabolic";

  return "";
})();

const headerLinkClass = (section) => activeHeaderSection === section ? " nav-link-active" : "";
const headerCurrentState = (section) => activeHeaderSection === section ? ' aria-current="true"' : "";
const isMemberHome = currentPage === "member-home.html";
const isMemberSession = isMemberHome;

const showHolidayBanner = false;
const holidayCode = "HOLIDAYS15";
const holidayOffer = `
  <span class="pp-holiday-item">
    <svg class="pp-holiday-flake" viewBox="0 0 76 24" fill="none" focusable="false">
      <g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.25">
        <path d="M38 1v22m-3-19 3 3 3-3m-6 16 3-3 3 3" />
        <path d="M38 1v22m-3-19 3 3 3-3m-6 16 3-3 3 3" transform="rotate(60 38 12)" />
        <path d="M38 1v22m-3-19 3 3 3-3m-6 16 3-3 3 3" transform="rotate(120 38 12)" />
      </g>
      <path fill="currentColor" d="M14 7q.5 4.5 5 5-4.5.5-5 5-.5-4.5-5-5 4.5-.5 5-5Zm48 0q.5 4.5 5 5-4.5.5-5 5-.5-4.5-5-5 4.5-.5 5-5Z" />
    </svg>
    <span class="pp-holiday-greeting">Happy Holidays</span>
    <strong>15% off</strong> with code
    <span class="pp-holiday-code">${holidayCode}
      <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.3" focusable="false">
        <rect x="5" y="5" width="9" height="9" rx="1.5" /><path d="M10.5 3.5v-.7A1.3 1.3 0 0 0 9.2 1.5H2.8a1.3 1.3 0 0 0-1.3 1.3v6.4a1.3 1.3 0 0 0 1.3 1.3h.7" />
      </svg>
    </span>
  </span>`;
const holidayGroup = `<span class="pp-holiday-group">${holidayOffer.repeat(3)}</span>`;

const holidayBannerMarkup = showHolidayBanner ? `
  <div class="pp-holiday" role="region" aria-label="Holiday offer" data-pp-reveal="off">
    <button class="pp-holiday-copy" type="button" aria-label="Happy Holidays! 15% off with code ${holidayCode}. Copy code">
      <span class="pp-holiday-track" aria-hidden="true">${holidayGroup}${holidayGroup}</span>
    </button>
    <span class="pp-holiday-status" role="status"></span>
  </div>` : "";

const globalHeaderMarkup = `${holidayBannerMarkup}
  <header class="site-header" data-site-header="global" aria-label="Primary navigation">
    <div class="nav-shell">
      <a class="brand" href="index.html" aria-label="Prime Point Health home">
        <img
          class="brand-logo-reference"
          src="assets/brand/Logo V2.png"
          alt="Prime Point Health"
        />
      </a>

      <nav class="nav-links" aria-label="Main navigation">
        <div class="glp-nav-dropdown metabolic-nav-dropdown">
          <span class="nav-link glp-nav-link${headerLinkClass("weight-loss")}"${headerCurrentState("weight-loss")}>Weight Loss</span>
          <button
            class="glp-nav-trigger"
            type="button"
            aria-label="Show Weight Loss offerings"
            aria-haspopup="true"
            aria-expanded="false"
            aria-controls="weight-loss-nav-menu"
          >
            <span class="glp-nav-chevron" aria-hidden="true"></span>
          </button>
          <div class="glp-nav-menu metabolic-nav-menu" id="weight-loss-nav-menu" aria-hidden="true">
            <div class="metabolic-menu-shell">
              <div class="metabolic-menu-heading">
                <span>Explore Weight Loss</span>
                <small>Choose an offering to learn more</small>
              </div>
              <div class="metabolic-product-grid metabolic-product-grid--weight-loss">
                <a class="metabolic-product-card" href="semaglutide.html">
                  <span class="metabolic-product-art"><img src="assets/glp-page-pieces/semaglutide-bottle-gold-v4.png" alt="" /></span>
                  <span class="metabolic-product-name">Semaglutide</span>
                </a>
                <a class="metabolic-product-card" href="tirzepatide.html">
                  <span class="metabolic-product-art"><img src="assets/glp-page-pieces/tirzepatide-bottle-gold-v3.png" alt="" /></span>
                  <span class="metabolic-product-name">Tirzepatide</span>
                </a>
                <a class="metabolic-product-card" href="semaglutide-tablets.html">
                  <span class="metabolic-product-art"><img src="assets/glp-sublingual/semaglutide-sublingual-bottle-gold-v2.png" alt="" /></span>
                  <span class="metabolic-product-name">Semaglutide Sublingual Drops</span>
                </a>
                <a class="metabolic-product-card" href="tirzepatide-tablets.html">
                  <span class="metabolic-product-art"><img src="assets/glp-sublingual/tirzepatide-sublingual-bottle-gold-v2.png" alt="" /></span>
                  <span class="metabolic-product-name">Tirzepatide Sublingual Drops</span>
                </a>
              </div>
            </div>
          </div>
        </div>
        <div class="glp-nav-dropdown metabolic-nav-dropdown">
          <span class="nav-link glp-nav-link${headerLinkClass("metabolic")}"${headerCurrentState("metabolic")}>Metabolic Health</span>
          <button
            class="glp-nav-trigger"
            type="button"
            aria-label="Show Metabolic Health offerings"
            aria-haspopup="true"
            aria-expanded="false"
            aria-controls="metabolic-health-nav-menu"
          >
            <span class="glp-nav-chevron" aria-hidden="true"></span>
          </button>
          <div class="glp-nav-menu metabolic-nav-menu" id="metabolic-health-nav-menu" aria-hidden="true">
            <div class="metabolic-menu-shell">
              <div class="metabolic-menu-heading">
                <span>Explore Metabolic Health</span>
                <small>Choose an offering to learn more</small>
              </div>
              <div class="metabolic-product-grid">
                <a href="sermorelin.html" class="metabolic-product-card">
                  <span class="metabolic-product-art"><img src="assets/glp-page-pieces/sermorelin-bottle-navy-v3.png" alt="" /></span>
                  <span class="metabolic-product-name">Sermorelin</span>
                </a>
                <a href="glutathione.html" class="metabolic-product-card">
                  <span class="metabolic-product-art"><img src="assets/glp-page-pieces/glutathione-bottle-navy-v4.png" alt="" /></span>
                  <span class="metabolic-product-name">Glutathione</span>
                </a>
                <a href="glutathione-nasal.html" class="metabolic-product-card">
                  <span class="metabolic-product-art"><img class="metabolic-product-image-nasal" src="assets/glp-page-pieces/glutathione-nasal-upright-navy-v3.png" alt="" /></span>
                  <span class="metabolic-product-name">Glutathione Nasal</span>
                </a>
              </div>
            </div>
          </div>
        </div>
        <div class="glp-nav-dropdown metabolic-nav-dropdown">
          <span class="nav-link glp-nav-link${headerLinkClass("longevity")}"${headerCurrentState("longevity")}>Longevity</span>
          <button
            class="glp-nav-trigger"
            type="button"
            aria-label="Show Longevity offerings"
            aria-haspopup="true"
            aria-expanded="false"
            aria-controls="longevity-nav-menu"
          >
            <span class="glp-nav-chevron" aria-hidden="true"></span>
          </button>
          <div class="glp-nav-menu metabolic-nav-menu" id="longevity-nav-menu" aria-hidden="true">
            <div class="metabolic-menu-shell">
              <div class="metabolic-menu-heading">
                <span>Explore Longevity</span>
                <small>Choose an offering to learn more</small>
              </div>
              <div class="metabolic-product-grid">
                <a href="nad-plus.html" class="metabolic-product-card">
                  <span class="metabolic-product-art"><img src="assets/glp-page-pieces/NAD Plus Bottle Upright V3.png" alt="" /></span>
                  <span class="metabolic-product-name">NAD+</span>
                </a>
                <a href="nad-plus-nasal.html" class="metabolic-product-card">
                  <span class="metabolic-product-art"><img class="metabolic-product-image-nasal" src="assets/glp-page-pieces/NAD Plus Nasal V2.png" alt="" /></span>
                  <span class="metabolic-product-name">NAD+ Nasal</span>
                </a>
                <a href="mic-b12.html" class="metabolic-product-card">
                  <span class="metabolic-product-art"><img src="assets/glp-page-pieces/MIC Plus B12 Bottle V2.png" alt="" /></span>
                  <span class="metabolic-product-name">MIC + B12</span>
                </a>
              </div>
            </div>
          </div>
        </div>
        <a class="nav-link${headerLinkClass("blood-work")}"${headerCurrentState("blood-work")} href="blood-work.html">Blood Work</a>
        <div class="glp-nav-dropdown metabolic-nav-dropdown">
          <a class="nav-link glp-nav-link${headerLinkClass("peptides")}"${headerCurrentState("peptides")} href="peptides.html">Peptide Therapy</a>
          <button
            class="glp-nav-trigger"
            type="button"
            aria-label="Show Peptide Therapy offerings"
            aria-haspopup="true"
            aria-expanded="false"
            aria-controls="peptides-nav-menu"
          >
            <span class="glp-nav-chevron" aria-hidden="true"></span>
          </button>
          <div class="glp-nav-menu metabolic-nav-menu peptides-nav-menu" id="peptides-nav-menu" aria-hidden="true">
            <svg width="0" height="0" style="position: absolute" aria-hidden="true" focusable="false">
              <defs>
                <g id="nav-catalog-peptide-vial">
                  <image id="nav-catalog-vial-photo" href="assets/glp-page-pieces/glutathione-bottle-navy-v4.png" width="1024" height="1536" />
                  <svg x="299" y="901" width="438" height="55" viewBox="299 884 438 13" preserveAspectRatio="none" overflow="hidden">
                    <use href="#nav-catalog-vial-photo" />
                  </svg>
                </g>
                <g id="nav-catalog-peptide-spray">
                  <image id="nav-catalog-spray-photo" href="assets/glp-page-pieces/glutathione-nasal-upright-navy-v3.png" width="1024" height="1536" />
                  <svg x="352" y="1089" width="316" height="44" viewBox="352 1072 316 13" preserveAspectRatio="none" overflow="hidden">
                    <use href="#nav-catalog-spray-photo" />
                  </svg>
                </g>
              </defs>
            </svg>
            <div class="metabolic-menu-shell">
              <div class="metabolic-menu-heading">
                <span>Explore Peptide Therapy</span>
                <small>Choose an offering to learn more</small>
              </div>
              <div class="metabolic-product-grid">
                <a class="metabolic-product-card" href="bpc-157.html">
                  <span class="metabolic-product-art">
                    <svg class="metabolic-product-packshot" viewBox="0 0 1024 1536" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false">
                      <use href="#nav-catalog-peptide-vial" />
                      <text x="517" y="947">BPC-157</text>
                    </svg>
                  </span>
                  <span class="metabolic-product-name">BPC-157</span>
                </a>
                <a class="metabolic-product-card" href="bpc-157-tb4.html">
                  <span class="metabolic-product-art">
                    <svg class="metabolic-product-packshot" viewBox="0 0 1024 1536" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false">
                      <use href="#nav-catalog-peptide-vial" />
                      <text x="517" y="947" textLength="348" lengthAdjust="spacingAndGlyphs">BPC-157 / TB-4</text>
                    </svg>
                  </span>
                  <span class="metabolic-product-name">BPC-157 / TB-4</span>
                </a>
                <a class="metabolic-product-card" href="mots-c.html">
                  <span class="metabolic-product-art">
                    <svg class="metabolic-product-packshot" viewBox="0 0 1024 1536" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false">
                      <use href="#nav-catalog-peptide-vial" />
                      <text x="517" y="947">MOTS-C</text>
                    </svg>
                  </span>
                  <span class="metabolic-product-name">MOTS-c</span>
                </a>
                <a class="metabolic-product-card" href="semax.html">
                  <span class="metabolic-product-art">
                    <svg class="metabolic-product-packshot metabolic-product-image-nasal" viewBox="0 0 1024 1536" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false">
                      <use href="#nav-catalog-peptide-spray" />
                      <text x="510" y="1125">SEMAX</text>
                    </svg>
                  </span>
                  <span class="metabolic-product-name">Semax Nasal</span>
                </a>
                <a class="metabolic-product-card" href="ghk-cu.html">
                  <span class="metabolic-product-art"><img src="assets/products/ghk-cu-facial-cream-packshot.png" width="1024" height="1536" alt="" decoding="async" /></span>
                  <span class="metabolic-product-name">GHK-Cu</span>
                </a>
                <a class="metabolic-product-card" href="epitalon.html">
                  <span class="metabolic-product-art">
                    <svg class="metabolic-product-packshot" viewBox="0 0 1024 1536" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false">
                      <use href="#nav-catalog-peptide-vial" />
                      <text x="517" y="947">EPITALON</text>
                    </svg>
                  </span>
                  <span class="metabolic-product-name">Epitalon</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <button class="mobile-nav-toggle" type="button" aria-label="Open navigation menu" aria-expanded="false" aria-controls="mobile-nav-menu">
        <span aria-hidden="true"></span>
        <span aria-hidden="true"></span>
        <span aria-hidden="true"></span>
      </button>

      <div class="nav-actions" aria-label="Account actions">
        ${isMemberSession ? `
        <div class="header-member-account">
          <span class="header-member-avatar" aria-hidden="true" data-member-initials>PPH</span>
          <span class="header-member-greeting"><strong>Welcome back, <b data-member-first-name>Member</b></strong><small>Prime Point Member</small></span>
          <button class="header-member-settings" type="button" aria-label="Open member options" aria-haspopup="true" aria-expanded="false" aria-controls="header-member-menu" data-member-menu-trigger>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="3"></circle>
              <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2.83 2.83-.06-.06A1.7 1.7 0 0 0 15 19.4a1.7 1.7 0 0 0-1 .6 1.7 1.7 0 0 0-.4 1.1V21h-4v-.09A1.7 1.7 0 0 0 8.6 19.4a1.7 1.7 0 0 0-1.88.34l-.06.06-2.83-2.83.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-.6-1 1.7 1.7 0 0 0-1.1-.4H3v-4h.09A1.7 1.7 0 0 0 4.6 8.6a1.7 1.7 0 0 0-.34-1.88l-.06-.06 2.83-2.83.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-.6 1.7 1.7 0 0 0 .4-1.1V3h4v.09A1.7 1.7 0 0 0 15.4 4.6a1.7 1.7 0 0 0 1.88-.34l.06-.06 2.83 2.83-.06.06A1.7 1.7 0 0 0 19.4 9c.13.4.35.75.66 1 .3.25.68.4 1.08.4H21v4h-.09A1.7 1.7 0 0 0 19.4 15Z"></path>
            </svg>
          </button>
          <div class="header-member-menu" id="header-member-menu" role="menu" hidden>
            <p><strong data-member-first-name>Member</strong><small>Prime Point Member</small></p>
            <a href="member-home.html#member-home-title" role="menuitem">Member profile</a>
            <button type="button" role="menuitem" data-member-logout>
            Sign out
            </button>
          </div>
        </div>
        ` : `
        <a class="header-action header-login" href="https://my.joinprimepoint.com">Log In</a>
        `}
      </div>

      <nav class="mobile-nav-menu" id="mobile-nav-menu" aria-label="Mobile navigation" hidden>
        <div class="mobile-nav-group">
          <button class="mobile-nav-topic" type="button" data-mobile-nav-trigger aria-expanded="false" aria-controls="mobile-weight-loss-links"><span>Weight Loss</span><span class="mobile-nav-chevron" aria-hidden="true"></span></button>
          <div class="mobile-nav-submenu" id="mobile-weight-loss-links" hidden>
            <a class="mobile-nav-sublink" href="semaglutide.html">Semaglutide</a>
            <a class="mobile-nav-sublink" href="tirzepatide.html">Tirzepatide</a>
            <a class="mobile-nav-sublink" href="semaglutide-tablets.html">Semaglutide Sublingual Drops</a>
            <a class="mobile-nav-sublink" href="tirzepatide-tablets.html">Tirzepatide Sublingual Drops</a>
          </div>
        </div>
        <div class="mobile-nav-group">
          <button class="mobile-nav-topic" type="button" data-mobile-nav-trigger aria-expanded="false" aria-controls="mobile-metabolic-links"><span>Metabolic Health</span><span class="mobile-nav-chevron" aria-hidden="true"></span></button>
          <div class="mobile-nav-submenu" id="mobile-metabolic-links" hidden>
            <a class="mobile-nav-sublink" href="sermorelin.html">Sermorelin</a>
            <a class="mobile-nav-sublink" href="glutathione.html">Glutathione</a>
            <a class="mobile-nav-sublink" href="glutathione-nasal.html">Glutathione Nasal</a>
          </div>
        </div>
        <div class="mobile-nav-group">
          <button class="mobile-nav-topic" type="button" data-mobile-nav-trigger aria-expanded="false" aria-controls="mobile-longevity-links"><span>Longevity</span><span class="mobile-nav-chevron" aria-hidden="true"></span></button>
          <div class="mobile-nav-submenu" id="mobile-longevity-links" hidden>
            <a class="mobile-nav-sublink" href="nad-plus.html">NAD+</a>
            <a class="mobile-nav-sublink" href="nad-plus-nasal.html">NAD+ Nasal</a>
            <a class="mobile-nav-sublink" href="mic-b12.html">MIC + B12</a>
          </div>
        </div>
        <div class="mobile-nav-group">
          <a class="mobile-nav-topic" href="blood-work.html"><span>Blood Work</span><span class="mobile-nav-link-arrow" aria-hidden="true">&rarr;</span></a>
        </div>
        <div class="mobile-nav-group">
          <div class="mobile-nav-topic-row">
            <a class="mobile-nav-topic" href="peptides.html"${headerCurrentState("peptides")}><span>Peptide Therapy</span></a>
            <button class="mobile-nav-submenu-toggle" type="button" data-mobile-nav-trigger aria-label="Show Peptide Therapy offerings" aria-expanded="false" aria-controls="mobile-peptides-links"><span class="mobile-nav-chevron" aria-hidden="true"></span></button>
          </div>
          <div class="mobile-nav-submenu" id="mobile-peptides-links" hidden>
            <a class="mobile-nav-sublink" href="bpc-157.html">BPC-157</a>
            <a class="mobile-nav-sublink" href="bpc-157-tb4.html">BPC-157 / TB-4</a>
            <a class="mobile-nav-sublink" href="mots-c.html">MOTS-c</a>
            <a class="mobile-nav-sublink" href="semax.html">Semax Nasal</a>
            <a class="mobile-nav-sublink" href="ghk-cu.html">GHK-Cu</a>
            <a class="mobile-nav-sublink" href="epitalon.html">Epitalon</a>
          </div>
        </div>
        <div class="mobile-nav-group mobile-nav-account">
          <a class="header-action mobile-nav-login" href="${isMemberSession ? 'member-home.html' : 'https://my.joinprimepoint.com'}">${isMemberSession ? 'Member Home' : 'Log In'}</a>
        </div>
      </nav>
    </div>
  </header>
`;

const pageHeader = document.querySelector("[data-site-header-mount], .site-header, .glp-eligibility-header");

if (pageHeader) {
  pageHeader.outerHTML = globalHeaderMarkup;
} else {
  document.body.insertAdjacentHTML("afterbegin", globalHeaderMarkup);
}

const holidayBar = document.querySelector(".pp-holiday");
if (holidayBar) {
  const holidayStatus = holidayBar.querySelector(".pp-holiday-status");
  let holidayFeedbackTimer;
  holidayBar.querySelector(".pp-holiday-copy").addEventListener("click", async () => {
    let copied = false;
    try {
      await navigator.clipboard.writeText(holidayCode);
      copied = true;
    } catch {
      // Leave a stationary, selectable code when clipboard access is blocked.
    }
    holidayStatus.textContent = copied ? `Code ${holidayCode} copied!` : holidayCode;
    window.clearTimeout(holidayFeedbackTimer);
    holidayFeedbackTimer = window.setTimeout(() => { holidayStatus.textContent = ""; }, copied ? 2000 : 6500);
  });
}

// Keep these destinations available on every page, including account pages.
if (!document.querySelector("footer[data-site-footer-preserve]")) {
  let footerIntro = document.querySelector(".pp-footer-intro");

  if (!footerIntro) {
    document.body.insertAdjacentHTML("beforeend", `
      <footer class="pp-footer pp-footer-compact" id="site-footer">
        <nav class="pp-footer-intro" aria-label="Footer navigation">
          <a href="treatments.html">Explore all treatments <span aria-hidden="true">&rarr;</span></a>
        </nav>
      </footer>
    `);
    footerIntro = document.querySelector(".pp-footer-intro");
  }

  [
    { href: "https://www.arora-health.com/about", label: "About our Care Team" },
    { href: "contact.html", label: "Lets Connect" },
  ].forEach(({ href, label }) => {
    let link = footerIntro.querySelector(`a[href="${href}"]`);
    if (!link) {
      link = document.createElement("a");
      link.href = href;
      link.textContent = label;
      footerIntro.append(link);
    }
    if (currentPage === href) link.setAttribute("aria-current", "page");
  });

  // Every footer points to the same legal pages, including compact account footers.
  const siteFooter = footerIntro.closest("footer");
  const footerLegalLinks = siteFooter.querySelector(".pp-footer-legal nav") || footerIntro;
  [
    { href: "privacy-policy.html", label: "Privacy Policy" },
    { href: "terms-of-service.html", label: "Terms of Service" },
    { href: "cancellation-policy.html", label: "Cancellation Policy" },
    { href: "shipping-policy.html", label: "Shipping Policy" },
  ].forEach(({ href, label }) => {
    let link = siteFooter.querySelector(`a[href="${href}"]`);
    if (!link) {
      link = document.createElement("a");
      link.href = href;
      link.textContent = label;
      footerLegalLinks.append(link);
    }
    if (currentPage === href) link.setAttribute("aria-current", "page");
  });

  if (!siteFooter.querySelector(".pp-footer-seal")) {
    footerIntro.insertAdjacentHTML("beforeend", `
      <a class="pp-footer-seal" href="https://www.legitscript.com/websites/?checker_keywords=joinprimepoint.com" target="_blank" rel="noopener noreferrer" title="Verify LegitScript Approval for www.joinprimepoint.com">
        <img src="https://static.legitscript.com/seals/52517288.png" alt="Verify Approval for www.joinprimepoint.com" width="73" height="79" />
      </a>
    `);
  }
}

const mobileNavToggle = document.querySelector(".mobile-nav-toggle");
const mobileNavMenu = document.querySelector("#mobile-nav-menu");

if (mobileNavToggle && mobileNavMenu) {
  const categoryTriggers = mobileNavMenu.querySelectorAll("[data-mobile-nav-trigger]");
  const setCategoryOpen = (trigger, open) => {
    const submenu = document.getElementById(trigger.getAttribute("aria-controls"));
    trigger.setAttribute("aria-expanded", String(open));
    submenu.hidden = !open;
    trigger.closest(".mobile-nav-group").classList.toggle("is-open", open);
  };

  categoryTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const open = trigger.getAttribute("aria-expanded") !== "true";
      categoryTriggers.forEach((item) => setCategoryOpen(item, item === trigger && open));
    });
  });

  mobileNavMenu.querySelectorAll("a").forEach((link) => {
    if (link.getAttribute("href") !== currentPage) return;
    link.setAttribute("aria-current", "page");
    const group = link.closest(".mobile-nav-group");
    group.classList.add("is-current");
    const trigger = group.querySelector("[data-mobile-nav-trigger]");
    if (trigger) setCategoryOpen(trigger, true);
  });

  const setMobileNav = (open) => {
    mobileNavMenu.hidden = !open;
    mobileNavToggle.setAttribute("aria-expanded", String(open));
    mobileNavToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    document.body.classList.toggle("mobile-nav-open", open);
  };

  mobileNavToggle.addEventListener("click", () => {
    setMobileNav(mobileNavToggle.getAttribute("aria-expanded") !== "true");
  });

  mobileNavMenu.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMobileNav(false);
  });

  window.addEventListener("resize", () => {
    if (getComputedStyle(mobileNavToggle).display === "none") setMobileNav(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !mobileNavMenu.hidden) {
      setMobileNav(false);
      mobileNavToggle.focus();
    }
  });

  document.addEventListener("focusin", (event) => {
    if (!mobileNavMenu.hidden && !mobileNavMenu.contains(event.target) && !mobileNavToggle.contains(event.target)) {
      setMobileNav(false);
    }
  });

  document.addEventListener("click", (event) => {
    if (!mobileNavMenu.hidden && !mobileNavMenu.contains(event.target) && !mobileNavToggle.contains(event.target)) {
      setMobileNav(false);
    }
  });
}

const isLocalDesignPreview = window.location.protocol === "file:"
  || ["localhost", "127.0.0.1"].includes(window.location.hostname);

if (isLocalDesignPreview && currentPage === "member-home.html") {
  const peptideDesignFlow = [
    "peptides.html",
    "member-home.html"
  ];
  const currentPeptideDesignIndex = peptideDesignFlow.indexOf(currentPage);

  if (currentPeptideDesignIndex !== -1) {
    const goToPeptideDesignStep = (index) => {
      if (index < 0 || index >= peptideDesignFlow.length) return;
      const destination = new URL(peptideDesignFlow[index], window.location.href);
      destination.searchParams.set("design", "peptide");
      window.location.href = destination.href;
    };

    const peptideNavigator = document.createElement("nav");
    peptideNavigator.className = "pp-design-navigator";
    peptideNavigator.setAttribute("aria-label", "Local peptide design navigation");
    peptideNavigator.innerHTML = `
      <span>Peptide design ${currentPeptideDesignIndex + 1}/${peptideDesignFlow.length}</span>
      <button type="button" data-design-previous aria-label="Previous peptide screen" ${currentPeptideDesignIndex === 0 ? "disabled" : ""}>&larr;</button>
      <button type="button" data-design-next aria-label="Next peptide screen" ${currentPeptideDesignIndex === peptideDesignFlow.length - 1 ? "disabled" : ""}>&rarr;</button>
    `;
    peptideNavigator.querySelector("[data-design-previous]")?.addEventListener("click", () => goToPeptideDesignStep(currentPeptideDesignIndex - 1));
    peptideNavigator.querySelector("[data-design-next]")?.addEventListener("click", () => goToPeptideDesignStep(currentPeptideDesignIndex + 1));
    document.body.appendChild(peptideNavigator);

    document.addEventListener("keydown", (event) => {
      if (!event.altKey || !event.shiftKey) return;
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        goToPeptideDesignStep(currentPeptideDesignIndex - 1);
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        goToPeptideDesignStep(currentPeptideDesignIndex + 1);
      }
    });
  }
}

const memberMenuTrigger = document.querySelector("[data-member-menu-trigger]");
const memberMenu = document.querySelector("#header-member-menu");

if (memberMenuTrigger && memberMenu) {
  const setMemberMenu = (open) => {
    memberMenu.hidden = !open;
    memberMenuTrigger.setAttribute("aria-expanded", String(open));
  };

  memberMenuTrigger.addEventListener("click", (event) => {
    event.stopPropagation();
    setMemberMenu(memberMenu.hidden);
  });

  memberMenu.addEventListener("click", (event) => event.stopPropagation());
  document.addEventListener("click", () => setMemberMenu(false));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setMemberMenu(false);
      memberMenuTrigger.focus();
    }
  });
}

const scrollToHomeServices = ({ behavior = "smooth" } = {}) => {
  const servicesSection = document.getElementById("services");
  const servicesGrid = servicesSection?.querySelector(".home-services-grid");

  if (!servicesSection) {
    return;
  }

  const gridBottom = servicesGrid
    ? servicesGrid.getBoundingClientRect().bottom + window.scrollY
    : servicesSection.offsetTop;
  const targetTop = Math.max(
    servicesSection.offsetTop,
    gridBottom - window.innerHeight + 32,
  );

  window.scrollTo({ top: targetTop, behavior });
};

if (currentPage === "index.html" && window.location.hash === "#services") {
  window.addEventListener("load", () => {
    window.setTimeout(() => scrollToHomeServices({ behavior: "auto" }), 0);
  });
}

document.querySelectorAll(".glp-nav-dropdown").forEach((dropdown) => {
  const trigger = dropdown.querySelector(".glp-nav-trigger");
  const pageLink = dropdown.querySelector(".glp-nav-link");
  const menuId = trigger?.getAttribute("aria-controls");
  const menu = menuId ? document.getElementById(menuId) : null;
  const supportsHover = window.matchMedia("(hover: hover) and (pointer: fine)");
  let closeTimer;
  let isPinnedOpen = false;

  if (!trigger || !menu) {
    return;
  }

  const setOpen = (isOpen, { restoreFocus = false } = {}) => {
    window.clearTimeout(closeTimer);
    dropdown.classList.toggle("is-open", isOpen);
    trigger.setAttribute("aria-expanded", String(isOpen));
    menu.setAttribute("aria-hidden", String(!isOpen));

    if (restoreFocus) {
      trigger.focus();
    }
  };

  const scheduleClose = () => {
    window.clearTimeout(closeTimer);
    closeTimer = window.setTimeout(() => setOpen(false), 140);
  };

  trigger.addEventListener("click", () => {
    isPinnedOpen = !isPinnedOpen;
    setOpen(isPinnedOpen);
  });

  dropdown.addEventListener("pointerenter", () => {
    if (supportsHover.matches && !isPinnedOpen) {
      setOpen(true);
    }
  });

  dropdown.addEventListener("pointerleave", () => {
    if (supportsHover.matches && !isPinnedOpen) {
      scheduleClose();
    }
  });

  dropdown.addEventListener("focusout", () => {
    window.setTimeout(() => {
      if (!dropdown.contains(document.activeElement)) {
        isPinnedOpen = false;
        setOpen(false);
      }
    });
  });

  pageLink?.addEventListener("click", () => {
    isPinnedOpen = false;
    setOpen(false);
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      isPinnedOpen = false;
      setOpen(false);
    });
  });

  document.addEventListener("click", (event) => {
    if (!dropdown.contains(event.target)) {
      isPinnedOpen = false;
      setOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && trigger.getAttribute("aria-expanded") === "true") {
      isPinnedOpen = false;
      setOpen(false, { restoreFocus: true });
    }
  });
});

document.querySelectorAll("[data-member-dashboard]").forEach((dashboard) => {
  const tabs = Array.from(dashboard.querySelectorAll("[data-member-tab]"));
  const panels = Array.from(dashboard.querySelectorAll("[data-member-panel]"));
  const date = dashboard.querySelector("[data-member-date]");

  if (date) {
    date.textContent = new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      timeZone: "America/New_York"
    }).format(new Date());
  }

  const activateMemberPanel = (name, moveFocus = false) => {
    const nextTab = tabs.find((tab) => tab.dataset.memberTab === name);
    if (!nextTab) return;

    tabs.forEach((tab) => {
      const active = tab === nextTab;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
    });

    panels.forEach((panel) => {
      panel.hidden = panel.dataset.memberPanel !== name;
    });

    if (moveFocus) nextTab.focus();
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => activateMemberPanel(tab.dataset.memberTab));
    tab.addEventListener("keydown", (event) => {
      if (!["ArrowDown", "ArrowUp", "ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
      event.preventDefault();
      let nextIndex = index;
      if (["ArrowDown", "ArrowRight"].includes(event.key)) nextIndex = (index + 1) % tabs.length;
      if (["ArrowUp", "ArrowLeft"].includes(event.key)) nextIndex = (index - 1 + tabs.length) % tabs.length;
      if (event.key === "Home") nextIndex = 0;
      if (event.key === "End") nextIndex = tabs.length - 1;
      activateMemberPanel(tabs[nextIndex].dataset.memberTab, true);
    });
  });

  dashboard.querySelectorAll("[data-member-open]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      activateMemberPanel(trigger.dataset.memberOpen);
      dashboard.querySelector(".member-app-shell")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
});

document.querySelectorAll("[data-member-feedback]").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const note = form.querySelector("[data-member-feedback-note]");
    if (note) note.textContent = "Secure note saving will be enabled when member data storage is connected.";
  });
});

document.querySelectorAll("[data-username-recovery]").forEach((form) => {
  const note = form.querySelector(".recovery-form-note");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    if (note) {
      note.textContent = "Username recovery will be enabled when secure member lookup is connected.";
    }
  });
});

document.querySelectorAll("[data-password-recovery]").forEach((form) => {
  const note = form.querySelector(".recovery-form-note");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    if (note) {
      note.textContent = "Password recovery will be enabled when secure member lookup is connected.";
    }
  });
});

const connectForm = document.querySelector('[data-contact="connect"]');
if (connectForm) {
  const status = connectForm.querySelector(".connect-status");
  const showStatus = (text, error = false) => {
    status.classList.toggle("is-error", error);
    status.textContent = text;
    if (text) status.scrollIntoView({ block: "nearest" });
  };

  connectForm.addEventListener("input", (event) => {
    showStatus("");
    if (event.target.name === "usedSimilarProduct" && event.target.value === "No") {
      connectForm.elements.companyAndProduct.value = "";
    }
  });
  connectForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (connectForm.hasAttribute("aria-busy") || !connectForm.reportValidity()) return;
    if (location.protocol === "file:") {
      showStatus("Preview only. Open the live website to send your request.");
      return;
    }

    const fields = new FormData(connectForm);
    const payload = {
      kind: "connect",
      "first-name": fields.get("first-name").trim(),
      email: fields.get("email").trim(),
      topics: fields.getAll("topics"),
      goals: fields.getAll("goals"),
      usedSimilarProduct: fields.get("usedSimilarProduct"),
      marketing: fields.has("marketing")
    };
    if (payload.usedSimilarProduct === "Yes") {
      payload.companyAndProduct = fields.get("companyAndProduct").trim();
    }

    // Freeze this submission so a second visitor's edits cannot be cleared.
    const controls = connectForm.querySelectorAll("input, button");
    connectForm.setAttribute("aria-busy", "true");
    controls.forEach(control => { control.disabled = true; });
    showStatus("Sending your request…");
    try {
      const response = await fetch(connectForm.action, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(25000)
      });
      if (response.status === 429) {
        showStatus("Please wait a minute and try again.", true);
        return;
      }
      if (!response.ok || (await response.json()).ok !== true) throw new Error("Unconfirmed");
      connectForm.reset();
      showStatus("Thank you! We've received your request.");
    } catch {
      showStatus("We couldn't confirm delivery. Please try again or email Care@joinprimepoint.com.", true);
    } finally {
      controls.forEach(control => { control.disabled = false; });
      connectForm.removeAttribute("aria-busy");
    }
  });
}

document.querySelectorAll("[data-home-faq]").forEach((section) => {
  const list = section.querySelector(".home-faq-list");
  const photo = section.querySelector(".home-faq-photo");
  if (!list || !photo) return;
  const questions = Array.from(list.querySelectorAll("details"));
  if (!questions.length) return;

  const desktop = window.matchMedia("(min-width: 801px)");
  let lastWidth = -1;
  let measurementFrame = 0;
  const pixels = (value) => Number.parseFloat(value) || 0;

  const sizeQuestions = () => {
    measurementFrame = 0;
    if (!desktop.matches) {
      section.style.removeProperty("--home-faq-row-height");
      return;
    }

    // Share the photo's height between closed questions, excluding divider borders.
    // Answer heights never enter this calculation or affect the photo dimensions.
    const listStyle = getComputedStyle(list);
    let borderHeight = pixels(listStyle.borderTopWidth) + pixels(listStyle.borderBottomWidth);
    questions.forEach((item) => {
      const style = getComputedStyle(item);
      borderHeight += pixels(style.borderTopWidth) + pixels(style.borderBottomWidth);
    });
    const rowHeight = Math.max(44, (photo.getBoundingClientRect().height - borderHeight) / questions.length);
    section.style.setProperty("--home-faq-row-height", `${rowHeight}px`);
  };

  const scheduleMeasurement = () => {
    cancelAnimationFrame(measurementFrame);
    measurementFrame = requestAnimationFrame(sizeQuestions);
  };

  // Answer height changes must never trigger a new photograph size.
  new ResizeObserver(([entry]) => {
    const width = entry.contentRect.width;
    if (Math.abs(width - lastWidth) < 0.5) return;
    lastWidth = width;
    scheduleMeasurement();
  }).observe(list);
  desktop.addEventListener("change", scheduleMeasurement);
  document.fonts?.ready.then(scheduleMeasurement);
  document.fonts?.addEventListener("loadingdone", scheduleMeasurement);
  sizeQuestions();
});

document.querySelectorAll(".compact-faq details").forEach((item) => {
  item.open = true;

  item.addEventListener("toggle", () => {
    if (!item.open) {
      requestAnimationFrame(() => {
        item.open = true;
      });
    }
  });
});

document.querySelectorAll(".page-hero-video").forEach((video) => {
  const playHeroVideo = () => {
    const playPromise = video.play?.();

    if (playPromise?.catch) {
      playPromise.catch(() => {});
    }
  };

  if (video.readyState >= 2) {
    playHeroVideo();
  } else {
    video.addEventListener("canplay", playHeroVideo, { once: true });
  }

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
      playHeroVideo();
    }
  });
});

document.querySelectorAll(".hero-media-stack").forEach((stack) => {
  const videos = [...stack.querySelectorAll(".hero-media")];

  if (videos.length < 2) {
    return;
  }

  let activeIndex = videos.findIndex((video) => video.classList.contains("is-active"));

  if (activeIndex < 0) {
    activeIndex = 0;
    videos[0].classList.add("is-active");
  }

  const playVideos = () => {
    videos.forEach((video) => {
      const playPromise = video.play?.();

      if (playPromise?.catch) {
        playPromise.catch(() => {});
      }
    });
  };

  const showVideo = (nextIndex) => {
    videos[activeIndex].classList.remove("is-active");
    activeIndex = nextIndex;
    videos[activeIndex].classList.add("is-active");
  };

  playVideos();

  window.setInterval(() => {
    showVideo((activeIndex + 1) % videos.length);
  }, 4300);

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
      playVideos();
    }
  });
});

document.querySelectorAll(".peptide-plan-image").forEach((panel) => {
  const setGlowPosition = (event) => {
    const rect = panel.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;

    panel.style.setProperty("--bubble-x", `${x.toFixed(1)}%`);
    panel.style.setProperty("--bubble-y", `${y.toFixed(1)}%`);
  };

  panel.addEventListener("pointermove", setGlowPosition);
  panel.addEventListener("pointerleave", () => {
    panel.style.setProperty("--bubble-x", "50%");
    panel.style.setProperty("--bubble-y", "46%");
  });
});

document.querySelectorAll(".cellular-motion-canvas").forEach((canvas) => {
  const context = canvas.getContext("2d");
  const cells = [];
  const cellCount = 34;

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.max(1, Math.floor(rect.width * pixelRatio));
    canvas.height = Math.max(1, Math.floor(rect.height * pixelRatio));
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  };

  const resetCells = () => {
    const rect = canvas.getBoundingClientRect();
    cells.length = 0;

    for (let index = 0; index < cellCount; index += 1) {
      cells.push({
        x: Math.random() * rect.width,
        y: Math.random() * rect.height,
        radius: 34 + Math.random() * 86,
        speed: 0.18 + Math.random() * 0.38,
        phase: Math.random() * Math.PI * 2,
        hue: Math.random() > 0.5 ? 190 : 288,
      });
    }
  };

  const draw = (time) => {
    const rect = canvas.getBoundingClientRect();

    context.clearRect(0, 0, rect.width, rect.height);
    context.fillStyle = "#06131c";
    context.fillRect(0, 0, rect.width, rect.height);

    cells.forEach((cell, index) => {
      const drift = time * 0.00016 * cell.speed;
      const x = (cell.x + Math.cos(drift + cell.phase) * 58 + rect.width) % rect.width;
      const y = (cell.y + Math.sin(drift * 1.3 + cell.phase) * 42 + rect.height) % rect.height;
      const pulse = Math.sin(time * 0.0012 + cell.phase) * 7;
      const radius = cell.radius + pulse;
      const gradient = context.createRadialGradient(x, y, radius * 0.08, x, y, radius);

      gradient.addColorStop(0, `hsla(${cell.hue}, 96%, 72%, 0.42)`);
      gradient.addColorStop(0.45, `hsla(${cell.hue}, 94%, 58%, 0.18)`);
      gradient.addColorStop(1, `hsla(${cell.hue}, 94%, 42%, 0)`);

      context.beginPath();
      context.fillStyle = gradient;
      context.arc(x, y, radius, 0, Math.PI * 2);
      context.fill();

      if (index % 3 === 0) {
        context.beginPath();
        context.strokeStyle = `hsla(${cell.hue}, 94%, 74%, 0.2)`;
        context.lineWidth = 1.4;
        context.arc(x, y, radius * 0.52, 0, Math.PI * 2);
        context.stroke();
      }
    });

    requestAnimationFrame(draw);
  };

  resize();
  resetCells();
  window.addEventListener("resize", () => {
    resize();
    resetCells();
  });
  requestAnimationFrame(draw);
});

(() => {
  document.querySelectorAll(".glp-hero-wall-track").forEach((track) => {
    if (track.querySelector(".glp-hero-wall-set")) {
      return;
    }

    const originalSet = document.createElement("div");
    originalSet.className = "glp-hero-wall-set";
    originalSet.append(...track.children);

    const repeatedSet = originalSet.cloneNode(true);
    repeatedSet.setAttribute("aria-hidden", "true");
    repeatedSet.querySelectorAll("img").forEach((image) => {
      image.alt = "";
    });

    track.append(originalSet, repeatedSet);
  });
})();

// Shared content reveal: repeat on downward passes; upward passes stay still.
(() => {
  const root = document.documentElement;
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const repeatMode = document.body.getAttribute("data-pp-reveal-repeat") ?? "down";
  const repeat = repeatMode !== "once";
  const downOnly = repeatMode === "down";
  const selector = "[data-pp-reveal]";
  const ignored = "script, style, link, template, noscript, svg, canvas, video, source, nav, dialog, [role='dialog'], [role='tablist'], .site-header, [aria-hidden='true'], [data-pp-reveal='off']";

  const prepare = (element) => {
    if (element.closest(ignored) || element.closest(selector)) return;
    // Animate content, preserving backgrounds, sticky geometry and complete forms.
    const container = element.matches("section, article") || (
      !element.matches("form") && element.querySelector(`section, article, ${selector}`)
    );
    if (container) [...element.children].forEach(prepare);
    else element.setAttribute("data-pp-reveal", "fade");
  };
  document.querySelectorAll("main, body > section, .pp-footer").forEach((element) => {
    [...element.children].forEach(prepare);
  });
  const items = [...document.querySelectorAll(selector)].filter((element) =>
    !element.closest(ignored) && !element.parentElement?.closest(selector)
  );
  if (!items.length) return;
  items.forEach((item) => item.classList.add("pp-reveal-item"));

  let observer;
  let resetObserver;
  let lastScrollY = Math.max(0, window.scrollY);
  let direction = "down";
  let directionFrame = 0;
  const readDirection = () => {
    const scrollY = Math.max(0, window.scrollY);
    if (Math.abs(scrollY - lastScrollY) > 0.5) {
      direction = scrollY < lastScrollY ? "up" : "down";
      lastScrollY = scrollY;
    }
  };
  const reveal = (item, immediate = false) => {
    if (downOnly && (immediate || direction === "up")) item.classList.add("pp-reveal-static");
    item.classList.add("pp-reveal-visible");
    if (!repeat) observer?.unobserve(item);
  };
  const reset = (item) => item.classList.remove("pp-reveal-visible", "pp-reveal-static");
  const syncUpwardPass = () => {
    directionFrame = 0;
    if (motion.matches || !("IntersectionObserver" in window) || direction !== "up") return;
    // Read before writing. This also handles jumping straight back to the top,
    // where an observer may see offscreen -> offscreen without an intersection.
    const positions = items.map((item) => ({ item, bounds: item.getBoundingClientRect() }));
    positions.forEach(({ item, bounds }) => {
      if (bounds.height <= 0 || bounds.width <= 0) return;
      if (bounds.top > window.innerHeight + 64) reset(item);
      else if (bounds.bottom > 0 && bounds.top < window.innerHeight + 64) reveal(item, true);
    });
  };
  const revealCurrentContent = () => {
    items.forEach((item) => {
      const bounds = item.getBoundingClientRect();
      // Repeating pages leave offscreen blocks ready for their next entrance.
      if (bounds.height > 0 && bounds.width > 0 && bounds.top < window.innerHeight && (!repeat || bounds.bottom > 0)) reveal(item);
    });
  };
  const revealTarget = (target) => {
    if (!target) return;
    items.forEach((item) => {
      if (item.contains(target) || target.contains(item)) reveal(item, downOnly);
    });
  };
  const revealHash = () => {
    try { revealTarget(document.getElementById(decodeURIComponent(window.location.hash.slice(1)))); }
    catch { /* A malformed hash should not interfere with the page. */ }
  };
  const syncMotion = () => {
    observer?.disconnect();
    resetObserver?.disconnect();
    cancelAnimationFrame(directionFrame);
    directionFrame = 0;
    if (motion.matches || !("IntersectionObserver" in window)) {
      root.classList.remove("pp-reveal-ready");
      items.forEach((item) => reveal(item));
      return;
    }
    revealCurrentContent();
    revealHash();
    observer = new IntersectionObserver((entries) => {
      if (downOnly) readDirection();
      entries.forEach((entry) => { if (entry.isIntersecting) reveal(entry.target); });
    }, { rootMargin: "0px 0px -40px 0px", threshold: 0 });
    if (repeat) {
      // Reset only after the entire block has left the screen. The buffer is
      // larger than the entrance lift so its motion cannot retrigger the observer.
      resetObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting && (!downOnly || entry.boundingClientRect.top > window.innerHeight + 64)) reset(entry.target);
        });
      }, { rootMargin: "64px 0px 64px 0px", threshold: 0 });
      items.forEach((item) => resetObserver.observe(item));
    }
    items.filter((item) => repeat || !item.classList.contains("pp-reveal-visible")).forEach((item) => observer.observe(item));
    root.classList.add("pp-reveal-ready");
  };

  document.addEventListener("focusin", (event) => revealTarget(event.target));
  if (downOnly) window.addEventListener("scroll", () => {
    readDirection();
    if (!motion.matches && direction === "up" && !directionFrame) directionFrame = requestAnimationFrame(syncUpwardPass);
  }, { passive: true });
  window.addEventListener("hashchange", revealHash);
  window.addEventListener("pageshow", revealCurrentContent);
  motion.addEventListener("change", syncMotion);
  syncMotion();
})();
