/**
 * TINTA, PAPEL & CO. — SCRIPT INTERACTIVO
 * Implementa el flujo de usuario (User Flow <= 5 pasos) y las interacciones de la tienda:
 * - Carrusel de productos reales en el Hero
 * - Filtros de catálogo y búsqueda en tiempo real con efecto destello
 * - Vista rápida de producto y lector de artículos del blog
 * - Cotización directa de packs promocionales
 * - Carrito / Lista "Mi Pedido Creativo" conectado al formulario postal
 * - Menú móvil accesible y ScrollSpy
 */

document.addEventListener('DOMContentLoaded', () => {
  const PRODUCTS = {
    'libreta-coquette': {
      title: 'Libretas',
      category: 'Cuadernos',
      price: 18.00,
      img: 'imagenes/agenda-personalizada.jpg',
      desc: 'Libreta artesanal en tamaño A5 con portada laminada personalizada con tu nombre o temática favorita, hojas de buen gramaje y anillado resistente.'
    },
    'set-creativo': {
      title: 'Set creativo',
      category: 'Papelería',
      price: 25.00,
      img: 'imagenes/stickers-tarjetas.jpg',
      desc: 'Incluye stickers troquelados a todo color con diseños originales y tarjetas de agradecimiento ideales para decorar libretas, regalos o envíos.'
    },
    'agenda-2026': {
      title: 'Agenda Anillada 2026',
      category: 'Cuadernos',
      price: 45.00,
      img: 'imagenes/agenda-personalizada.jpg',
      desc: 'Agenda anual 2026 con planificador mensual y semanal, sección de metas, bolsillo interior y tapa dura personalizada con tu nombre.'
    },
    'tote-ilustrada': {
      title: 'Tote Bag Ilustrada',
      category: 'Accesorios',
      price: 35.00,
      img: 'imagenes/tote-tinta-papel.jpg',
      desc: 'Bolsa ecológica en tono rosado con ilustraciones exclusivas de Tinta, Papel & Co. Ligera, resistente y perfecta para llevar tus cuadernos.'
    },
    'pack-emprendedor': {
      title: 'Tarjetas Emprendimiento',
      category: 'Papelería',
      price: 32.00,
      img: 'imagenes/tarjetas-emprendimiento.jpg',
      desc: 'Pack de tarjetas personalizadas ("¡Hola llegué!", "¿Me etiquetas?" o "Gracias por elegirnos") adaptadas a la identidad visual de tu marca.'
    },
    'detalle-regalo': {
      title: 'Detalle Creativo',
      category: 'Regalos',
      price: 28.00,
      img: 'imagenes/regalo-detalle-mama.jpg',
      desc: 'Tarjeta troquelada con mensaje especial acompañada de detalle decorativo, ideal para cumpleaños, Día de la Madre o recordatorios.'
    }
  };

  const BLOG_ARTICLES = [
    {
      tag: 'Artículos • Organización',
      title: '5 ideas para personalizar tu agenda 2026',
      img: 'imagenes/agenda-personalizada.jpg',
      desc: 'Elige una paleta de colores que te inspire, usa stickers para marcar fechas clave, agrega separadores por mes, dedica una página a tus metas trimestrales y personaliza la portada con tu nombre para sentirla realmente tuya.'
    },
    {
      tag: 'Noticias • Emprendimientos',
      title: 'Por qué las tarjetas de agradecimiento fidelizan',
      img: 'imagenes/tarjetas-emprendimiento.jpg',
      desc: 'Incluir una tarjeta de agradecimiento con tu usuario de Instagram y una frase cercana transforma la entrega de un pedido en un momento memorable, motiva a tus clientas a etiquetarte y refuerza la identidad de tu emprendimiento.'
    },
    {
      tag: 'Inspiración • Regalos',
      title: 'Detalles personalizados que dejan huella',
      img: 'imagenes/regalo-detalle-mama.jpg',
      desc: 'Un obsequio no necesita ser enorme para emocionar: combinar una tarjeta ilustrada con un mensaje significativo y un accesorio útil (como pinzas, gloss o mini calendarios) convierte cualquier detalle en un recuerdo especial.'
    }
  ];

  // 1. Carrusel del Hero
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.media-dots .dot');
  const prevBtn = document.getElementById('heroPrev');
  const nextBtn = document.getElementById('heroNext');
  let currentSlide = 0;

  const showSlide = (index) => {
    if (!slides.length) return;
    currentSlide = (index + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('active', i === currentSlide));
    dots.forEach((d, i) => d.classList.toggle('active', i === currentSlide));
  };

  if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => showSlide(currentSlide - 1));
    nextBtn.addEventListener('click', () => showSlide(currentSlide + 1));
  }

  dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => showSlide(idx));
  });

  if (slides.length > 1) {
    setInterval(() => showSlide(currentSlide + 1), 5000);
  }

  // 2. Filtrado y búsqueda del catálogo con efecto destello
  const filterChips = document.querySelectorAll('.filter-chip');
  const catalogItems = document.querySelectorAll('.catalog-item');
  const catalogSearchInput = document.getElementById('catalogSearchInput');
  const emptyCatalogMsg = document.getElementById('emptyCatalogMsg');
  const quickFilterBtns = document.querySelectorAll('.quick-filter-btn');

  let activeFilter = 'todos';
  let activeQuery = '';

  const triggerDestello = (el) => {
    if (!el) return;
    el.classList.add('destello');
    setTimeout(() => el.classList.remove('destello'), 480);
  };

  const applyCatalogFilters = (withFlash = false) => {
    let visibleCount = 0;

    catalogItems.forEach(item => {
      const cats = (item.getAttribute('data-categoria') || '').toLowerCase();
      const titleData = (item.getAttribute('data-title') || '').toLowerCase();
      const textData = item.textContent.toLowerCase();

      const matchesCategory = activeFilter === 'todos' || cats.includes(activeFilter);
      const matchesSearch = activeQuery === '' || titleData.includes(activeQuery) || textData.includes(activeQuery);
      const isVisible = matchesCategory && matchesSearch;

      item.classList.toggle('oculto', !isVisible);
      if (isVisible) {
        visibleCount += 1;
        if (withFlash) {
          item.querySelectorAll('.destello-target').forEach(triggerDestello);
        }
      }
    });

    if (emptyCatalogMsg) {
      emptyCatalogMsg.hidden = visibleCount > 0;
    }
  };

  filterChips.forEach(chip => {
    chip.addEventListener('click', () => {
      filterChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      activeFilter = chip.getAttribute('data-filtro') || 'todos';
      applyCatalogFilters(true);
    });
  });

  if (catalogSearchInput) {
    catalogSearchInput.addEventListener('input', (e) => {
      activeQuery = e.target.value.toLowerCase().trim();
      applyCatalogFilters(false);
    });
  }

  quickFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetFilter = btn.getAttribute('data-go-filter') || 'todos';
      const targetChip = document.querySelector(`.filter-chip[data-filtro="${targetFilter}"]`);
      if (targetChip) targetChip.click();
      document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Destello sutil en precios al pasar el mouse por tarjetas o packs
  document.querySelectorAll('.product-card, .pack-box').forEach(box => {
    box.addEventListener('mouseenter', () => {
      const priceEl = box.querySelector('.destello-target');
      if (priceEl && !priceEl.classList.contains('destello')) {
        triggerDestello(priceEl);
      }
    });
  });

  // 3. Buscador desplegable del header
  const searchBtn = document.getElementById('searchBtn');
  const searchDrawer = document.getElementById('searchDrawer');
  const closeSearchBtn = document.getElementById('closeSearchBtn');
  const headerSearchInput = document.getElementById('searchInput');

  if (searchBtn && searchDrawer && closeSearchBtn && headerSearchInput) {
    const openSearch = () => {
      searchDrawer.classList.add('is-open');
      searchDrawer.setAttribute('aria-hidden', 'false');
      headerSearchInput.focus();
    };

    const closeSearch = () => {
      searchDrawer.classList.remove('is-open');
      searchDrawer.setAttribute('aria-hidden', 'true');
    };

    searchBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      searchDrawer.classList.contains('is-open') ? closeSearch() : openSearch();
    });

    closeSearchBtn.addEventListener('click', closeSearch);

    headerSearchInput.addEventListener('input', (e) => {
      activeQuery = e.target.value.toLowerCase().trim();
      if (catalogSearchInput) catalogSearchInput.value = e.target.value;
      applyCatalogFilters(false);
      if (activeQuery.length >= 2) {
        document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' });
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && searchDrawer.classList.contains('is-open')) closeSearch();
    });

    document.addEventListener('click', (e) => {
      if (searchDrawer.classList.contains('is-open') && !searchDrawer.contains(e.target) && !searchBtn.contains(e.target)) {
        closeSearch();
      }
    });
  }

  // 4. Modal de producto y blog
  const modalBackdrop = document.getElementById('productModal');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const modalImg = document.getElementById('modalImg');
  const modalTag = document.getElementById('modalTag');
  const modalTitle = document.getElementById('modalTitle');
  const modalPrice = document.getElementById('modalPrice');
  const modalDesc = document.getElementById('modalDesc');
  const modalCustomWrap = document.getElementById('modalCustomWrap');
  const modalCustomNote = document.getElementById('modalCustomNote');
  const modalAddCartBtn = document.getElementById('modalAddCartBtn');
  const modalQuoteBtn = document.getElementById('modalQuoteBtn');
  let activeProductId = null;

  const openModal = () => {
    modalBackdrop?.classList.add('is-open');
    modalBackdrop?.setAttribute('aria-hidden', 'false');
  };

  const closeModal = () => {
    modalBackdrop?.classList.remove('is-open');
    modalBackdrop?.setAttribute('aria-hidden', 'true');
  };

  document.querySelectorAll('.view-product-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-id');
      const product = PRODUCTS[id];
      if (!product) return;

      activeProductId = id;
      modalImg.src = product.img;
      modalImg.alt = product.title;
      modalTag.textContent = product.category;
      modalTitle.textContent = product.title;
      modalPrice.textContent = `S/ ${product.price.toFixed(2)}`;
      modalPrice.style.display = 'block';
      modalDesc.textContent = product.desc;
      modalCustomWrap.style.display = 'block';
      modalCustomNote.value = '';
      modalAddCartBtn.style.display = 'inline-flex';
      modalQuoteBtn.style.display = 'inline-flex';
      openModal();
    });
  });

  document.querySelectorAll('.blog-read-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-article'));
      const article = BLOG_ARTICLES[idx];
      if (!article) return;

      activeProductId = null;
      modalImg.src = article.img;
      modalImg.alt = article.title;
      modalTag.textContent = article.tag;
      modalTitle.textContent = article.title;
      modalPrice.style.display = 'none';
      modalDesc.textContent = article.desc;
      modalCustomWrap.style.display = 'none';
      modalAddCartBtn.style.display = 'none';
      modalQuoteBtn.style.display = 'inline-flex';
      openModal();
    });
  });

  closeModalBtn?.addEventListener('click', closeModal);
  modalBackdrop?.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeModal();
  });

  modalQuoteBtn?.addEventListener('click', () => {
    if (activeProductId && PRODUCTS[activeProductId]) {
      const product = PRODUCTS[activeProductId];
      const note = modalCustomNote ? modalCustomNote.value.trim() : '';
      const mensajeField = document.getElementById('mensaje');
      if (mensajeField) {
        mensajeField.value = `Hola Tinta, Papel & Co., me gustaría cotizar: ${product.title} (S/ ${product.price.toFixed(2)})${note ? ` — Nota: ${note}` : ''}.`;
      }
    }
    closeModal();
  });

  // Cotización rápida desde tarjetas de Packs
  document.querySelectorAll('.pack-quote-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const packName = btn.getAttribute('data-pack');
      const selectField = document.getElementById('productoSelect');
      const mensajeField = document.getElementById('mensaje');
      if (selectField) selectField.value = 'Pack Estudiante / Emprendedora';
      if (mensajeField && packName) {
        mensajeField.value = `Hola Tinta, Papel & Co., quiero cotizar el ${packName}. Mi temática o colores favoritos son: `;
      }
    });
  });

  // 5. Mi Pedido Creativo (carrito conectado al formulario postal)
  const cartBtn = document.getElementById('cartBtn');
  const cartDrawer = document.getElementById('cartDrawer');
  const closeCartBtn = document.getElementById('closeCartBtn');
  const drawerOverlay = document.getElementById('drawerOverlay');
  const cartItemsList = document.getElementById('cartItemsList');
  const cartCount = document.getElementById('cartCount');
  const cartTotal = document.getElementById('cartTotal');
  const checkoutToFormBtn = document.getElementById('checkoutToFormBtn');

  const cart = [];

  const openCart = () => {
    cartDrawer?.classList.add('is-open');
    cartDrawer?.setAttribute('aria-hidden', 'false');
    if (drawerOverlay) drawerOverlay.hidden = false;
  };

  const closeCart = () => {
    cartDrawer?.classList.remove('is-open');
    cartDrawer?.setAttribute('aria-hidden', 'true');
    if (drawerOverlay) drawerOverlay.hidden = true;
  };

  const renderCart = () => {
    if (!cartItemsList || !cartCount || !cartTotal) return;
    cartCount.textContent = String(cart.length);

    if (cart.length === 0) {
      cartItemsList.innerHTML = '<p class="cart-empty-state">Aún no agregaste productos. Explora el catálogo y toca <strong>+</strong> para armar tu pedido.</p>';
      cartTotal.textContent = 'S/ 0.00';
      return;
    }

    let total = 0;
    cartItemsList.innerHTML = '';

    cart.forEach((item, index) => {
      total += item.price;

      const row = document.createElement('div');
      row.className = 'cart-item-row';

      const img = document.createElement('img');
      img.src = item.img;
      img.alt = item.title;

      const meta = document.createElement('div');
      meta.className = 'cart-item-meta';

      const title = document.createElement('h4');
      title.textContent = item.title;

      const price = document.createElement('p');
      price.textContent = `S/ ${item.price.toFixed(2)}${item.note ? ` · "${item.note}"` : ''}`;

      meta.append(title, price);

      const removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.className = 'cart-remove-btn';
      removeBtn.setAttribute('aria-label', 'Quitar producto');
      removeBtn.textContent = '×';
      removeBtn.addEventListener('click', () => {
        cart.splice(index, 1);
        renderCart();
      });

      row.append(img, meta, removeBtn);
      cartItemsList.appendChild(row);
    });

    cartTotal.textContent = `S/ ${total.toFixed(2)}`;
  };

  const addProductToCart = (id, note = '') => {
    const product = PRODUCTS[id];
    if (!product) return;
    cart.push({ id, ...product, note });
    renderCart();
    openCart();
  };

  document.querySelectorAll('.add-cart-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      addProductToCart(btn.getAttribute('data-id'));
    });
  });

  modalAddCartBtn?.addEventListener('click', () => {
    if (!activeProductId) return;
    const note = modalCustomNote ? modalCustomNote.value.trim() : '';
    closeModal();
    addProductToCart(activeProductId, note);
  });

  cartBtn?.addEventListener('click', openCart);
  closeCartBtn?.addEventListener('click', closeCart);
  drawerOverlay?.addEventListener('click', closeCart);

  checkoutToFormBtn?.addEventListener('click', () => {
    const mensajeField = document.getElementById('mensaje');
    if (mensajeField && cart.length > 0) {
      const summaryLines = cart.map((item, i) => `${i + 1}. ${item.title} (S/ ${item.price.toFixed(2)})${item.note ? ` - Nota: ${item.note}` : ''}`);
      mensajeField.value = `Hola Tinta, Papel & Co., me gustaría pedir:\n${summaryLines.join('\n')}`;
    }
    closeCart();
    document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' });
  });

  // 6. Menú móvil y ScrollSpy
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const mainNav = document.getElementById('mainNav');
  const navPills = document.querySelectorAll('.nav-pill');

  if (hamburgerBtn && mainNav) {
    const toggleMenu = () => {
      const isOpen = mainNav.classList.toggle('is-open');
      hamburgerBtn.classList.toggle('is-active', isOpen);
      hamburgerBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    };

    hamburgerBtn.addEventListener('click', toggleMenu);
    navPills.forEach(pill => {
      pill.addEventListener('click', () => {
        if (mainNav.classList.contains('is-open')) toggleMenu();
      });
    });
  }

  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY + 140;
    sections.forEach(sec => {
      if (scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight) {
        const id = sec.getAttribute('id');
        navPills.forEach(p => p.classList.toggle('active', p.getAttribute('href') === `#${id}`));
      }
    });
  }, { passive: true });

  // 7. Animaciones de entrada
  const animatedCards = document.querySelectorAll('.animate-card');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -40px 0px', threshold: 0.1 });

    animatedCards.forEach(card => observer.observe(card));
  } else {
    animatedCards.forEach(card => card.classList.add('is-visible'));
  }

  // 8. Formulario de contacto postal
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');

  if (contactForm && formFeedback) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nombre = document.getElementById('nombre').value.trim();
      const correo = document.getElementById('correo').value.trim();
      const instagramUser = document.getElementById('instagramUser')?.value.trim() || '';
      const mensaje = document.getElementById('mensaje').value.trim();

      if (!nombre || !correo || !mensaje) {
        formFeedback.className = 'form-feedback error';
        formFeedback.textContent = 'Por favor, completa todos los campos obligatorios (*).';
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
        formFeedback.className = 'form-feedback error';
        formFeedback.textContent = 'Ingresa un correo electrónico válido.';
        return;
      }

      const contactoDestino = instagramUser ? `${correo} o por Instagram (${instagramUser})` : correo;
      formFeedback.className = 'form-feedback success';
      formFeedback.textContent = `¡Gracias, ${nombre}! Recibimos tu solicitud de papelería personalizada. Te responderemos a ${contactoDestino} muy pronto.`;
      contactForm.reset();
    });
  }
});
