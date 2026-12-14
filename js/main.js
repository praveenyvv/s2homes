/* ==========================================================================
   S2 Homes — Core site behavior
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {

  /* ---------- Preloader ---------- */
  const preloader = document.getElementById("preloader");
  window.addEventListener("load", () => {
    setTimeout(() => preloader && preloader.classList.add("loaded"), 300);
  });
  // Fallback in case 'load' already fired
  setTimeout(() => preloader && preloader.classList.add("loaded"), 2500);

  /* ---------- Hero photo carousel ---------- */
  const heroSlides = document.querySelectorAll("#hero-slides .hero-slide");
  const heroDots = document.querySelectorAll("#hero-dots .hero-dot");
  if (heroSlides.length) {
    let heroIndex = 0;
    let heroTimer;
    function goToSlide(i) {
      heroSlides[heroIndex].classList.remove("active");
      heroDots[heroIndex] && heroDots[heroIndex].classList.remove("active");
      heroIndex = (i + heroSlides.length) % heroSlides.length;
      heroSlides[heroIndex].classList.add("active");
      heroDots[heroIndex] && heroDots[heroIndex].classList.add("active");
    }
    function startHeroAutoplay() {
      clearInterval(heroTimer);
      heroTimer = setInterval(() => goToSlide(heroIndex + 1), 5000);
    }
    heroDots.forEach((dot, i) => {
      dot.addEventListener("click", () => { goToSlide(i); startHeroAutoplay(); });
    });
    startHeroAutoplay();
  }

  /* ---------- Header scroll state ---------- */
  const header = document.getElementById("rh-header");
  function handleHeaderScroll() {
    if (window.scrollY > 40) header.classList.add("scrolled");
    else header.classList.remove("scrolled");
  }
  handleHeaderScroll();
  window.addEventListener("scroll", handleHeaderScroll, { passive: true });

  /* ---------- Scroll progress bar ---------- */
  const progressBar = document.getElementById("scroll-progress");
  function handleProgress() {
    const h = document.documentElement;
    const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
    if (progressBar) progressBar.style.width = scrolled + "%";
  }
  window.addEventListener("scroll", handleProgress, { passive: true });

  /* ---------- Mobile menu ---------- */
  const toggle = document.getElementById("rh-toggle");
  const menu = document.getElementById("rh-menu");
  const overlay = document.getElementById("menu-overlay");
  const menuClose = document.getElementById("menu-close");

  function openMenu() {
    menu.classList.add("open");
    overlay.classList.add("open");
    document.body.style.overflow = "hidden";
  }
  function closeMenu() {
    menu.classList.remove("open");
    overlay.classList.remove("open");
    document.body.style.overflow = "";
  }
  if (toggle) toggle.addEventListener("click", openMenu);
  if (menuClose) menuClose.addEventListener("click", closeMenu);
  if (overlay) overlay.addEventListener("click", closeMenu);
  document.querySelectorAll(".rh-menu a").forEach(link => link.addEventListener("click", closeMenu));

  /* ---------- Active nav link ---------- */
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".rh-menu a[data-page]").forEach(link => {
    if (link.dataset.page === currentPage) link.classList.add("active");
  });

  /* ---------- Back to top ---------- */
  const backToTop = document.getElementById("back-to-top");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 500) backToTop.classList.add("show");
    else backToTop.classList.remove("show");
  }, { passive: true });
  if (backToTop) {
    backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  /* ---------- Cursor glow (desktop) ---------- */
  const glow = document.getElementById("cursor-glow");
  if (glow && window.matchMedia("(min-width: 992px)").matches) {
    glow.style.left = "50%";
    glow.style.top = "40%";
    window.addEventListener("mousemove", (e) => {
      glow.style.left = e.clientX + "px";
      glow.style.top = e.clientY + "px";
    });
  }

  /* ---------- Button ripple effect ---------- */
  document.querySelectorAll(".btn-rh").forEach(btn => {
    btn.addEventListener("click", function (e) {
      const rect = this.getBoundingClientRect();
      const ripple = document.createElement("span");
      const size = Math.max(rect.width, rect.height);
      ripple.className = "ripple";
      ripple.style.width = ripple.style.height = size + "px";
      ripple.style.left = (e.clientX - rect.left - size / 2) + "px";
      ripple.style.top = (e.clientY - rect.top - size / 2) + "px";
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 650);
    });
  });

  /* ---------- Card tilt (3D hover) ---------- */
  document.querySelectorAll(".tilt-wrap").forEach(wrap => {
    const inner = wrap;
    wrap.addEventListener("mousemove", (e) => {
      const rect = wrap.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      inner.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`;
    });
    wrap.addEventListener("mouseleave", () => {
      inner.style.transform = "perspective(900px) rotateY(0) rotateX(0)";
    });
  });

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll(".faq-item").forEach(item => {
    const question = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");
    question.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item").forEach(i => {
        i.classList.remove("open");
        i.querySelector(".faq-answer").style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add("open");
        answer.style.maxHeight = answer.scrollHeight + "px";
      }
    });
  });

  /* ---------- Newsletter form ---------- */
  const newsletterForm = document.getElementById("newsletter-form");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = newsletterForm.querySelector("input");
      const btn = newsletterForm.querySelector("button");
      if (!input.value.trim()) return;
      const original = btn.innerHTML;
      btn.innerHTML = '<i class="bi bi-check2"></i>';
      input.value = "";
      setTimeout(() => (btn.innerHTML = original), 2200);
    });
  }

  /* ---------- Contact form ---------- */
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
      }
      const btn = contactForm.querySelector('button[type="submit"]');
      const originalHTML = btn.innerHTML;
      btn.innerHTML = '<span class="spin-loader"></span> <span>Sending…</span>';
      btn.disabled = true;

      setTimeout(() => {
        contactForm.style.display = "none";
        document.getElementById("contact-form-success").classList.add("show");
        btn.innerHTML = originalHTML;
        btn.disabled = false;
      }, 1100);
    });
  }

  /* ---------- Enquiry / project enquiry forms (detail page) ---------- */
  document.querySelectorAll(".enquiry-form").forEach(form => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      const btn = form.querySelector('button[type="submit"]');
      const originalHTML = btn.innerHTML;
      btn.innerHTML = '<span class="spin-loader"></span>';
      btn.disabled = true;
      setTimeout(() => {
        btn.innerHTML = '<i class="bi bi-check2"></i> <span>Request Sent</span>';
        setTimeout(() => {
          btn.innerHTML = originalHTML;
          btn.disabled = false;
          form.reset();
        }, 2200);
      }, 900);
    });
  });

  /* ---------- Smooth-scroll for on-page anchors ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      if (targetId.length < 2) return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const offset = 90;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: "smooth" });
      }
    });
  });

  /* ---------- Current year in footer ---------- */
  document.querySelectorAll(".current-year").forEach(el => (el.textContent = new Date().getFullYear()));
});
