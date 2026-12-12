(() => {
  const header = document.querySelector(".header");
  const burger = document.getElementById("burger");
  const navList = document.getElementById("navList");
  const navLinks = [...document.querySelectorAll(".nav__link")];

  /* Header background on scroll */
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 40);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* Mobile menu */
  const closeMenu = () => {
    navList.classList.remove("is-open");
    burger.setAttribute("aria-expanded", "false");
    burger.setAttribute("aria-label", "Open menu");
  };
  burger.addEventListener("click", () => {
    const open = navList.classList.toggle("is-open");
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    if (open) header.classList.add("is-scrolled");
    else onScroll();
  });
  navLinks.forEach((a) => a.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (e) => e.key === "Escape" && closeMenu());

  /* Active nav link */
  const sections = navLinks
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((a) =>
          a.classList.toggle("is-active", a.getAttribute("href") === `#${entry.target.id}`)
        );
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach((s) => spy.observe(s));

  /* Reveal on scroll */
  const reveals = document.querySelectorAll(".reveal");
  const revealer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  reveals.forEach((el, i) => {
    el.style.transitionDelay = `${(i % 3) * 80}ms`;
    revealer.observe(el);
  });

  /* Project filters */
  const filters = document.querySelectorAll(".filter");
  const cards = document.querySelectorAll("#projectGrid .card");
  filters.forEach((btn) =>
    btn.addEventListener("click", () => {
      const f = btn.dataset.filter;
      filters.forEach((b) => {
        const on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-selected", String(on));
      });
      cards.forEach((card) => {
        const show = f === "all" || card.dataset.cat.split(" ").includes(f);
        card.classList.toggle("is-hidden", !show);
        if (show) card.classList.add("is-visible");
      });
    })
  );

  /* Count-up stats */
  const counters = document.querySelectorAll("[data-count]");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce) {
    const countObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const end = Number(el.dataset.count);
        const suffix = el.dataset.suffix || "";
        const start = performance.now();
        const dur = 1200;
        const tick = (t) => {
          const p = Math.min((t - start) / dur, 1);
          el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + suffix;
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        countObs.unobserve(el);
      });
    }, { threshold: 0.6 });
    counters.forEach((c) => countObs.observe(c));
  }

  /* Copy email */
  const copyBtn = document.getElementById("copyEmail");
  copyBtn.addEventListener("click", async () => {
    const label = copyBtn.querySelector(".copy__label");
    try {
      await navigator.clipboard.writeText(copyBtn.dataset.email);
      label.textContent = "Copied ✓";
    } catch {
      label.textContent = copyBtn.dataset.email;
    }
    setTimeout(() => (label.textContent = "Copy email"), 2000);
  });

  /* Status line: type out the value once */
  const typeEl = document.getElementById("statusType");
  if (typeEl && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const full = typeEl.textContent;
    typeEl.textContent = '"';
    let i = 1;
    setTimeout(function step() {
      typeEl.textContent = full.slice(0, ++i);
      if (i < full.length) setTimeout(step, 70 + Math.random() * 60);
    }, 700);
  }

  /* Year */
  document.getElementById("year").textContent = new Date().getFullYear();
})();
