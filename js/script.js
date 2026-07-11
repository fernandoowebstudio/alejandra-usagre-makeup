/* ============================================================================
   ALEJANDRA USAGRE — script.js
   ============================================================================

   ┌──────────────────────────────────────────────────────────────────────┐
   │  ZONA DE EDICIÓN RÁPIDA — DATOS DE CONTACTO                           │
   │  Cambia aquí el teléfono, el email, Instagram y el horario.           │
   │  Se actualizarán AUTOMÁTICAMENTE en toda la web (cabecera, portada,   │
   │  contacto, pie de página y botón flotante de WhatsApp) sin tener      │
   │  que buscarlos y cambiarlos uno a uno en el HTML.                     │
   └──────────────────────────────────────────────────────────────────────┘

   IMPORTANTE sobre el teléfono:
     - "telefono"           → cómo se MUESTRA en la web. Ejemplo: "654 997 496"
     - "telefonoWhatsapp"   → cómo se USA en los enlaces de WhatsApp.
                              Debe ir SIN espacios, SIN "+" y CON el prefijo
                              de país. España = 34. Ejemplo: "34654997496"

   IMPORTANTE sobre el email:
     - Debe ser una dirección de correo válida y en minúsculas.

   Después de editar este bloque, guarda el archivo y recarga la página
   (F5) en el navegador para ver los cambios.
   ============================================================================ */

const CONFIG = {
  telefono: "654 997 496",
  telefonoWhatsapp: "34654997496",
  email: "alejandrausagremontes1@gmail.com",
  instagramHandle: "@aleejandrausagre",
};

/* ==========================================================================
   A partir de aquí no es necesario editar nada — es la lógica de la web.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Aplicar CONFIG a toda la página ---------- */
  applyConfig();

  /* ---------- Pantalla de carga ---------- */
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('done'), 250);
  });
  // por si el evento "load" ya se ha disparado antes de llegar aquí
  setTimeout(() => loader.classList.add('done'), 1800);

  /* ---------- Cabecera al hacer scroll ---------- */
  const header = document.getElementById('siteHeader');
  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Menú móvil ---------- */
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');

  navToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen);
    navToggle.classList.toggle('is-active', isOpen);
  });

  mainNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------- Animación al hacer scroll (revelado suave) ---------- */
  const revealEls = document.querySelectorAll('[data-reveal]');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    revealEls.forEach(el => revealObserver.observe(el));
  } else {
    // Navegadores muy antiguos sin soporte: mostrar todo directamente
    revealEls.forEach(el => el.classList.add('in-view'));
  }

  /* ---------- Preguntas frecuentes (acordeón) ---------- */
  document.querySelectorAll('.faq-item').forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(openItem => {
        if (openItem !== item) {
          openItem.classList.remove('open');
          openItem.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
        }
      });
      item.classList.toggle('open', !isOpen);
      question.setAttribute('aria-expanded', String(!isOpen));
    });
  });

  /* ---------- Galería: ventana emergente (lightbox) ---------- */
  const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  let currentIndex = 0;

  function openLightbox(index) {
    currentIndex = index;
    const src = galleryItems[currentIndex].dataset.img;
    const alt = galleryItems[currentIndex].querySelector('img').alt;
    lightboxImg.src = src;
    lightboxImg.alt = alt;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  function showNext(dir) {
    currentIndex = (currentIndex + dir + galleryItems.length) % galleryItems.length;
    const src = galleryItems[currentIndex].dataset.img;
    const alt = galleryItems[currentIndex].querySelector('img').alt;
    lightboxImg.src = src;
    lightboxImg.alt = alt;
  }

  galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => openLightbox(index));
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener('click', () => showNext(-1));
  if (lightboxNext) lightboxNext.addEventListener('click', () => showNext(1));

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!lightbox || !lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') showNext(1);
    if (e.key === 'ArrowLeft') showNext(-1);
  });

  /* ---------- Formulario de contacto -> WhatsApp ---------- */
  const contactForm = document.getElementById('contactForm');
  const formNote = document.getElementById('formNote');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(contactForm);
      const nombre = data.get('nombre') || '';
      const telefono = data.get('telefono') || '';
      const email = data.get('email') || '';
      const servicio = data.get('servicio') || '';
      const mensaje = data.get('mensaje') || '';

      const text =
        `Hola, soy ${nombre}.%0A` +
        `Servicio: ${servicio}%0A` +
        (telefono ? `Teléfono: ${telefono}%0A` : '') +
        `Email: ${email}%0A` +
        `Mensaje: ${mensaje}`;

      formNote.textContent = 'Abriendo WhatsApp para enviar tu mensaje…';
      window.open(`https://wa.me/${CONFIG.telefonoWhatsapp}?text=${text}`, '_blank', 'noopener');
      contactForm.reset();
      setTimeout(() => { formNote.textContent = ''; }, 4000);
    });
  }

});

/* ==========================================================================
   applyConfig()
   Recorre la página y actualiza automáticamente:
     - todos los enlaces de WhatsApp (wa.me) con el número de CONFIG
     - todos los enlaces "mailto:" con el email de CONFIG
     - todos los textos marcados con data-cfg="telefono" / "email" / "instagramHandle"
   Así, cambiando solo el bloque CONFIG de arriba, toda la web se actualiza.
   ========================================================================== */
function applyConfig() {

  // 1) Enlaces de WhatsApp: se conserva el mensaje ya escrito en el enlace,
  //    solo se sustituye el número de teléfono.
  document.querySelectorAll('a.wa-link, a[href*="wa.me/"]').forEach(link => {
    const href = link.getAttribute('href');
    if (!href) return;
    const updated = href.replace(/wa\.me\/\d+/, `wa.me/${CONFIG.telefonoWhatsapp}`);
    link.setAttribute('href', updated);
  });

  // 2) Enlaces de email ("mailto:")
  document.querySelectorAll('a.email-link, a[href^="mailto:"]').forEach(link => {
    link.setAttribute('href', `mailto:${CONFIG.email}`);
  });

  // 3) Textos que muestran el teléfono, email o Instagram
  document.querySelectorAll('[data-cfg="telefono"]').forEach(el => {
    el.textContent = CONFIG.telefono;
  });
  document.querySelectorAll('[data-cfg="email"]').forEach(el => {
    el.textContent = CONFIG.email;
  });
  document.querySelectorAll('[data-cfg="instagramHandle"]').forEach(el => {
    el.textContent = CONFIG.instagramHandle;
  });
}
