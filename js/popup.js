/* ==========================================================================
   S2 Homes — First-time welcome popup (glassmorphism)
   Shown once per browser using localStorage; never shown again after
   submit, skip, or close.
   ========================================================================== */

(function () {
  const STORAGE_KEY = "rh_welcome_popup_seen";
  const SHOW_DELAY = 2200; // ms after page load

  document.addEventListener("DOMContentLoaded", () => {
    const overlay = document.getElementById("rh-popup-overlay");
    if (!overlay) return; // popup markup not present on this page

    const alreadySeen = localStorage.getItem(STORAGE_KEY);
    if (!alreadySeen) {
      setTimeout(() => {
        overlay.classList.add("show");
      }, SHOW_DELAY);
    }

    const closeBtn = overlay.querySelector(".rh-popup-close");
    const skipBtn = overlay.querySelector(".popup-skip");
    const form = overlay.querySelector("#popup-form");
    const formWrap = overlay.querySelector(".popup-form-wrap");
    const thanksWrap = overlay.querySelector(".popup-thanks");

    function dismiss() {
      overlay.classList.remove("show");
      localStorage.setItem(STORAGE_KEY, "true");
    }

    closeBtn.addEventListener("click", dismiss);
    skipBtn.addEventListener("click", dismiss);
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) dismiss();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && overlay.classList.contains("show")) dismiss();
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      localStorage.setItem(STORAGE_KEY, "true");
      formWrap.style.display = "none";
      thanksWrap.classList.add("show");
      setTimeout(() => {
        overlay.classList.remove("show");
      }, 2400);
    });
  });
})();
