(() => {
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.getElementById("navLinks");

  if (window.location.hash) {
    history.replaceState(null, "", window.location.pathname + window.location.search);
  }

  const scrollToId = (id) => {
    if (!id || id === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.getElementById(id);
    if (!el) return;
    const header = document.querySelector(".site-header");
    const offset = (header?.offsetHeight || 0) + 12;
    const top = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: "smooth" });
  };

  document.querySelectorAll("[data-scroll]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      scrollToId(link.getAttribute("data-scroll"));
      if (navLinks?.classList.contains("open")) {
        navLinks.classList.remove("open");
        navToggle?.setAttribute("aria-expanded", "false");
      }
    });
  });

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  document.querySelectorAll(".acc-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".acc-item");
      const isOpen = item.classList.contains("open");

      document.querySelectorAll(".acc-item.open").forEach((openItem) => {
        openItem.classList.remove("open");
        openItem.querySelector(".acc-btn").setAttribute("aria-expanded", "false");
      });

      if (!isOpen) {
        item.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });

  const revealEls = document.querySelectorAll(
    ".quote-banner, .chapter, .stories-top, .author-block, .memorial-block, .faq-grid, .final-cta .cta-inner"
  );

  revealEls.forEach((el) => el.classList.add("reveal"));

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  revealEls.forEach((el) => io.observe(el));

  const header = document.querySelector(".site-header");
  const onScroll = () => {
    if (!header) return;
    header.style.boxShadow =
      window.scrollY > 12 ? "0 10px 30px rgba(0,0,0,0.35)" : "none";
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const sectionLinks = [...document.querySelectorAll(".nav-links a[data-scroll]")];
  const sections = sectionLinks
    .map((link) => {
      const id = link.getAttribute("data-scroll");
      const el = id && id !== "top" ? document.getElementById(id) : null;
      return el ? { link, el } : null;
    })
    .filter(Boolean);

  const setActiveNav = () => {
    const marker = window.scrollY + 120;
    let current = sections[0];
    sections.forEach((item) => {
      if (item.el.offsetTop <= marker) current = item;
    });
    sectionLinks.forEach((link) => link.classList.remove("is-active"));
    current?.link.classList.add("is-active");
  };

  if (sections.length) {
    window.addEventListener("scroll", setActiveNav, { passive: true });
    setActiveNav();
  }
})();
