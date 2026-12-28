// थ्री-डी कैनवास एनिमेशन (3D Hero Canvas Animation) - कण और नियॉन रिंग प्रभाव
document.addEventListener("DOMContentLoaded", () => {
  const canvas = document.getElementById("hero-canvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let animationId = null;

  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const particles = [];
  const particleCount = window.innerWidth < 768 ? 28 : 56;
  let pointerX = 0;
  let pointerY = 0;

  const resizeCanvas = () => {
    const parent = canvas.parentElement;
    width = parent ? parent.clientWidth : window.innerWidth;
    height = parent ? parent.clientHeight : 460;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (!pointerX && !pointerY) {
      pointerX = width * 0.65;
      pointerY = height * 0.5;
    }
  };

  const initParticles = () => {
    particles.length = 0;
    for (let i = 0; i < particleCount; i += 1) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        z: Math.random() * 1.6 + 0.4,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        radius: Math.random() * 2.2 + 1,
        isNeon: i % 5 === 0
      });
    }
  };

  let angle = 0;

  const drawRings = () => {
    const cx = width * 0.78 + (pointerX - width * 0.5) * 0.03;
    const cy = height * 0.5 + (pointerY - height * 0.5) * 0.03;
    const baseRadius = Math.min(width, height) * 0.24;

    ctx.save();
    ctx.translate(cx, cy);

    // बाहरी नीली रिंग (Outer Blue Ring)
    ctx.save();
    ctx.rotate(angle);
    ctx.beginPath();
    ctx.ellipse(0, 0, baseRadius * 1.15, baseRadius * 0.55, 0.35, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(10, 124, 240, 0.55)";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();

    // भीतरी नियॉन हरी रिंग (Inner Neon Green Ring)
    ctx.save();
    ctx.rotate(-angle * 0.8);
    ctx.beginPath();
    ctx.ellipse(0, 0, baseRadius * 0.85, baseRadius * 0.85, -0.4, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(92, 240, 0, 0.45)";
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.restore();

    ctx.restore();
  };

  const render = () => {
    ctx.clearRect(0, 0, width, height);

    drawRings();

    for (let i = 0; i < particles.length; i += 1) {
      const p = particles[i];

      if (!prefersReducedMotion) {
        p.x += p.vx * p.z;
        p.y += p.vy * p.z;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius * (p.z * 0.75), 0, Math.PI * 2);
      ctx.fillStyle = p.isNeon ? "rgba(92, 240, 0, 0.75)" : "rgba(255, 255, 255, 0.45)";
      ctx.fill();
    }

    if (!prefersReducedMotion) {
      angle += 0.008;
      animationId = window.requestAnimationFrame(render);
    }
  };

  window.addEventListener("pointermove", (e) => {
    const rect = canvas.getBoundingClientRect();
    pointerX = e.clientX - rect.left;
    pointerY = e.clientY - rect.top;
  });

  window.addEventListener("resize", () => {
    resizeCanvas();
    initParticles();
    if (prefersReducedMotion) {
      render();
    }
  });

  resizeCanvas();
  initParticles();
  render();

  window.addEventListener("beforeunload", () => {
    if (animationId) window.cancelAnimationFrame(animationId);
  });
});
