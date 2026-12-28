// मुख्य स्क्रिप्ट (Main Script) - नेविगेशन और सामान्य इंटरैक्शन
document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".site-header");
  const navLinks = document.querySelectorAll(".nav-links a");

  // स्क्रॉल होने पर हेडर की छाया (Shadow) अपडेट करें
  if (header) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 12) {
        header.style.boxShadow = "0 6px 20px rgba(1, 21, 49, 0.08)";
      } else {
        header.style.boxShadow = "none";
      }
    });
  }

  // वर्तमान पृष्ठ (Current Page) के लिंक को सक्रिय (Active) चिह्नित करें
  const currentPath = window.location.pathname.split("/").pop() || "index.html";
  navLinks.forEach((link) => {
    const href = link.getAttribute("href");
    if (href === currentPath) {
      link.style.color = "var(--accent-color)";
      link.style.fontWeight = "700";
    }
  });
});
