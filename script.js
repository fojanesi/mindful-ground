const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- mobile navigation ---------- */
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

/* ---------- scroll reveal ---------- */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

/* ---------- animated stat counters ---------- */
function animateCount(el) {
  const target = parseInt(el.dataset.count, 10);
  if (reducedMotion) {
    el.textContent = target;
    return;
  }
  const duration = 1400;
  const start = performance.now();
  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(target * eased);
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

const statObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        statObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.6 }
);

document.querySelectorAll("[data-count]").forEach((el) => statObserver.observe(el));

/* ---------- testimonial slider ---------- */
const slider = document.getElementById("slider");
if (slider) {
  const slides = slider.querySelectorAll(".slide");
  const dotsWrap = document.getElementById("sliderDots");
  let current = 0;
  let autoTimer;

  slides.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.setAttribute("aria-label", `Testimonial ${i + 1}`);
    if (i === 0) dot.classList.add("active");
    dot.addEventListener("click", () => goTo(i, true));
    dotsWrap.appendChild(dot);
  });

  const dots = dotsWrap.querySelectorAll("button");

  function goTo(index, manual = false) {
    slides[current].classList.remove("active");
    dots[current].classList.remove("active");
    current = (index + slides.length) % slides.length;
    slides[current].classList.add("active");
    dots[current].classList.add("active");
    if (manual) restartAuto();
  }

  document.getElementById("prevSlide").addEventListener("click", () => goTo(current - 1, true));
  document.getElementById("nextSlide").addEventListener("click", () => goTo(current + 1, true));

  function restartAuto() {
    clearInterval(autoTimer);
    if (!reducedMotion) autoTimer = setInterval(() => goTo(current + 1), 6500);
  }
  restartAuto();
}

/* ---------- scroll effects: progress bar, nav shadow, back-to-top, parallax ---------- */
const progressBar = document.getElementById("progressBar");
const nav = document.querySelector(".nav");
const backToTop = document.getElementById("backToTop");
const parallaxEls = document.querySelectorAll("[data-parallax]");
const parallaxBg = document.querySelector("[data-parallax-bg]");

backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" }));

let ticking = false;

function onScroll() {
  const scrollY = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;

  progressBar.style.width = `${(scrollY / docHeight) * 100}%`;
  nav.classList.toggle("scrolled", scrollY > 10);
  backToTop.classList.toggle("show", scrollY > 600);

  if (!reducedMotion) {
    parallaxEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      const offset = (rect.top + rect.height / 2 - window.innerHeight / 2) * parseFloat(el.dataset.parallax);
      el.style.transform = `translateY(${-offset}px)`;
    });

    if (parallaxBg) {
      const rect = parallaxBg.parentElement.getBoundingClientRect();
      if (rect.bottom > 0 && rect.top < window.innerHeight) {
        const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
        parallaxBg.style.transform = `translateY(${(progress - 0.5) * 80}px)`;
      }
    }
  }

  ticking = false;
}

window.addEventListener("scroll", () => {
  if (!ticking) {
    requestAnimationFrame(onScroll);
    ticking = true;
  }
});

onScroll();

/* ---------- active nav link highlighting ---------- */
const sections = ["about", "approach", "students", "fitness", "services", "faq"].map((id) => document.getElementById(id));
const navAnchors = document.querySelectorAll("a[data-nav]");

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navAnchors.forEach((a) => {
          a.classList.toggle("active", a.getAttribute("href") === `#${entry.target.id}`);
        });
      }
    });
  },
  { rootMargin: "-40% 0px -55% 0px" }
);

sections.forEach((s) => sectionObserver.observe(s));
