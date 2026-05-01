(() => {
  const navToggle = document.querySelector("[data-nav-toggle]");
  const navMenu = document.querySelector("[data-nav-menu]");

  const setExpanded = (expanded) => {
    if (!navToggle || !navMenu) return;
    navToggle.setAttribute("aria-expanded", String(expanded));
    navMenu.dataset.open = expanded ? "true" : "false";
  };

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      setExpanded(!expanded);
    });

    navMenu.addEventListener("click", (event) => {
      const isLink = event.target instanceof Element && event.target.closest("a");
      if (!isLink) return;
      if (window.matchMedia("(min-width: 641px)").matches) return;
      setExpanded(false);
    });

    document.addEventListener("click", (event) => {
      if (window.matchMedia("(min-width: 641px)").matches) return;
      if (!navMenu.dataset.open || navMenu.dataset.open !== "true") return;
      if (navMenu.contains(event.target) || navToggle.contains(event.target)) return;
      setExpanded(false);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;
      setExpanded(false);
      navToggle.focus?.();
    });
  }

  const yearEl = document.querySelector("[data-year]");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const sliderRoot = document.querySelector("[data-hero-slider]");
  if (sliderRoot) {
    const slides = Array.from(sliderRoot.querySelectorAll("[data-hero-slide]"));
    const dots = Array.from(sliderRoot.querySelectorAll("[data-hero-dot]"));
    const prevBtn = sliderRoot.querySelector("[data-hero-prev]");
    const nextBtn = sliderRoot.querySelector("[data-hero-next]");
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (slides.length > 0) {
      let current = Math.max(0, slides.findIndex((slide) => slide.classList.contains("is-active")));
      if (current === -1) current = 0;

      const setActive = (index) => {
        const nextIndex = (index + slides.length) % slides.length;
        current = nextIndex;

        slides.forEach((slide, idx) => slide.classList.toggle("is-active", idx === nextIndex));
        dots.forEach((dot, idx) => {
          const isActive = idx === nextIndex;
          dot.classList.toggle("is-active", isActive);
          dot.setAttribute("aria-selected", isActive ? "true" : "false");
        });
      };

      setActive(current);

      prevBtn?.addEventListener("click", () => setActive(current - 1));
      nextBtn?.addEventListener("click", () => setActive(current + 1));

      dots.forEach((dot, idx) => dot.addEventListener("click", () => setActive(idx)));

      if (!prefersReducedMotion && slides.length > 1) {
        let timer = window.setInterval(() => setActive(current + 1), 6000);

        const pause = () => {
          window.clearInterval(timer);
        };

        const resume = () => {
          window.clearInterval(timer);
          timer = window.setInterval(() => setActive(current + 1), 6000);
        };

        sliderRoot.addEventListener("pointerenter", pause);
        sliderRoot.addEventListener("pointerleave", resume);
        sliderRoot.addEventListener("focusin", pause);
        sliderRoot.addEventListener("focusout", resume);
      }
    }
  }

  const modal = document.querySelector("[data-booking-modal]");
  if (modal) {
    const dialog = modal.querySelector(".modal-dialog");
    const form = modal.querySelector("[data-booking-form]");
    const toast = modal.querySelector("[data-booking-toast]");
    const subjectInput = form?.querySelector('input[name="subject"]');
    const closeButtons = Array.from(modal.querySelectorAll("[data-booking-close]"));
    let lastFocus = null;

    const setOpen = (open, subject) => {
      if (open) {
        lastFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
        modal.hidden = false;
        document.body.style.overflow = "hidden";
        if (toast) toast.hidden = true;
        form?.reset();
        if (subjectInput && subject) subjectInput.value = subject;
        window.setTimeout(() => subjectInput?.focus?.(), 0);
      } else {
        modal.hidden = true;
        document.body.style.overflow = "";
        lastFocus?.focus?.();
      }
    };

    document.addEventListener("click", (event) => {
      const target = event.target instanceof Element ? event.target.closest("[data-open-booking]") : null;
      if (!target) return;
      const subject = target.getAttribute("data-subject") || "";
      setOpen(true, subject);
    });

    closeButtons.forEach((btn) => btn.addEventListener("click", () => setOpen(false)));

    document.addEventListener("keydown", (event) => {
      if (modal.hidden) return;
      if (event.key === "Escape") setOpen(false);
      if (event.key !== "Tab") return;
      if (!(dialog instanceof HTMLElement)) return;

      const focusable = Array.from(
        dialog.querySelectorAll(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => el instanceof HTMLElement);

      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      const active = document.activeElement;
      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    });

    form?.addEventListener("submit", (event) => {
      event.preventDefault();
      if (toast) toast.hidden = false;
      window.setTimeout(() => setOpen(false), 900);

      const flash = document.createElement("div");
      flash.className = "booking-confirm";
      flash.setAttribute("role", "status");
      flash.setAttribute("aria-live", "polite");
      flash.innerHTML = "<strong>Booking request received.</strong><div>We will call you to confirm.</div>";
      document.body.appendChild(flash);
      window.setTimeout(() => flash.classList.add("show"), 10);
      window.setTimeout(() => {
        flash.classList.remove("show");
        window.setTimeout(() => flash.remove(), 250);
      }, 3500);
    });
  }
})();
