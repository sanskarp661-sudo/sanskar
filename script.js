// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Mobile menu
const toggle = document.querySelector(".nav-toggle");
const links = document.querySelector(".nav-links");
const setMenu = (open) => {
  links.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", open);
};
toggle.addEventListener("click", () => setMenu(!links.classList.contains("open")));
links.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

// Scroll progress bar + active nav link
const progress = document.querySelector(".progress");
const navLinks = [...links.querySelectorAll("a")];
const sections = navLinks.map((a) => document.querySelector(a.getAttribute("href")));
const onScroll = () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.width = (scrollY / max) * 100 + "%";
  let current = -1;
  sections.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * 0.4) current = i; });
  navLinks.forEach((a, i) => a.classList.toggle("active", i === current));
};
addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Spotlight that follows the cursor on cards
document.querySelectorAll(".spot").forEach((el) => {
  el.addEventListener("pointermove", (e) => {
    const r = el.getBoundingClientRect();
    el.style.setProperty("--x", e.clientX - r.left + "px");
    el.style.setProperty("--y", e.clientY - r.top + "px");
  });
});

// Reveal on scroll
const targets = document.querySelectorAll(".tile, .phases li, .service, .about, .skills, .contact, .section-h");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (e.isIntersecting) {
        const t = e.target;
        t.classList.add("in");
        io.unobserve(t);
        setTimeout(() => (t.style.transitionDelay = ""), 1000); // keep hover snappy afterwards
      }
    }),
    { threshold: 0.12 }
  );
  targets.forEach((t, i) => {
    t.classList.add("reveal");
    t.style.transitionDelay = (i % 3) * 80 + "ms";
    io.observe(t);
  });
}
