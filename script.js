// A K M Rakib — Personal Site JS
(() => {
  const root = document.documentElement;

  // Theme: localStorage + prefers-color-scheme
  const savedTheme = localStorage.getItem("theme");
  const prefersLight = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches;

  function setTheme(mode) {
    if (mode === "light") root.setAttribute("data-theme", "light");
    else root.removeAttribute("data-theme");
    localStorage.setItem("theme", mode);
  }

  if (savedTheme) setTheme(savedTheme);
  else setTheme(prefersLight ? "light" : "dark");

  const themeBtn = document.querySelector(".theme-toggle");
  themeBtn?.addEventListener("click", () => {
    const isLight = root.getAttribute("data-theme") === "light";
    setTheme(isLight ? "dark" : "light");
  });

  // Mobile nav toggle
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.getElementById("nav-links");
  navToggle?.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(open));
  });

  // Close nav on link click (mobile)
  navLinks?.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => {
      if (navLinks.classList.contains("open")) {
        navLinks.classList.remove("open");
        navToggle?.setAttribute("aria-expanded", "false");
      }
    });
  });

  // Active section highlight
  const navAnchors = Array.from(document.querySelectorAll(".nav-links a[href^='#']"));
  const sections = navAnchors
    .map(a => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const id = entry.target.id;
      const link = navAnchors.find(a => a.getAttribute("href") === `#${id}`);
      if (!link) return;
      if (entry.isIntersecting) {
        navAnchors.forEach(a => a.classList.remove("active"));
        link.classList.add("active");
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px", threshold: 0.01 });

  sections.forEach(sec => obs.observe(sec));

  // Copy email helper
  const copyBtn = document.getElementById("copyEmailBtn");
  const subjectEl = document.getElementById("emailSubject");
  const bodyEl = document.getElementById("emailBody");
  const statusEl = document.getElementById("copyStatus");

  copyBtn?.addEventListener("click", async () => {
    const subject = subjectEl?.value || "";
    const body = bodyEl?.value || "";
    const text = `Subject: ${subject}\n\n${body}`;

    try {
      await navigator.clipboard.writeText(text);
      statusEl.textContent = "Copied to clipboard.";
      setTimeout(() => (statusEl.textContent = ""), 2500);
    } catch {
      // Fallback
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      statusEl.textContent = "Copied (fallback).";
      setTimeout(() => (statusEl.textContent = ""), 2500);
    }
  });

  // Footer year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
