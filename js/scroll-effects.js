/**
 * scroll-effects.js - Control visual dinámico
 * Maneja el Parallax y las apariciones de elementos (Fade-Up) al hacer scroll.
 */

document.addEventListener("DOMContentLoaded", () => {
  // --- 1. EFECTO PARALLAX SUTIL PARA EL HERO ---
  const heroBg = document.querySelector(".hero__background");

  // Usamos requestAnimationFrame implícito al vincularlo al evento scroll
  // Movemos el fondo a un 40% de la velocidad de scroll del usuario (0.4)
  window.addEventListener("scroll", () => {
    const scrolled = window.scrollY;

    // Solo ejecutamos el parallax si estamos en la primera pantalla por rendimiento
    if (heroBg && scrolled < window.innerHeight) {
      heroBg.style.transform = `translateY(${scrolled * 0.4}px)`;
    }
  });

  // --- 2. INTERSECTION OBSERVER (APARICIONES EN SCROLL) ---
  // Preparamos el terreno para las siguientes secciones (Historia, Reloj, etc.)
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
        // Dejamos de observar para consumir menos memoria
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observar todos los elementos con .fade-up
  fadeElements.forEach((el) => {
    // Excluimos los del Hero, ya que esos los anima main.js al inicio
    if (!el.closest(".hero__content")) {
      fadeObserver.observe(el);
    }
  });
});
