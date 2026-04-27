const revealItems = document.querySelectorAll(".panel, .project-card, .hero-copy, .hero-card, .hero-strip");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.16,
    rootMargin: "0px 0px -40px 0px"
  }
);

revealItems.forEach((item, index) => {
  item.style.transitionDelay = `${Math.min(index * 80, 520)}ms`;
  observer.observe(item);
});

const hero = document.querySelector(".hero");

if (hero && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  hero.addEventListener("pointermove", (event) => {
    const rect = hero.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    hero.style.setProperty("--pointer-x", `${x}`);
    hero.style.setProperty("--pointer-y", `${y}`);
    hero.style.transform = `perspective(1200px) rotateX(${(0.5 - y) * 1.8}deg) rotateY(${(x - 0.5) * 2.8}deg)`;
  });

  hero.addEventListener("pointerleave", () => {
    hero.style.transform = "";
  });
}
