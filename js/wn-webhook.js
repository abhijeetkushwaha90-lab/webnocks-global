window.WN_WEBHOOK_URL = "https://script.google.com/macros/s/AKfycbyFLEgyP9ajomaRE7T5DBgEbk6Ru5qhIlUlA-4OTilEQaiTI-wYBBzPMj-Ma8SNOe-L/exec";

window.wnLogEvent = async function wnLogEvent(payload, endpointUrl) {
  const targetUrl = endpointUrl || window.WN_WEBHOOK_URL;
  if (!targetUrl) return false;

  const body = JSON.stringify({
    eventType: payload.eventType || "brief",
    desk: payload.desk || "hello@webnocks.work",
    pageUrl: window.location.href,
    referrer: document.referrer || "direct",
    summary: payload.summary || ""
  });

  try {
    if (navigator.sendBeacon) {
      const blob = new Blob([body], { type: "text/plain;charset=UTF-8" });
      if (navigator.sendBeacon(targetUrl, blob)) return true;
    }
    await fetch(targetUrl, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=UTF-8" },
      body
    });
    return true;
  } catch {
    return false;
  }
};

(() => {
  function injectLogoFixCss() {
    const head = document.head || document.getElementsByTagName("head")[0];
    if (!head || document.getElementById("wn-logo-fix-css")) return;

    const currentScript = document.currentScript;
    let basePath = "/";
    if (currentScript && currentScript.src) {
      try {
        const scriptUrl = new URL(currentScript.src);
        basePath = scriptUrl.pathname.replace(/\/js\/wn-webhook\.js(?:\?.*)?$/, "/");
        if (!basePath.startsWith("/")) basePath = "/" + basePath;
        if (!basePath.endsWith("/")) basePath += "/";
      } catch {
        basePath = "/";
      }
    }

    const link = document.createElement("link");
    link.id = "wn-logo-fix-css";
    link.rel = "stylesheet";
    link.href = `${basePath}css/logo-fix.css?v=20261229`;
    head.appendChild(link);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", injectLogoFixCss, { once: true });
  } else {
    injectLogoFixCss();
  }
})();
