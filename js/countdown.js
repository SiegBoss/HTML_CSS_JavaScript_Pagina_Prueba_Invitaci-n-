/**
 * countdown.js - Reloj Regresivo
 * Calcula el tiempo restante hasta la fecha del evento y actualiza la UI.
 */

document.addEventListener("DOMContentLoaded", () => {
  // Definir la fecha del evento (Año, Mes [0-11], Día, Hora, Minuto)
  // Nota: El mes en JS empieza en 0 (0 = Enero, 10 = Noviembre)
  const targetDate = new Date(2026, 10, 24, 18, 0, 0).getTime();

  // Obtener los elementos del DOM
  const daysEl = document.getElementById("cd-days");
  const hoursEl = document.getElementById("cd-hours");
  const minutesEl = document.getElementById("cd-minutes");
  const secondsEl = document.getElementById("cd-seconds");

  // Función auxiliar para agregar ceros a la izquierda (ej: 9 -> 09)
  const formatNumber = (num) => {
    return num < 10 ? `0${num}` : num;
  };

  const updateCountdown = () => {
    const now = new Date().getTime();
    const distance = targetDate - now;

    // Si la fecha ya pasó, detenemos el contador en cero
    if (distance < 0) {
      clearInterval(timerInterval);
      daysEl.innerText = "00";
      hoursEl.innerText = "00";
      minutesEl.innerText = "00";
      secondsEl.innerText = "00";
      return;
    }

    // Cálculos matemáticos de tiempo
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
      (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
    );
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Actualizar el DOM
    daysEl.innerText = formatNumber(days);
    hoursEl.innerText = formatNumber(hours);
    minutesEl.innerText = formatNumber(minutes);
    secondsEl.innerText = formatNumber(seconds);
  };

  // Ejecutar inmediatamente para evitar el "00" inicial por un segundo
  updateCountdown();

  // Actualizar cada segundo
  const timerInterval = setInterval(updateCountdown, 1000);
});
