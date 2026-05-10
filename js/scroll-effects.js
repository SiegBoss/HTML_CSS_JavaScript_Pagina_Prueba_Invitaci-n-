/**
 * scroll-effects.js - Control visual dinámico PREMIUM
 * Maneja el Parallax a 60FPS y las apariciones de elementos (Fade-Up).
 */

document.addEventListener("DOMContentLoaded", () => {
  // --- 1. EFECTO PARALLAX FLUIDO A 60FPS ---
  const heroBg = document.querySelector(".hero__background");

  let lastKnownScrollPosition = 0;
  let ticking = false;

  window.addEventListener("scroll", () => {
    lastKnownScrollPosition = window.scrollY;

    // requestAnimationFrame evita que el celular se trabe al hacer scroll
    if (!ticking) {
      window.requestAnimationFrame(() => {
        // Solo ejecutamos el parallax si estamos en la primera pantalla por rendimiento
        if (heroBg && lastKnownScrollPosition < window.innerHeight) {
          heroBg.style.transform = `translateY(${lastKnownScrollPosition * 0.4}px)`;
        }
        ticking = false;
      });
      ticking = true;
    }
  });

  // --- 2. INTERSECTION OBSERVER (APARICIONES EN SCROLL) ---
  const fadeElements = document.querySelectorAll(".fade-up");

  const observerOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.15, // El elemento se revela cuando el 15% de él entra en pantalla
  };

  const fadeObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // Añadimos la clase que dispara la animación CSS
        entry.target.classList.add("is-visible");
        // Dejamos de observar para consumir menos memoria y ahorrar batería del cel
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  fadeElements.forEach((el) => {
    // Excluimos los del Hero, ya que esos los anima main.js al inicio
    if (!el.closest(".hero__content")) {
      fadeObserver.observe(el);
    }
  });
});
