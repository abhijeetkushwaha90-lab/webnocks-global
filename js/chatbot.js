// नॉकी चैटबॉट (Nocky Chatbot) - पूर्व-निर्धारित प्रश्न-उत्तर और बुकिंग सहायता
document.addEventListener("DOMContentLoaded", () => {
  const toggleBtn = document.getElementById("chatbot-toggle");
  const panel = document.getElementById("chatbot-panel");
  const form = document.getElementById("chatbot-form");
  const input = document.getElementById("chatbot-input");
  const messages = document.getElementById("chatbot-messages");

  if (!toggleBtn || !panel || !form || !input || !messages) {
    return;
  }

  const bookingUrl = "https://calendar.app.google/PzGkBpm6eQZBoR9k7";

  const appendMessage = (sender, text, includeBooking = false) => {
    const row = document.createElement("div");
    row.style.padding = "10px 12px";
    row.style.borderRadius = "10px";
    row.style.fontSize = "0.92rem";
    row.style.background = sender === "user" ? "#e0f2fe" : "#f1f5f9";
    row.style.alignSelf = sender === "user" ? "flex-end" : "flex-start";
    row.style.maxWidth = "90%";

    const label = document.createElement("strong");
    label.textContent = sender === "user" ? "आप: " : "नॉकी (Nocky): ";
    row.appendChild(label);

    const body = document.createElement("span");
    body.textContent = text;
    row.appendChild(body);

    if (includeBooking) {
      const linkWrap = document.createElement("div");
      linkWrap.style.marginTop = "6px";

      const link = document.createElement("a");
      link.href = bookingUrl;
      link.target = "_blank";
      link.rel = "noopener";
      link.textContent = "Book a Free Consultation";
      link.style.color = "#0a7cf0";
      link.style.fontWeight = "700";
      link.style.textDecoration = "underline";

      linkWrap.appendChild(link);
      row.appendChild(linkWrap);
    }

    messages.appendChild(row);
    messages.scrollTop = messages.scrollHeight;
  };

  const getReply = (query) => {
    const q = query.toLowerCase();

    if (q.includes("price") || q.includes("cost") || q.includes("मूल्य") || q.includes("रेट") || q.includes("कीमत")) {
      return {
        text: "हमारी सेवाएं प्रोजेक्ट के दायरे के अनुसार तय होती हैं। सटीक अनुमान के लिए निःशुल्क परामर्श बुक करें या sales@webnocks.work पर लिखें।",
        booking: true
      };
    }

    if (q.includes("seo") || q.includes("geo") || q.includes("रैंक") || q.includes("एसईओ")) {
      return {
        text: "हम टेक्निकल एसईओ (Technical SEO), ऑन-पेज ऑप्टिमाइज़ेशन और जीईओ (GEO) पर काम करते हैं।",
        booking: true
      };
    }

    if (q.includes("web") || q.includes("ecom") || q.includes("वेब") || q.includes("स्टोर")) {
      return {
        text: "हम तेज़, सुरक्षित कॉर्पोरेट वेबसाइट और ई-कॉमर्स (E-Commerce) स्टोर बनाते हैं।",
        booking: true
      };
    }

    if (q.includes("ai") || q.includes("bot") || q.includes("automation") || q.includes("ऑटोमेशन") || q.includes("चैटबॉट")) {
      return {
        text: "हम एआई वर्कफ़्लो ऑटोमेशन (AI Workflow Automation) और कस्टम चैटबॉट तैयार करते हैं।",
        booking: true
      };
    }

    if (q.includes("contact") || q.includes("whatsapp") || q.includes("संपर्क") || q.includes("नंबर")) {
      return {
        text: "आप hello@webnocks.work पर ईमेल कर सकते हैं या WhatsApp (+91 92364 98440) पर संपर्क कर सकते हैं।",
        booking: false
      };
    }

    return {
      text: "धन्यवाद! क्या आप वेब डेवलपमेंट, ई-कॉमर्स, एसईओ या एआई ऑटोमेशन के बारे में जानना चाहते हैं?",
      booking: true
    };
  };

  toggleBtn.addEventListener("click", () => {
    panel.classList.toggle("open");
    if (panel.classList.contains("open")) {
      input.focus();
    }
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = input.value.trim();
    if (!text) return;

    appendMessage("user", text);
    input.value = "";

    const reply = getReply(text);
    setTimeout(() => {
      appendMessage("bot", reply.text, reply.booking);
    }, 250);
  });
});
