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
      const id = link.getAttribute("data-scroll");
      const target = id === "top" ? true : document.getElementById(id);
      if (!target) return;
      event.preventDefault();
      scrollToId(id);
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

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  document.querySelectorAll(".nav-links a[href], .footer-links a[href]").forEach((link) => {
    try {
      const url = new URL(link.href, window.location.href);
      const linkPath = url.pathname.replace(/\/+$/, "") || "/";
      if (linkPath !== "/" && path.endsWith(linkPath)) {
        link.classList.add("is-active");
      }
    } catch (_) {
      /* ignore bad hrefs */
    }
  });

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
    ".quote-banner, .chapter, .stories-top, .author-block, .memorial-block, .faq-grid, .final-cta .cta-inner, .page-hero, .page-section, .contact-grid, .get-book-layout"
  );

  if (revealEls.length && "IntersectionObserver" in window) {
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
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  const header = document.querySelector(".site-header");
  let scrollQueued = false;

  const onScroll = () => {
    if (!header) return;
    header.style.boxShadow =
      window.scrollY > 12 ? "0 10px 30px rgba(0,0,0,0.35)" : "none";
  };

  const sectionLinks = [...document.querySelectorAll(".nav-links a[data-scroll]")];
  const sections = sectionLinks
    .map((link) => {
      const id = link.getAttribute("data-scroll");
      const el = id && id !== "top" ? document.getElementById(id) : null;
      return el ? { link, el } : null;
    })
    .filter(Boolean);

  const setActiveNav = () => {
    if (!sections.length) return;
    const marker = window.scrollY + 120;
    let current = sections[0];
    sections.forEach((item) => {
      if (item.el.offsetTop <= marker) current = item;
    });
    sectionLinks.forEach((link) => link.classList.remove("is-active"));
    current?.link.classList.add("is-active");
  };

  const onScrollFrame = () => {
    scrollQueued = false;
    onScroll();
    setActiveNav();
  };

  window.addEventListener(
    "scroll",
    () => {
      if (scrollQueued) return;
      scrollQueued = true;
      requestAnimationFrame(onScrollFrame);
    },
    { passive: true }
  );

  onScroll();
  setActiveNav();

  // Defer heavy section backgrounds until near viewport
  const lazyBgs = document.querySelectorAll(".faq-bg, .cta-bg");
  if (lazyBgs.length) {
    const loadBg = (el) => el.classList.add("is-loaded");
    if ("IntersectionObserver" in window) {
      const bgIo = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              loadBg(entry.target);
              bgIo.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "200px 0px" }
      );
      lazyBgs.forEach((el) => bgIo.observe(el));
    } else {
      lazyBgs.forEach(loadBg);
    }
  }
})();
