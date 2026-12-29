window.WN_WEBHOOK_URL = "https://script.google.com/macros/s/AKfycbzuliSlTURo4dHpeivqDKBhe8ANlseLkLqs-FpaB7zGqSbgJltregaDlQw1_SCQIOGd/exec";

(() => {
  const COOLDOWN_MS = 15000;
  const STORAGE_KEY = "wn_last_submit_ts";

  function canSubmit() {
    try {
      const last = Number(localStorage.getItem(STORAGE_KEY) || "0");
      return Date.now() - last > COOLDOWN_MS;
    } catch {
      return true;
    }
  }

  function markSubmitted() {
    try {
      localStorage.setItem(STORAGE_KEY, String(Date.now()));
    } catch {
      // Ignore storage errors
    }
  }

  function isSpamPayload(payload = {}) {
    const honeypot = String(payload.company_website || payload.website || "").trim();
    if (honeypot.length > 0) return true;
    const text = String(payload.summary || payload.message || "").toLowerCase();
    return (
      text.includes("http://") ||
      text.includes("https://") ||
      text.includes("viagra") ||
      text.includes("crypto casino")
    );
  }

  window.wnSpamGuard = { canSubmit, markSubmitted, isSpamPayload };

  window.wnLogEvent = async function wnLogEvent(payload = {}, endpointUrl) {
    const targetUrl = endpointUrl || window.WN_WEBHOOK_URL;
    if (!targetUrl) return false;
    if (isSpamPayload(payload)) return false;

    const body = JSON.stringify({
      eventType: payload.eventType || "brief",
      desk: payload.desk || "hello@webnocks.work",
      pageUrl: window.location.href,
      referrer: document.referrer || "direct",
      summary: payload.summary || "",
      timestamp: new Date().toISOString()
    });

    try {
      if (navigator.sendBeacon) {
        const blob = new Blob([body], { type: "text/plain;charset=UTF-8" });
        if (navigator.sendBeacon(targetUrl, blob)) {
          markSubmitted();
          return true;
        }
      }
      await fetch(targetUrl, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=UTF-8" },
        body
      });
      markSubmitted();
      return true;
    } catch {
      return false;
    }
  };

  // 1. Stray bracket/punctuation at end of pathname cleanup
  const cleanMatch = window.location.pathname.match(/^(.*\.[a-z0-9]+)[\]\)\}>.,;:'"]+$/i);
  if (cleanMatch && !window.__WN_PATH_CLEANED__) {
    window.__WN_PATH_CLEANED__ = true;
    window.location.replace(cleanMatch[1] + window.location.search + window.location.hash);
    return;
  }

  const COMPLIANCE = {
    brand: "Webnocks Global Technologies",
    contactEmail: "hello@webnocks.work",
    regions: "AUS • US • UK • CA",
    updated: "2026-12-29",
    privacyUrl: "privacy.html",
    termsUrl: "terms.html",
    cookiesUrl: "cookies.html",
    subprocessorsUrl: "subprocessors.html"
  };

  function getBasePath() {
    const script = document.currentScript;
    if (script && script.src) {
      try {
        const url = new URL(script.src);
        let base = url.pathname.replace(/\/js\/wn-webhook\.js(?:\?.*)?$/, "/");
        if (!base.startsWith("/")) base = "/" + base;
        if (!base.endsWith("/")) base += "/";
        return base;
      } catch {
        return "/";
      }
    }
    return "/";
  }

  function injectLogoFixCss(basePath) {
    const head = document.head || document.getElementsByTagName("head")[0];
    if (!head || document.getElementById("wn-logo-fix-css")) return;

    const link = document.createElement("link");
    link.id = "wn-logo-fix-css";
    link.rel = "stylesheet";
    link.href = `${basePath}css/logo-fix.css?v=20261229`;
    head.appendChild(link);
  }

  function ensureMetaAndA11y() {
    if (!document.documentElement.lang) document.documentElement.lang = "en";

    const head = document.head || document.getElementsByTagName("head")[0];
    if (head && !document.querySelector('meta[name="referrer"]')) {
      const meta = document.createElement("meta");
      meta.name = "referrer";
      meta.content = "strict-origin-when-cross-origin";
      head.appendChild(meta);
    }

    if (head && !document.getElementById("wn-a11y-css")) {
      const style = document.createElement("style");
      style.id = "wn-a11y-css";
      style.textContent = `
        :is(a, button, input, select, textarea, [tabindex]):focus-visible {
          outline: 2px solid #127A12;
          outline-offset: 2px;
        }
        .wn-compliance-bar {
          margin-top: 16px;
          padding: 16px 20px;
          border-top: 2px solid #127A12;
          background: #032E84;
          color: #f8fafc;
          font-size: 13px;
          line-height: 1.55;
        }
        .wn-compliance-bar a {
          color: #ffffff;
          margin-right: 14px;
          text-decoration: underline;
          font-weight: 600;
        }
      `;
      head.appendChild(style);
    }
  }

  function injectBriefDisclosure() {
    const targets = document.querySelectorAll(
      "[data-wn-brief], form, .brief-box, [id*=\"brief\"]"
    );
    targets.forEach((el) => {
      if (el.dataset.wnDisclosureAdded) return;
      const note = document.createElement("p");
      note.className = "wn-brief-note";
      note.style.cssText = "font-size:12px;opacity:0.9;margin-top:8px;";
      note.textContent =
        `Briefs may be logged via Google Apps Script/Sheets for scoping (${COMPLIANCE.regions}). ` +
        "No payment card data should be submitted here.";
      el.appendChild(note);
      el.dataset.wnDisclosureAdded = "1";
    });
  }

  function injectFooterCompliance(basePath) {
    if (document.getElementById("wn-compliance-footer")) return;
    const host = document.querySelector("footer") || document.body;
    if (!host) return;

    const bar = document.createElement("div");
    bar.id = "wn-compliance-footer";
    bar.className = "wn-compliance-bar";
    bar.setAttribute("role", "contentinfo");
    bar.innerHTML = `
      <div>
        <strong>${COMPLIANCE.brand}</strong> (${COMPLIANCE.regions}) •
        <a href="${basePath}${COMPLIANCE.privacyUrl}">Privacy</a>
        <a href="${basePath}${COMPLIANCE.termsUrl}">Terms &amp; IP</a>
        <a href="${basePath}${COMPLIANCE.cookiesUrl}">Cookies</a>
        <a href="${basePath}${COMPLIANCE.subprocessorsUrl}">Sub-processors</a>
        <span>Desk: <a href="mailto:${COMPLIANCE.contactEmail}">${COMPLIANCE.contactEmail}</a></span>
      </div>
      <div style="margin-top:6px;opacity:0.92;">
        Briefs may be processed via Google Workspace/Sheets for scoping. Taxes (GST/VAT/Sales Tax), currency (AUD/USD/GBP/CAD), and governing law follow the MSA. Updated: ${COMPLIANCE.updated}.
      </div>
    `;
    host.appendChild(bar);
  }

  const basePath = getBasePath();
  const run = () => {
    injectLogoFixCss(basePath);
    ensureMetaAndA11y();
    injectBriefDisclosure();
    injectFooterCompliance(basePath);
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", run, { once: true });
  } else {
    run();
  }
})();
