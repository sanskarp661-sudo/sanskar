// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Mobile menu
const toggle = document.querySelector(".nav-toggle");
const links = document.querySelector(".nav-links");
const setMenu = (open) => {
  links.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", open);
  toggle.textContent = open ? "Close" : "Menu";
};
toggle.addEventListener("click", () => setMenu(!links.classList.contains("open")));
links.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

// Nav shadow + active section link
const nav = document.querySelector(".nav");
const navLinks = [...links.querySelectorAll("a:not(.nav-cta)")];
const sections = navLinks.map((a) => document.querySelector(a.getAttribute("href")));
const onScroll = () => {
  nav.classList.toggle("scrolled", scrollY > 10);
  let current = -1;
  sections.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * 0.4) current = i; });
  navLinks.forEach((a, i) => a.classList.toggle("active", i === current));
};
addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Reveal on scroll, with a small stagger between neighbours
const targets = document.querySelectorAll(".highlights, .about-grid, .section-title, .card, .phases li, .service, .skills, .contact");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const t = e.target;
      t.classList.add("in");
      io.unobserve(t);
      setTimeout(() => { t.classList.add("done"); t.style.transitionDelay = ""; }, 1200);
    }),
    { threshold: 0.12 }
  );
  targets.forEach((t) => {
    const siblings = [...t.parentElement.children];
    t.style.transitionDelay = (siblings.indexOf(t) % 3) * 90 + "ms";
    t.classList.add("reveal");
    io.observe(t);
  });
}
