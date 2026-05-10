/**
 * rsvp-demo.js - Simulador de Confirmación, Generador QR y Notificaciones
 * Maneja el flujo visual del formulario, el modal de carga, dibuja un QR falso
 * y gestiona las notificaciones flotantes (Toasts) premium.
 */

document.addEventListener("DOMContentLoaded", () => {
  // ==========================================
  // 1. SISTEMA DE NOTIFICACIONES (TOASTS)
  // ==========================================
  const showToast = (message) => {
    const toast = document.createElement("div");
    toast.innerText = message;

    // Inyectamos los estilos directo por JS para no ensuciar el CSS
    Object.assign(toast.style, {
      position: "fixed",
      bottom: "40px",
      left: "50%",
      transform: "translateX(-50%) translateY(100px)",
      background: "rgba(212, 175, 55, 0.95)", // Dorado premium
      backdropFilter: "blur(10px)",
      color: "#000",
      padding: "16px 32px",
      borderRadius: "50px",
      fontFamily: "'Montserrat', sans-serif",
      fontSize: "0.9rem",
      fontWeight: "600",
      boxShadow: "0 15px 30px rgba(0,0,0,0.4)",
      opacity: "0",
      transition: "all 0.5s cubic-bezier(0.25, 1, 0.5, 1)",
      zIndex: "10000",
      pointerEvents: "none",
    });

    document.body.appendChild(toast);

    // Animar entrada
    setTimeout(() => {
      toast.style.transform = "translateX(-50%) translateY(0)";
      toast.style.opacity = "1";
    }, 100);

    // Animar salida y destruir
    setTimeout(() => {
      toast.style.transform = "translateX(-50%) translateY(100px)";
      toast.style.opacity = "0";
      setTimeout(() => toast.remove(), 500);
    }, 3500); // El mensaje dura 3.5 segundos
  };

  // ==========================================
  // 2. INTERCEPTAR BOTONES (SPOTIFY Y BANCO)
  // ==========================================

  // Formulario Spotify
  const spotifyForm = document.getElementById("spotify-form");
  if (spotifyForm) {
    const spotifyBtn = spotifyForm.querySelector(".btn-song");
    if (spotifyBtn) spotifyBtn.removeAttribute("onclick"); // Matamos el alert feo

    spotifyForm.addEventListener("submit", (e) => {
      e.preventDefault();
      showToast("¡Canción enviada exitosamente al DJ! 🎵");
      spotifyForm.reset();
    });
  }

  // Botón Cuenta Bancaria
  const giftButtons = document.querySelectorAll(".btn-gift");
  giftButtons.forEach((btn) => {
    if (btn.innerText.includes("Ver Datos")) {
      btn.removeAttribute("onclick"); // Matamos el alert feo
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        // Simula copiar al portapapeles
        navigator.clipboard
          .writeText("012345678901234567")
          .then(() => {
            showToast("CLABE copiada al portapapeles ✨");
          })
          .catch(() => {
            // Fallback por si el navegador bloquea el portapapeles
            showToast("CLABE: 012345678901234567 ✨");
          });
      });
    }
  });

  // ==========================================
  // 3. LÓGICA DEL QR Y RSVP ORIGINAL
  // ==========================================
  const rsvpForm = document.getElementById("rsvp-form");
  const qrModal = document.getElementById("qr-modal");
  const qrLoader = document.getElementById("qr-loader");
  const qrSuccess = document.getElementById("qr-success");
  const closeModalBtn = document.getElementById("close-modal");

  const displayName = document.getElementById("display-name");
  const displayCount = document.getElementById("display-count");
  const canvas = document.getElementById("qr-canvas");

  const drawFakeQR = () => {
    const ctx = canvas.getContext("2d");
    const size = 200;
    const modules = 20;
    const mSize = size / modules;

    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, size, size);
    ctx.fillStyle = "#000000";

    const drawFinder = (x, y) => {
      ctx.fillRect(x * mSize, y * mSize, 6 * mSize, 6 * mSize);
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect((x + 1) * mSize, (y + 1) * mSize, 4 * mSize, 4 * mSize);
      ctx.fillStyle = "#000000";
      ctx.fillRect((x + 2) * mSize, (y + 2) * mSize, 2 * mSize, 2 * mSize);
    };

    drawFinder(1, 1);
    drawFinder(13, 1);
    drawFinder(1, 13);

    for (let row = 0; row < modules; row++) {
      for (let col = 0; col < modules; col++) {
        const isTopLeft = row < 8 && col < 8;
        const isTopRight = row < 8 && col > 11;
        const isBottomLeft = row > 11 && col < 8;

        if (!isTopLeft && !isTopRight && !isBottomLeft) {
          if (Math.random() > 0.5) {
            ctx.fillRect(col * mSize, row * mSize, mSize, mSize);
          }
        }
      }
    }
  };

  if (rsvpForm) {
    rsvpForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const nameInput = document.getElementById("guest-name").value;
      const countInput = document.getElementById("guest-count").value;

      if (!nameInput || !countInput) return;

      displayName.innerText = nameInput;
      displayCount.innerText =
        countInput + (countInput === "1" ? " Persona" : " Personas");

      qrModal.classList.remove("hidden");
      qrLoader.classList.add("active");
      qrSuccess.classList.remove("active");
      qrSuccess.classList.add("hidden");

      document.body.classList.add("no-scroll");

      setTimeout(() => {
        qrLoader.classList.remove("active");
        qrLoader.classList.add("hidden");

        qrSuccess.classList.remove("hidden");
        qrSuccess.classList.add("active");

        drawFakeQR();
        rsvpForm.reset();
        showToast("¡Pase VIP generado exitosamente! 🥂");
      }, 2500);
    });
  }

  if (closeModalBtn) {
    closeModalBtn.addEventListener("click", () => {
      qrModal.classList.add("hidden");
      document.body.classList.remove("no-scroll");

      setTimeout(() => {
        qrLoader.classList.remove("hidden");
        qrSuccess.classList.add("hidden");
        qrSuccess.classList.remove("active");
      }, 500);
    });
  }
});
