/**
 * media-player.js - Controlador de Audio Premium
 * Maneja la música de fondo con estado de reproducción y cambio de iconos SVG.
 * [NUEVO] Autoplay elegante: Inicia con la primera interacción del usuario.
 */

document.addEventListener("DOMContentLoaded", () => {
  const audioBtn = document.getElementById("audio-btn");
  const playIcon = document.querySelector(".play-icon");
  const pauseIcon = document.querySelector(".pause-icon");

  // 1. AQUÍ PONES TU CANCIÓN: Cambia esta ruta por la de tu archivo (ej. "audio/nuestra-cancion.mp3")
  const bgMusic = new Audio("/audio/Musica.mpeg");

  bgMusic.loop = true;
  bgMusic.volume = 0.4; // Volumen premium (sutil, 40% para no asustar al invitado)

  let isPlaying = false;
  let hasInteracted = false;

  // Función maestra para reproducir (maneja la promesa para evitar errores de consola)
  const playMusic = () => {
    bgMusic
      .play()
      .then(() => {
        isPlaying = true;
        playIcon.classList.add("hidden");
        pauseIcon.classList.remove("hidden");
      })
      .catch((error) => {
        console.warn(
          "Navegador bloqueó el autoplay hasta mayor interacción:",
          error,
        );
      });
  };

  // Función maestra para pausar
  const pauseMusic = () => {
    bgMusic.pause();
    isPlaying = false;
    playIcon.classList.remove("hidden");
    pauseIcon.classList.add("hidden");
  };

  // 2. Control manual (Cuando el invitado hace clic explícitamente en el botón flotante)
  audioBtn.addEventListener("click", (e) => {
    e.stopPropagation(); // Evita que este clic dispare el evento global de interacción
    hasInteracted = true;

    if (isPlaying) {
      pauseMusic();
    } else {
      playMusic();
    }
  });

  // 3. Autoplay Premium: Inicia en el primer roce, clic o scroll del invitado
  const startOnInteraction = () => {
    if (!hasInteracted) {
      hasInteracted = true;
      playMusic();

      // Limpieza: Ya inició la música, eliminamos estos "escuchas" para no consumir memoria
      document.removeEventListener("click", startOnInteraction);
      document.removeEventListener("touchstart", startOnInteraction);
      document.removeEventListener("scroll", startOnInteraction);
    }
  };

  // Escuchamos las interacciones naturales del usuario
  document.addEventListener("click", startOnInteraction);
  document.addEventListener("touchstart", startOnInteraction);
  document.addEventListener("scroll", startOnInteraction);
});
