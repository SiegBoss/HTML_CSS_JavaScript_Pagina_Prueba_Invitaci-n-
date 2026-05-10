/**
 * main.js - Lógica de inicialización
 * Controla el ciclo de vida inicial de la aplicación (Preloader y Hero Animations)
 */

document.addEventListener("DOMContentLoaded", () => {
  // Bloqueamos el scroll temporalmente mientras carga
  document.body.classList.add("no-scroll");

  const preloader = document.getElementById("preloader");
  const heroContent = document.querySelector(".hero__content");
  const startBtn = document.getElementById("start-experience");

  // 1. Esperamos a que la línea dorada termine de dibujarse (1.5s) para mostrar el botón
  setTimeout(() => {
    if (startBtn) {
      startBtn.classList.add("show");
    }
  }, 1500);

  // 2. Esperamos el clic del usuario en el botón "Abrir Invitación"
  if (startBtn) {
    startBtn.addEventListener("click", () => {
      // Ocultamos la pantalla negra
      preloader.classList.add("hidden");
      // Devolvemos el scroll al usuario
      document.body.classList.remove("no-scroll");

      // 3. Activamos las animaciones de la portada con un ligero delay cinemático
      setTimeout(() => {
        if (heroContent) {
          heroContent.classList.add("play-animations");
        }
      }, 600);

      // Nota: ¡La música ya se reproducirá automáticamente gracias al listener global en media-player.js!
    });
  }
});

// ==========================================
// CONTROLADOR DEL MODAL DE MAPAS (PREMIUM)
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  const mapButtons = document.querySelectorAll(".btn-maps");
  const mapModal = document.getElementById("map-modal");

  // Si no existe el modal en esta página, detenemos la ejecución
  if (!mapModal) return;

  const closeMapBtn = document.getElementById("close-map");
  const mapContainer = document.getElementById("map-container");
  const modalOverlay = mapModal.querySelector(".map-modal__overlay");

  // Función para abrir el mapa
  const openMap = (mapUrl) => {
    // 1. Bloqueamos el scroll del fondo
    document.body.classList.add("no-scroll");

    // 2. [MEJORA CRÍTICA] Inyectamos el iframe usando la variable 'mapUrl' dinámica
    // para que muestre el lugar exacto (Iglesia o Hacienda) según el botón.
    mapContainer.innerHTML = `
      <iframe 
        src="${mapUrl}" 
        allowfullscreen="" 
        loading="lazy" 
        referrerpolicy="no-referrer-when-downgrade"
        style="border:0; width:100%; height:100%;">
      </iframe>
    `;

    // 3. Mostramos el modal
    mapModal.classList.remove("hidden");
  };

  // Función para cerrar el mapa
  const closeMap = () => {
    mapModal.classList.add("hidden");
    document.body.classList.remove("no-scroll");

    setTimeout(() => {
      mapContainer.innerHTML = "";
    }, 600);
  };

  // Escuchar clics en todos los botones de mapa
  mapButtons.forEach((button) => {
    button.addEventListener("click", (e) => {
      e.preventDefault();
      // Leemos el enlace específico que pusiste en el HTML (data-map)
      const mapUrl = button.getAttribute("data-map");
      if (mapUrl) {
        openMap(mapUrl);
      }
    });
  });

  // Eventos de cierre
  closeMapBtn.addEventListener("click", closeMap);
  modalOverlay.addEventListener("click", closeMap);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !mapModal.classList.contains("hidden")) {
      closeMap();
    }
  });
});

