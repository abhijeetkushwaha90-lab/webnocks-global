(() => {
  const CONFIG = {
    brand: "Webnocks Global Technologies",
    siteDomain: "https://webnocks.online",
    contactEmail: "hello@webnocks.work",
    regions: "AUS • US • UK • CA",
    updated: "2026-12-29",
    privacyUrl: "/privacy.html",
    termsUrl: "/terms.html",
    subprocessorsUrl: "/subprocessors.html"
  };

  function ensureMetaAndA11y() {
    if (!document.documentElement.lang) {
      document.documentElement.lang = "en";
    }
    const ensureMeta = (name, content) => {
      let tag = document.querySelector(`meta[name="${name}"]`);
      if (!tag) {
        tag = document.createElement("meta");
        tag.name = name;
        document.head.appendChild(tag);
      }
      tag.content = content;
    };
    ensureMeta("referrer", "strict-origin-when-cross-origin");

    if (!document.getElementById("wn-a11y-css")) {
      const style = document.createElement("style");
      style.id = "wn-a11y-css";
      style.textContent = `
        :is(a, button, input, select, textarea, [tabindex]):focus-visible {
          outline: 2px solid #0f766e;
          outline-offset: 2px;
        }
        .wn-compliance-bar {
          margin-top: 24px;
          padding: 16px 20px;
          border-top: 1px solid rgba(15, 23, 42, 0.14);
          font-size: 13px;
          line-height: 1.55;
        }
        .wn-compliance-bar a {
          text-decoration: underline;
          margin-right: 14px;
        }
      `;
      document.head.appendChild(style);
    }
  }

  function injectBriefDisclosure() {
    const targets = document.querySelectorAll(
      '[data-wn-brief], form, .brief-box, [id*="brief"]'
    );
    targets.forEach((el) => {
      if (el.dataset.wnDisclosureAdded) return;
      const note = document.createElement("p");
      note.className = "wn-brief-note";
      note.style.cssText = "font-size:12px;opacity:0.85;margin-top:8px;";
      note.textContent =
        `Briefs may be logged via Google Apps Script/Sheets for scoping (${CONFIG.regions}). ` +
        `No payment card data should be submitted here.`;
      el.appendChild(note);
      el.dataset.wnDisclosureAdded = "1";
    });
  }

  function injectFooterCompliance() {
    if (document.getElementById("wn-compliance-footer")) return;
    const host = document.querySelector("footer") || document.body;
    const bar = document.createElement("div");
    bar.id = "wn-compliance-footer";
    bar.className = "wn-compliance-bar";
    bar.setAttribute("role", "contentinfo");
    bar.innerHTML = `
      <div>
        <strong>${CONFIG.brand}</strong> (${CONFIG.regions}) •
        <a href="${CONFIG.privacyUrl}">Privacy (GDPR / CCPA / PIPEDA / APPs)</a>
        <a href="${CONFIG.termsUrl}">Terms &amp; IP</a>
        <a href="${CONFIG.subprocessorsUrl}">Sub-processors</a>
        <span>Desk: <a href="mailto:${CONFIG.contactEmail}">${CONFIG.contactEmail}</a></span>
      </div>
      <div style="margin-top:6px;opacity:0.85;">
        Cross-border intake notice: Project briefs may be processed on Google Workspace/Sheets.
        Taxes (GST/VAT/Sales Tax), currency (AUD/USD/GBP/CAD), and governing law are defined in the Master Services Agreement (MSA).
        Last reviewed: ${CONFIG.updated}.
      </div>
    `;
    host.appendChild(bar);
  }

  function run() {
    ensureMetaAndA11y();
    injectBriefDisclosure();
    injectFooterCompliance();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", run, { once: true });
  } else {
    run();
  }
})();
