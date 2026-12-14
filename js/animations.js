/* ==========================================================================
   S2 Homes — Animation systems: AOS, GSAP, Three.js hero, counters, Swiper
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {

  /* ---------- AOS ---------- */
  if (window.AOS) {
    AOS.init({
      duration: 800,
      easing: "ease-out-cubic",
      once: true,
      offset: 80,
      disable: () => window.matchMedia("(prefers-reduced-motion: reduce)").matches
    });
  }

  /* ---------- GSAP: subtle parallax on hero glow + section reveals ---------- */
  if (window.gsap) {
    if (window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

    const heroGlow = document.querySelector(".hero-glow");
    if (heroGlow) {
      gsap.to(heroGlow, {
        y: 120,
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 }
      });
    }

    // Gentle parallax on page banners
    document.querySelectorAll(".page-banner .hero-blueprint").forEach(el => {
      gsap.to(el, {
        backgroundPosition: "40px 40px",
        scrollTrigger: { trigger: el.closest("section"), start: "top top", end: "bottom top", scrub: 1 }
      });
    });

    // CTA heading soft scale-in
    document.querySelectorAll(".cta-dark h2").forEach(el => {
      gsap.from(el, {
        opacity: 0, y: 30, duration: 1,
        scrollTrigger: { trigger: el, start: "top 85%" }
      });
    });
  }

  /* ---------- Animated counters ---------- */
  const counters = document.querySelectorAll(".stat-number[data-count]");
  if (counters.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(c => observer.observe(c));
  }

  function animateCounter(el) {
    const target = parseInt(el.dataset.count, 10);
    const suffix = el.dataset.suffix || "";
    const duration = 1800;
    const start = performance.now();
    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.floor(eased * target);
      el.querySelector(".num-val").textContent = value.toLocaleString("en-IN");
      if (progress < 1) requestAnimationFrame(tick);
      else {
        el.querySelector(".num-val").textContent = target.toLocaleString("en-IN");
        el.classList.add("counted");
      }
    }
    requestAnimationFrame(tick);
  }

  /* ---------- Swiper: Testimonials ---------- */
  if (window.Swiper && document.querySelector(".testimonial-swiper")) {
    new Swiper(".testimonial-swiper", {
      loop: true,
      autoplay: { delay: 4200, disableOnInteraction: false },
      slidesPerView: 1,
      spaceBetween: 20,
      pagination: { el: ".testimonial-pagination", clickable: true },
      breakpoints: {
        768: { slidesPerView: 2 },
        1200: { slidesPerView: 3 }
      }
    });
  }

  /* ---------- Swiper: Project detail gallery hero (optional slider) ---------- */
  if (window.Swiper && document.querySelector(".pd-hero-swiper")) {
    new Swiper(".pd-hero-swiper", {
      loop: true,
      effect: "fade",
      autoplay: { delay: 5000 },
      fadeEffect: { crossFade: true }
    });
  }

  /* ---------- Three.js hero scene: soft floating "building" wireframes ---------- */
  initHeroScene();
});

function initHeroScene() {
  const canvas = document.getElementById("hero-canvas");
  if (!canvas || !window.THREE) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const THREE_ = window.THREE;
  let width = canvas.clientWidth || window.innerWidth;
  let height = canvas.clientHeight || window.innerHeight;

  const scene = new THREE_.Scene();
  const camera = new THREE_.PerspectiveCamera(55, width / height, 0.1, 1000);
  camera.position.set(0, 4, 42);

  const renderer = new THREE_.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.6));

  const gold = 0xc7a252;
  const navyLight = 0x2d5688;

  // Floating wireframe "building" blocks
  const group = new THREE_.Group();
  const buildingCount = width < 768 ? 8 : 16;
  for (let i = 0; i < buildingCount; i++) {
    const w = 1 + Math.random() * 1.6;
    const h = 3 + Math.random() * 8;
    const d = 1 + Math.random() * 1.6;
    const geo = new THREE_.BoxGeometry(w, h, d);
    const edges = new THREE_.EdgesGeometry(geo);
    const mat = new THREE_.LineBasicMaterial({
      color: Math.random() > 0.55 ? gold : navyLight,
      transparent: true,
      opacity: 0.35 + Math.random() * 0.35
    });
    const mesh = new THREE_.LineSegments(edges, mat);
    mesh.position.set(
      (Math.random() - 0.5) * 46,
      (Math.random() - 0.5) * 22 - h / 4,
      (Math.random() - 0.5) * 30 - 10
    );
    mesh.rotation.y = Math.random() * Math.PI;
    mesh.userData.floatSpeed = 0.15 + Math.random() * 0.25;
    mesh.userData.floatOffset = Math.random() * Math.PI * 2;
    mesh.userData.baseY = mesh.position.y;
    group.add(mesh);
  }
  scene.add(group);

  // Soft particle field
  const particleCount = width < 768 ? 120 : 260;
  const particleGeo = new THREE_.BufferGeometry();
  const positions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 70;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 40;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 50;
  }
  particleGeo.setAttribute("position", new THREE_.BufferAttribute(positions, 3));
  const particleMat = new THREE_.PointsMaterial({ color: gold, size: 0.18, transparent: true, opacity: 0.55 });
  const particles = new THREE_.Points(particleGeo, particleMat);
  scene.add(particles);

  let mouseX = 0, mouseY = 0;
  window.addEventListener("mousemove", (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5);
    mouseY = (e.clientY / window.innerHeight - 0.5);
  });

  const clock = new THREE_.Clock();
  let rafId = null;
  let isRunning = false;

  function animate() {
    rafId = requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    group.children.forEach(mesh => {
      mesh.position.y = mesh.userData.baseY + Math.sin(t * mesh.userData.floatSpeed + mesh.userData.floatOffset) * 0.8;
      mesh.rotation.y += 0.0015;
    });
    particles.rotation.y = t * 0.02;

    camera.position.x += (mouseX * 4 - camera.position.x) * 0.02;
    camera.position.y += (4 - mouseY * 3 - camera.position.y) * 0.02;
    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
  }

  function startLoop() {
    if (isRunning) return;
    isRunning = true;
    animate();
  }
  function stopLoop() {
    isRunning = false;
    if (rafId) cancelAnimationFrame(rafId);
    rafId = null;
  }

  // Only render while the hero is actually visible — avoids burning main-thread
  // time (and mobile battery) on a scene nobody can see, which is also what
  // was inflating TBT/FCP under CPU-throttled conditions.
  const heroSection = canvas.closest("section") || document.querySelector(".hero");
  if (heroSection && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !document.hidden) startLoop();
        else stopLoop();
      });
    }, { threshold: 0.01 });
    io.observe(heroSection);
  } else {
    startLoop();
  }

  window.addEventListener("resize", () => {
    width = canvas.clientWidth || window.innerWidth;
    height = canvas.clientHeight || window.innerHeight;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopLoop();
    else if (heroSection && heroSection.getBoundingClientRect().top < window.innerHeight && heroSection.getBoundingClientRect().bottom > 0) startLoop();
  });
}
