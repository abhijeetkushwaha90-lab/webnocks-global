// फ़ॉर्म और लीड हैंडलिंग (Form & Lead Handling) - Google Apps Script एकीकरण
document.addEventListener("DOMContentLoaded", () => {
  const forms = document.querySelectorAll("form[data-lead-form]");
  if (!forms.length) return;

  const showStatus = (form, message, isError = false) => {
    let statusEl = form.querySelector(".form-status");
    if (!statusEl) {
      statusEl = document.createElement("div");
      statusEl.className = "form-status";
      statusEl.setAttribute("role", "status");
      statusEl.style.marginTop = "12px";
      statusEl.style.fontSize = "0.92rem";
      statusEl.style.fontWeight = "600";
      form.appendChild(statusEl);
    }
    statusEl.textContent = message;
    statusEl.style.color = isError ? "#dc2626" : "#16a316";
  };

  forms.forEach((form) => {
    form.addEventListener("submit", async (event) => {
      event.preventDefault();

      const submitBtn = form.querySelector("button[type='submit']");
      const endpoint = (form.dataset.appsScriptUrl || "").trim();
      const redirectUrl = (form.dataset.redirectUrl || "thank-you.html").trim();

      const formData = new FormData(form);
      const payload = Object.fromEntries(formData.entries());
      payload.submittedAt = new Date().toISOString();
      payload.sourcePage = window.location.pathname || "index.html";

      if (!endpoint) {
        showStatus(
          form,
          "फ़ॉर्म तैयार है। लाइव लीड के लिए Google Apps Script URL जोड़ें या hello@webnocks.work पर ईमेल करें।",
          false
        );
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.dataset.originalText = submitBtn.textContent;
        submitBtn.textContent = "भेजा जा रहा है...";
      }

      try {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify(payload)
        });

        if (!response.ok) {
          throw new Error("Network response was not ok");
        }

        form.reset();
        window.location.href = redirectUrl;
      } catch (err) {
        showStatus(
          form,
          "अभी सबमिट नहीं हो सका। कृपया WhatsApp (+91 92364 98440) या hello@webnocks.work पर संपर्क करें।",
          true
        );
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = submitBtn.dataset.originalText || "भेजें";
        }
      }
    });
  });
});
