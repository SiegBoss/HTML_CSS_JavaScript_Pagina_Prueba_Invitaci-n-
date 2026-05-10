/**
 * particles.js - Sistema de Partículas Premium
 * Crea un efecto de polvo de estrellas o luciérnagas doradas flotando lentamente en el Hero.
 */

document.addEventListener("DOMContentLoaded", () => {
  const canvas = document.getElementById("particles-canvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  let particlesArray = [];

  // Ajustar el canvas al tamaño exacto de la ventana
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  // Escuchar el cambio de tamaño de la pantalla
  window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initParticles(); // Reiniciamos para evitar estiramientos
  });

  // Clase constructora para cada partícula individual
  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      // Tamaño aleatorio muy sutil (0.5 a 2.5 pixeles)
      this.size = Math.random() * 2 + 0.5;
      // Velocidad de movimiento lento y orgánico hacia arriba
      this.speedX = Math.random() * 1 - 0.5;
      this.speedY = Math.random() * -1 - 0.2;
      // Opacidad inicial
      this.opacity = Math.random() * 0.5 + 0.1;
      // Determinar si la partícula parpadea
      this.flickerSpeed = Math.random() * 0.02 + 0.005;
      this.flickerDir = Math.random() > 0.5 ? 1 : -1;
    }

    update() {
      // Movimiento
      this.x += this.speedX;
      this.y += this.speedY;

      // Parpadeo (cambio suave de opacidad)
      this.opacity += this.flickerSpeed * this.flickerDir;
      if (this.opacity >= 0.8 || this.opacity <= 0.1) {
        this.flickerDir *= -1; // Invertir dirección del parpadeo
      }

      // Si la partícula sale de la pantalla por arriba, la reubicamos abajo
      if (this.y < 0) {
        this.y = canvas.height;
        this.x = Math.random() * canvas.width;
      }
      // Si sale por los lados
      if (this.x < 0) {
        this.x = canvas.width;
      }
      if (this.x > canvas.width) {
        this.x = 0;
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      // Color dorado semitransparente usando la variable de diseño
      ctx.fillStyle = `rgba(212, 175, 55, ${this.opacity})`;
      ctx.fill();
    }
  }

  // Inicializar el sistema llenando el arreglo
  function initParticles() {
    particlesArray = [];
    // La cantidad de partículas depende del ancho de la pantalla (responsivo)
    const numberOfParticles = (canvas.width * canvas.height) / 9000;

    for (let i = 0; i < numberOfParticles; i++) {
      particlesArray.push(new Particle());
    }
  }

  // Bucle de animación a 60FPS
  function animateParticles() {
    // Limpiamos el canvas en cada frame
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Actualizamos y dibujamos cada partícula
    for (let i = 0; i < particlesArray.length; i++) {
      particlesArray[i].update();
      particlesArray[i].draw();
    }

    requestAnimationFrame(animateParticles);
  }

  // Iniciar
  initParticles();
  animateParticles();
});
