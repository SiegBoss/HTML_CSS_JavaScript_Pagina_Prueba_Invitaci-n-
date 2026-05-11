/**
 * media-player.js - Controlador de Audio Premium
 * Maneja la música de fondo con estado de reproducción y cambio de iconos SVG.
 * [CORRECCIÓN] Autoplay seguro vinculado al botón inicial para saltar bloqueos móviles.
 */

document.addEventListener("DOMContentLoaded", () => {
  const audioBtn = document.getElementById("audio-btn");
  const playIcon = document.querySelector(".play-icon");
  const pauseIcon = document.querySelector(".pause-icon");
  const startBtn = document.getElementById("start-experience"); // Botón del preloader

  // 1. AQUÍ PONES TU CANCIÓN: Cambia esta ruta por la de tu archivo
  const bgMusic = new Audio("audio/Musica.mpeg");

  bgMusic.loop = true;
  bgMusic.volume = 0.4; // Volumen premium (sutil, 40%)

  let isPlaying = false;

  // Función maestra para reproducir
  const playMusic = () => {
    bgMusic
      .play()
      .then(() => {
        isPlaying = true;
        playIcon.classList.add("hidden");
        pauseIcon.classList.remove("hidden");
      })
      .catch((error) => {
        console.warn("El navegador móvil bloqueó el autoplay:", error);
      });
  };

  // Función maestra para pausar
  const pauseMusic = () => {
    bgMusic.pause();
    isPlaying = false;
    playIcon.classList.remove("hidden");
    pauseIcon.classList.add("hidden");
  };

  // 2. Control manual (Cuando el invitado hace clic en el botón flotante)
  if (audioBtn) {
    audioBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (isPlaying) {
        pauseMusic();
      } else {
        playMusic();
      }
    });
  }

  // 3. Autoplay Seguro para Móviles (iOS / Android)
  // Al tocar "Abrir Invitación", el celular autoriza el audio sin problemas.
  if (startBtn) {
    startBtn.addEventListener("click", () => {
      playMusic();
    });

    // Soporte extra para toques rápidos (Tap) en pantallas táctiles
    startBtn.addEventListener(
      "touchstart",
      () => {
        if (!isPlaying) {
          playMusic();
        }
      },
      { passive: true },
    );
  }
});
