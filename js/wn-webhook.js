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
