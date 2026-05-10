/**
 * media-player.js - Controlador de Audio Premium
 * Maneja la música de fondo con estado de reproducción y cambio de iconos SVG.
 */

document.addEventListener("DOMContentLoaded", () => {
  const audioBtn = document.getElementById("audio-btn");
  const playIcon = document.querySelector(".play-icon");
  const pauseIcon = document.querySelector(".pause-icon");

  // Instanciamos el audio en memoria.
  // Usamos un track de prueba relajante. En producción, cambiar por la ruta del archivo final.
  const bgMusic = new Audio(
    "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  );
  bgMusic.loop = true;
  bgMusic.volume = 0.4; // Volumen sutil (40%) para no asustar al usuario

  let isPlaying = false;

  audioBtn.addEventListener("click", () => {
    if (isPlaying) {
      // Pausar
      bgMusic.pause();
      playIcon.classList.remove("hidden");
      pauseIcon.classList.add("hidden");
    } else {
      // Reproducir
      // El catch maneja posibles bloqueos del navegador si el usuario no ha interactuado
      bgMusic.play().catch((error) => {
        console.warn(
          "Reproducción bloqueada por políticas del navegador:",
          error,
        );
      });
      playIcon.classList.add("hidden");
      pauseIcon.classList.remove("hidden");
    }
    isPlaying = !isPlaying;
  });
});