// ==========================================
// MOTOR 3D: CARRUSEL INMERSIVO DE GALERÍA
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  const galleryItems = document.querySelectorAll(".gallery-item img");
  const lightbox3D = document.getElementById("lightbox-3d");

  if (!lightbox3D || galleryItems.length === 0) return;

  const track = document.getElementById("lightbox-track");
  const btnPrev = document.getElementById("lightbox-prev");
  const btnNext = document.getElementById("lightbox-next");
  const btnClose = document.getElementById("close-lightbox-3d");
  const overlay = lightbox3D.querySelector(".lightbox-3d__overlay");

  let currentIndex = 0;
  let cards = [];

  // 1. Construir el escenario dinámicamente leyendo el HTML original
  galleryItems.forEach((img, index) => {
    const card = document.createElement("div");
    card.classList.add("lightbox-3d__card");

    const imgClone = document.createElement("img");
    imgClone.src = img.src;
    imgClone.alt = img.alt;

    card.appendChild(imgClone);
    track.appendChild(card);
    cards.push(card);

    card.addEventListener("click", () => {
      if (card.classList.contains("is-prev")) navigate(-1);
      if (card.classList.contains("is-next")) navigate(1);
    });

    img.parentElement.addEventListener("click", () => {
      openLightbox(index);
    });
  });

  // 2. Función maestra para actualizar las posiciones 3D
  const updateGallery = () => {
    cards.forEach((card, i) => {
      card.classList.remove("is-active", "is-prev", "is-next");

      if (i === currentIndex) {
        card.classList.add("is-active");
      } else if (i === currentIndex - 1) {
        card.classList.add("is-prev");
      } else if (i === currentIndex + 1) {
        card.classList.add("is-next");
      }
    });

    btnPrev.style.opacity = currentIndex === 0 ? "0" : "1";
    btnPrev.style.pointerEvents = currentIndex === 0 ? "none" : "auto";

    btnNext.style.opacity = currentIndex === cards.length - 1 ? "0" : "1";
    btnNext.style.pointerEvents =
      currentIndex === cards.length - 1 ? "none" : "auto";
  };

  // 3. Funciones de Navegación
  const navigate = (direction) => {
    const newIndex = currentIndex + direction;
    if (newIndex >= 0 && newIndex < cards.length) {
      currentIndex = newIndex;
      updateGallery();
    }
  };

  const openLightbox = (index) => {
    currentIndex = index;
    updateGallery();
    document.body.classList.add("no-scroll");
    lightbox3D.classList.remove("hidden");
  };

  const closeLightbox = () => {
    lightbox3D.classList.add("hidden");
    document.body.classList.remove("no-scroll");
  };

  // 4. Asignar Eventos Básicos
  btnPrev.addEventListener("click", () => navigate(-1));
  btnNext.addEventListener("click", () => navigate(1));
  btnClose.addEventListener("click", closeLightbox);
  overlay.addEventListener("click", closeLightbox);

  document.addEventListener("keydown", (e) => {
    if (lightbox3D.classList.contains("hidden")) return;
    if (e.key === "ArrowLeft") navigate(-1);
    if (e.key === "ArrowRight") navigate(1);
    if (e.key === "Escape") closeLightbox();
  });

  // 5. [NUEVO] Soporte Táctil Premium (Swipe en Celulares)
  let touchStartX = 0;
  let touchEndX = 0;

  // Escuchamos cuando el usuario pone el dedo
  lightbox3D.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].screenX;
    },
    { passive: true },
  );

  // Escuchamos cuando el usuario quita el dedo y calculamos el movimiento
  lightbox3D.addEventListener(
    "touchend",
    (e) => {
      touchEndX = e.changedTouches[0].screenX;
      handleSwipe();
    },
    { passive: true },
  );

  const handleSwipe = () => {
    const swipeThreshold = 40; // Sensibilidad del deslizamiento en pixeles
    if (touchStartX - touchEndX > swipeThreshold) {
      navigate(1); // Deslizó a la izquierda -> Siguiente foto
    }
    if (touchEndX - touchStartX > swipeThreshold) {
      navigate(-1); // Deslizó a la derecha -> Foto anterior
    }
  };
});

// ==========================================
// CONTROLADOR DE OUTFITS (ACORDEÓN)
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  const btnOutfits = document.getElementById("btn-show-outfits");
  const outfitsContainer = document.getElementById("outfits-container");

  if (!btnOutfits || !outfitsContainer) return;

  btnOutfits.addEventListener("click", () => {
    // 1. Alternamos la clase 'active' que dispara la animación CSS
    btnOutfits.classList.toggle("active");
    outfitsContainer.classList.toggle("active");

    // 2. [UX] Cambiamos el texto dinámicamente para una mejor experiencia
    const btnText = btnOutfits.querySelector("span");

    if (outfitsContainer.classList.contains("active")) {
      btnText.innerText = "Ocultar Sugerencias";

      // 3. [Detalle Premium] Scroll suave automático hacia las fotos
      // para que el usuario no se pierda el despliegue en pantallas pequeñas
      setTimeout(() => {
        outfitsContainer.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
        });
      }, 400);
    } else {
      btnText.innerText = "Sugerencias de Outfit";
    }
  });
});

// ==========================================
// LÓGICA DE AGENDAR EN CALENDARIO
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  const btnCalendar = document.getElementById("btn-add-calendar");

  if (!btnCalendar) return;

  btnCalendar.addEventListener("click", () => {
    // Configuración del evento
    const event = {
      title: "Boda Elena & Mateo 🥂",
      description:
        "¡El gran día ha llegado! No olvides tu invitación digital. Nos vemos en el Templo Expiatorio.",
      location: "Templo Expiatorio del Santísimo Sacramento, Guadalajara, Jal.",
      startDate: "20261124T180000", // Formato: YYYYMMDDTHHmmss
      endDate: "20261125T040000", // Termina a las 4 AM del día siguiente
    };

    // Construcción de URL para Google Calendar
    const googleUrl = `https://www.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(event.title)}&dates=${event.startDate}/${event.endDate}&details=${encodeURIComponent(event.description)}&location=${encodeURIComponent(event.location)}`;

    // En celulares, abrimos directamente Google Calendar por ser lo más universal
    // Pero en una implementación Pro, podrías descargar un archivo .ics
    window.open(googleUrl, "_blank");
  });
});
