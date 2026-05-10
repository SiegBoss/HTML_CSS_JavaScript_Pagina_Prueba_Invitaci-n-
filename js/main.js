/**
 * main.js - Lógica de inicialización
 * Controla el ciclo de vida inicial de la aplicación (Preloader y Hero Animations)
 */

document.addEventListener("DOMContentLoaded", () => {
  // Bloqueamos el scroll temporalmente mientras carga
  document.body.classList.add("no-scroll");

  const preloader = document.getElementById("preloader");
  const heroContent = document.querySelector(".hero__content");

  // Simulamos un tiempo de carga estético para permitir que la línea dorada se dibuje
  // En un entorno real con muchos assets, aquí se usaría el evento window.onload
  setTimeout(() => {
    // Desvanecemos el preloader
    preloader.classList.add("hidden");
    document.body.classList.remove("no-scroll");

    // Activamos las animaciones del Hero con un ligero delay
    // para un efecto de "revelación" cinematográfica
    setTimeout(() => {
      if (heroContent) {
        heroContent.classList.add("play-animations");
      }
    }, 600); // 600ms después de que el preloader empieza a desaparecer
  }, 2200); // 2.2 segundos de presencia del preloader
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

    // 2. Inyectamos el iframe dinámicamente.
    // Usamos una URL real de embed de Google Maps para Guadalajara/Zapopan para que se vea premium.
    // Nota: En producción, usarías la variable mapUrl si tus data-map tienen URLs reales de embed.
    mapContainer.innerHTML = `
      <iframe 
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d119463.38887961234!2d-103.43398781350417!3d20.67393831804246!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8428b18cb52fd39b%3A0xd43d84746024768e!2sGuadalajara%2C%20Jal.!5e0!3m2!1ses-419!2smx!4v1700000000000!5m2!1ses-419!2smx" 
        allowfullscreen="" 
        loading="lazy" 
        referrerpolicy="no-referrer-when-downgrade">
      </iframe>
    `;

    // 3. Mostramos el modal (esto dispara la animación CSS)
    mapModal.classList.remove("hidden");
  };

  // Función para cerrar el mapa
  const closeMap = () => {
    // 1. Ocultamos el modal
    mapModal.classList.add("hidden");

    // 2. Devolvemos el scroll al usuario
    document.body.classList.remove("no-scroll");

    // 3. Limpiamos el iframe después de que termine la animación (600ms)
    // para que no consuma memoria en segundo plano
    setTimeout(() => {
      mapContainer.innerHTML = "";
    }, 600);
  };

  // Escuchar clics en todos los botones de mapa
  mapButtons.forEach((button) => {
    // Prevenimos el comportamiento por defecto de enlaces vacíos
    button.addEventListener("click", (e) => {
      e.preventDefault();
      const mapUrl = button.getAttribute("data-map");
      openMap(mapUrl);
    });
  });

  // Escuchar clic en el botón de cerrar
  closeMapBtn.addEventListener("click", closeMap);

  // Detalle Premium: Cerrar el modal si hacen clic afuera (en el overlay oscuro)
  modalOverlay.addEventListener("click", closeMap);

  // Detalle Premium: Cerrar el modal con la tecla ESC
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
    // Creamos la "carta"
    const card = document.createElement("div");
    card.classList.add("lightbox-3d__card");

    // Clonamos la imagen original
    const imgClone = document.createElement("img");
    imgClone.src = img.src;
    imgClone.alt = img.alt;

    card.appendChild(imgClone);
    track.appendChild(card);
    cards.push(card);

    // Si dan clic en una carta que está a los lados (prev o next), navegamos hacia ella
    card.addEventListener("click", () => {
      if (card.classList.contains("is-prev")) navigate(-1);
      if (card.classList.contains("is-next")) navigate(1);
    });

    // Abrir el visor al dar clic en la galería original
    img.parentElement.addEventListener("click", () => {
      openLightbox(index);
    });
  });

  // 2. Función maestra para actualizar las posiciones 3D
  const updateGallery = () => {
    cards.forEach((card, i) => {
      // Limpiamos los estados anteriores
      card.classList.remove("is-active", "is-prev", "is-next");

      // Calculamos la nueva posición
      if (i === currentIndex) {
        card.classList.add("is-active");
      } else if (i === currentIndex - 1) {
        card.classList.add("is-prev");
      } else if (i === currentIndex + 1) {
        card.classList.add("is-next");
      }
      // Las demás se quedan sin clase (estado oculto por defecto en el CSS)
    });

    // Ocultar/Mostrar flechas si estamos en los extremos
    btnPrev.style.opacity = currentIndex === 0 ? "0" : "1";
    btnPrev.style.pointerEvents = currentIndex === 0 ? "none" : "auto";

    btnNext.style.opacity = currentIndex === cards.length - 1 ? "0" : "1";
    btnNext.style.pointerEvents =
      currentIndex === cards.length - 1 ? "none" : "auto";
  };

  // 3. Funciones de Navegación
  const navigate = (direction) => {
    const newIndex = currentIndex + direction;
    // Validamos que no se salga de los límites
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

  // 4. Asignar Eventos
  btnPrev.addEventListener("click", () => navigate(-1));
  btnNext.addEventListener("click", () => navigate(1));
  btnClose.addEventListener("click", closeLightbox);
  overlay.addEventListener("click", closeLightbox);

  // Soporte para teclado (Flechas y Escape)
  document.addEventListener("keydown", (e) => {
    if (lightbox3D.classList.contains("hidden")) return;

    if (e.key === "ArrowLeft") navigate(-1);
    if (e.key === "ArrowRight") navigate(1);
    if (e.key === "Escape") closeLightbox();
  });
});
