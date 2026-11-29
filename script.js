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

const welcomeOfferSequence = `
  <span class="pp-welcome-rule"></span>
  <span>WELCOME TO PRIME POINT</span>
  <svg class="pp-welcome-star" viewBox="0 0 24 24" focusable="false"><path d="M12 0C13.4 7.1 16.9 10.6 24 12C16.9 13.4 13.4 16.9 12 24C10.6 16.9 7.1 13.4 0 12C7.1 10.6 10.6 7.1 12 0Z" /></svg>
  <span>10% OFF YOUR FIRST ORDER</span>
  <svg class="pp-welcome-star" viewBox="0 0 24 24" focusable="false"><path d="M12 0C13.4 7.1 16.9 10.6 24 12C16.9 13.4 13.4 16.9 12 24C10.6 16.9 7.1 13.4 0 12C7.1 10.6 10.6 7.1 12 0Z" /></svg>
  <span>USE CODE: &quot;FIRSTTIME&quot;</span>
`;

const globalHeaderMarkup = `
  <div class="pp-welcome-bar" role="region" aria-label="Welcome offer" data-pp-reveal="off">
    <p class="pp-welcome-copy">WELCOME TO PRIME POINT. 10% OFF YOUR FIRST ORDER. USE CODE: &quot;FIRSTTIME&quot;</p>
    <div class="pp-welcome-track" aria-hidden="true">
      <div class="pp-welcome-group">${welcomeOfferSequence.repeat(2)}</div>
      <div class="pp-welcome-group">${welcomeOfferSequence.repeat(2)}</div>
    </div>
    <button class="pp-welcome-pause" type="button" aria-label="Pause offer scrolling" aria-pressed="false">
      <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path class="pp-welcome-pause-icon" d="M5 3v10M11 3v10" /><path class="pp-welcome-play-icon" d="m5 3 7 5-7 5Z" /></svg>
    </button>
  </div>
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
                      <text x="517" y="947" textLength="400" lengthAdjust="spacingAndGlyphs">BPC-157 / TB-500</text>
                    </svg>
                  </span>
                  <span class="metabolic-product-name">BPC-157 / TB-500</span>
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
                  <span class="metabolic-product-art"><img class="metabolic-product-image-jar" src="assets/treatments/ghk-cu-glass-jar-packshot.png" width="1254" height="1254" alt="" decoding="async" /></span>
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
            <a class="mobile-nav-sublink" href="bpc-157-tb4.html">BPC-157 / TB-500</a>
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

const welcomeOfferBar = document.querySelector(".pp-welcome-bar");
const welcomeOfferPause = welcomeOfferBar?.querySelector(".pp-welcome-pause");
if (welcomeOfferBar && "ResizeObserver" in window) {
  // The static reduced-motion version can wrap; keep dropdowns clear of its actual height.
  new ResizeObserver(() => {
    document.documentElement.style.setProperty("--pp-offer-offset", `${welcomeOfferBar.offsetHeight}px`);
  }).observe(welcomeOfferBar);
}
welcomeOfferPause?.addEventListener("click", () => {
  const paused = welcomeOfferBar.classList.toggle("is-paused");
  welcomeOfferPause.setAttribute("aria-pressed", String(paused));
  welcomeOfferPause.setAttribute("aria-label", paused ? "Resume offer scrolling" : "Pause offer scrolling");
});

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
    { href: "contact.html", label: "Contact Us" },
    { href: "https://www.arora-health.com/about", label: "About our Care Team" },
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

document.querySelectorAll(".lead-form").forEach((form) => {
  const note = form.querySelector(".form-note");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (note) {
      note.textContent = "Thanks. Prime Point Health will follow up with next steps.";
    }

    form.reset();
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

document.querySelectorAll(".contact-email-capture").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const sourceEmail = form.querySelector('input[type="email"]');
    const contactSection = document.getElementById("contact-form");
    const destinationEmail = contactSection?.querySelector('input[name="email"]');

    if (!sourceEmail || !destinationEmail) {
      return;
    }

    destinationEmail.value = sourceEmail.value;
    contactSection.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
      block: "start",
    });
    window.setTimeout(() => destinationEmail.focus(), 450);
  });
});

document.querySelectorAll(".contact-question-capture").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const sourceQuestion = form.querySelector('input[name="question"]');
    const contactSection = document.getElementById("contact-form");
    const destinationMessage = contactSection?.querySelector('textarea[name="message"]');

    if (!sourceQuestion || !destinationMessage) {
      return;
    }

    destinationMessage.value = sourceQuestion.value;
    contactSection.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
      block: "start",
    });
    window.setTimeout(() => destinationMessage.focus(), 450);
  });
});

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

(() => {
  const hero = document.querySelector(".home-hero");
  const scrollCue = document.querySelector(".home-hero-scroll-cue");

  if (!hero || !scrollCue) {
    return;
  }

  const updateScrollCue = () => {
    const heroBounds = hero.getBoundingClientRect();
    const actionBounds = hero.querySelector(".home-hero-centered-actions")?.getBoundingClientRect();
    const heroIsActive = heroBounds.top < window.innerHeight && heroBounds.bottom > 80;
    const hasClearSpace = !actionBounds || actionBounds.bottom < window.innerHeight - 56;

    scrollCue.classList.toggle("is-visible", heroIsActive && hasClearSpace);
  };

  updateScrollCue();
  window.addEventListener("scroll", updateScrollCue, { passive: true });
  window.addEventListener("resize", updateScrollCue);
})();

// Some navigations skip the browser's cross-document snapshot.
window.addEventListener("pageshow", () => {
  requestAnimationFrame(() => {
    if (!document.activeViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.body.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 650, easing: "ease-in-out" });
    }
  });
});

// Shared scroll reveal: sections gradually fade with the reader's scroll position.
(() => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const root = document.documentElement;
  const sections = [...document.querySelectorAll("main > *, body > section, body > .pp-footer")].filter(
    (element) => !element.matches("script, style, link, template, noscript, svg, canvas, dialog, [aria-hidden='true']")
  );
  if (!sections.length) return;

  // Small trust strips and closing CTAs belong to their preceding section.
  // Keep layout wrappers (forms, legal copy and sidebars) intact, with no new DOM wrappers.
  const companions = ".care-strip, .glutathione-care-strip, .nad-care-strip, .mic-b12-care-strip, .semaglutide-marquee, .glp-start-section, .peptides-bottom-cta";
  const scenes = [];
  sections.forEach((element) => {
    const previous = scenes[scenes.length - 1];
    if (previous && element.matches(companions)) previous.members.push(element);
    else scenes.push({ members: [element] });
    element.classList.add("pp-reveal-scene");
  });
  scenes.forEach((scene) => {
    // Retain component visibility hooks, without independently fading their children.
    scene.items = scene.members.flatMap((element) => [...element.querySelectorAll("[data-pp-reveal]:not([data-pp-reveal='off']), .bw-guide-art")]);
    scene.items.forEach((item) => item.classList.add("pp-reveal-item"));
  });

  let scrollFrame = 0;
  let immediateFrame = 0;
  let focusScene = null;

  const sceneFor = (element) => element && scenes.find((scene) => scene.members.some((member) => member.contains(element)));
  const boundsFor = (scene) => {
    const rects = scene.members.map((member) => member.getBoundingClientRect()).filter((rect) => rect.height > 0 && rect.width > 0);
    if (!rects.length) return null;
    return { top: Math.min(...rects.map((rect) => rect.top)), bottom: Math.max(...rects.map((rect) => rect.bottom)) };
  };
  const setOpacity = (scene, opacity) => {
    const value = opacity.toFixed(3);
    if (scene.opacity === value) return;
    scene.opacity = value;
    const active = opacity >= 0.5;
    const entering = active && !scene.active;
    scene.active = active;
    scene.members.forEach((member) => {
      member.style.setProperty("--pp-scene-opacity", value);
      member.classList.toggle("pp-scene-active", active);
    });
    scene.items.forEach((item) => item.classList.toggle("pp-reveal-visible", active));
    if (entering) scene.members.forEach((member) => member.dispatchEvent(new CustomEvent("pp:scene-enter")));
  };
  const immediateUpdate = (callback) => {
    cancelAnimationFrame(immediateFrame);
    root.classList.add("pp-reveal-immediate");
    callback();
    root.getBoundingClientRect();
    immediateFrame = requestAnimationFrame(() => root.classList.remove("pp-reveal-immediate"));
  };
  const smoothstep = (value) => {
    const progress = Math.max(0, Math.min(1, value));
    return progress * progress * (3 - 2 * progress);
  };
  const update = () => {
    scrollFrame = 0;
    if (reducedMotion.matches) return;
    if (focusScene) {
      scenes.forEach((scene) => setOpacity(scene, scene === focusScene ? 1 : 0));
      return;
    }
    const visible = scenes.map((scene) => ({ scene, bounds: boundsFor(scene) })).filter(({ bounds }) => bounds);
    const readingLine = window.innerHeight * 0.5;
    // Blend across a broad scroll distance, holding long sections at full opacity
    // until the reader approaches the next section. Neighbor weights sum to one.
    const boundaries = visible.slice(0, -1).map(({ bounds }, index) => {
      const next = visible[index + 1].bounds;
      const midpoint = (bounds.bottom + next.top) / 2;
      const range = Math.min(window.innerHeight * 0.3, (bounds.bottom - bounds.top) * 0.45, (next.bottom - next.top) * 0.45);
      return smoothstep((readingLine - midpoint + range) / (range * 2));
    });
    visible.forEach(({ scene }, index) => {
      const entry = index === 0 ? 1 : boundaries[index - 1];
      const exit = index === visible.length - 1 ? 1 : 1 - boundaries[index];
      setOpacity(scene, Math.min(entry, exit));
    });
  };
  const scheduleUpdate = () => {
    if (!scrollFrame && !reducedMotion.matches) scrollFrame = requestAnimationFrame(update);
  };
  const revealHash = () => {
    let id;
    try { id = decodeURIComponent(window.location.hash.slice(1)); } catch { return; }
    const target = id && document.getElementById(id);
    const scene = sceneFor(target);
    if (scene && !reducedMotion.matches) immediateUpdate(() => {
      focusScene = null;
      scenes.forEach((item) => setOpacity(item, item === scene ? 1 : 0));
    });
  };
  const syncMotionPreference = () => {
    cancelAnimationFrame(scrollFrame);
    scrollFrame = 0;
    focusScene = null;
    root.classList.toggle("pp-reveal-ready", !reducedMotion.matches);
    if (reducedMotion.matches) {
      scenes.forEach((scene) => setOpacity(scene, 1));
    } else {
      immediateUpdate(update);
    }
  };

  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  // Keyboard focus remains readable; deliberate scrolling releases that exception.
  const resumeScrollFade = () => { focusScene = null; scheduleUpdate(); };
  window.addEventListener("wheel", resumeScrollFade, { passive: true });
  window.addEventListener("touchstart", resumeScrollFade, { passive: true });
  document.addEventListener("pointerdown", resumeScrollFade, { passive: true });
  document.addEventListener("keydown", (event) => {
    if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "].includes(event.key)) resumeScrollFade();
  });
  window.addEventListener("resize", scheduleUpdate, { passive: true });
  window.addEventListener("hashchange", revealHash);
  window.addEventListener("pageshow", () => immediateUpdate(update));
  document.addEventListener("focusin", (event) => {
    const scene = sceneFor(event.target);
    if (scene && event.target.matches(":focus-visible")) {
      focusScene = scene;
      immediateUpdate(update);
    }
  });
  document.addEventListener("focusout", (event) => {
    if (sceneFor(event.relatedTarget) !== focusScene) resumeScrollFade();
  });
  // Accordion, tab, image and font changes can move section boundaries without a scroll.
  if ("ResizeObserver" in window) {
    const observer = new ResizeObserver(scheduleUpdate);
    sections.forEach((section) => observer.observe(section));
  }
  document.fonts?.ready.then(scheduleUpdate);
  reducedMotion.addEventListener("change", syncMotionPreference);
  syncMotionPreference();
  revealHash();
})();
