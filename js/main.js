/**
 * M&R TALLER — main.js
 * Lógica dinámica: navegación, animaciones, modal acceso, validaciones
 */

document.addEventListener('DOMContentLoaded', () => {

  // ============================================================
  // 1. NAVEGACIÓN — Scroll & toggle móvil
  // ============================================================
  const nav = document.querySelector('.nav');
  const navToggle = document.querySelector('.nav__toggle');
  const navMenu = document.querySelector('.nav__menu');

  if (nav) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 60) {
        nav.classList.add('nav--scrolled');
      } else {
        nav.classList.remove('nav--scrolled');
      }
    }, { passive: true });
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('nav__menu--open');
      navToggle.setAttribute('aria-expanded', isOpen);
    });

    // Cerrar al hacer click en enlace
    navMenu.querySelectorAll('.nav__link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('nav__menu--open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ============================================================
  // 2. ANIMACIONES SCROLL — Intersection Observer
  // ============================================================
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal--visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealEls.forEach(el => observer.observe(el));
  }

  // ============================================================
  // 3. MODAL ACCESO EMPLEADO
  // ============================================================
  const accesoBtn = document.querySelector('#btn-acceso');
  const modalOverlay = document.querySelector('#modal-acceso');
  const modalClose = document.querySelector('#modal-close');

  if (accesoBtn && modalOverlay) {
    accesoBtn.addEventListener('click', () => {
      modalOverlay.classList.add('modal-overlay--open');
      document.body.style.overflow = 'hidden';
    });

    const closeModal = () => {
      modalOverlay.classList.remove('modal-overlay--open');
      document.body.style.overflow = '';
    };

    modalClose?.addEventListener('click', closeModal);

    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeModal();
    });
  }

  // ============================================================
  // 4. TABS (Concesionario)
  // ============================================================
  document.querySelectorAll('.tabs').forEach(tabsEl => {
    const tabs = tabsEl.querySelectorAll('.tab');
    const panels = document.querySelectorAll('.tab-panel');

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const target = tab.dataset.tab;

        tabs.forEach(t => t.classList.remove('tab--active'));
        panels.forEach(p => p.classList.remove('tab-panel--active'));

        tab.classList.add('tab--active');
        const targetPanel = document.querySelector(`#${target}`);
        if (targetPanel) targetPanel.classList.add('tab-panel--active');
      });
    });
  });

  // ============================================================
  // 5. VALIDACIÓN FORMULARIO RESERVA (taller.html)
  // ============================================================
  const formReserva = document.querySelector('#form-reserva');
  if (formReserva) {
    initFormValidation(formReserva);
  }

  // ============================================================
  // 6. CONTADOR ANIMADO (estadísticas)
  // ============================================================
  const stats = document.querySelectorAll('.stat__number[data-target]');
  if (stats.length) {
    const statObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          statObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    stats.forEach(stat => statObserver.observe(stat));
  }
});

// ============================================================
// FUNCIÓN: Validación de formulario con Regex
// ============================================================
function initFormValidation(form) {
  const REGEX = {
    nombre:    /^[A-Za-zÀ-ÿ\s]{2,60}$/,
    email:     /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
    telefono:  /^(\+34|0034)?[\s\-]?[6789]\d{8}$/,
    matricula: /^[0-9]{4}[A-Z]{3}$|^[A-Z]{1,2}[0-9]{4}[A-Z]{2}$/i,
  };

  const MESSAGES = {
    nombre:    'Introduce un nombre válido (mínimo 2 letras).',
    email:     'Introduce un correo electrónico válido (ejemplo@dominio.com).',
    telefono:  'Introduce un teléfono español válido (9 dígitos, empieza por 6, 7, 8 o 9).',
    matricula: 'Introduce una matrícula válida (ej: 1234ABC o AB1234CD).',
    required:  'Este campo es obligatorio.',
    select:    'Por favor, selecciona una opción.',
  };

  // Validar campo individual
  function validateField(field) {
    const group = field.closest('.form__group');
    const errorEl = group?.querySelector('.form__error');
    const name = field.dataset.validate;
    let value = field.value.trim();
    let errorMsg = '';

    if (!value && field.required) {
      errorMsg = field.tagName === 'SELECT' ? MESSAGES.select : MESSAGES.required;
    } else if (value && name && REGEX[name]) {
      if (!REGEX[name].test(value)) {
        errorMsg = MESSAGES[name];
      }
    }

    if (errorEl) errorEl.textContent = errorMsg;
    field.classList.toggle('form__input--error', !!errorMsg);
    field.classList.toggle('form__input--valid', !errorMsg && !!value);

    return !errorMsg;
  }

  // Validar en tiempo real al salir del campo
  form.querySelectorAll('.form__input, .form__select, .form__textarea').forEach(field => {
    field.addEventListener('blur', () => validateField(field));
    field.addEventListener('input', () => {
      if (field.classList.contains('form__input--error')) {
        validateField(field);
      }
    });
  });

  // Validar al enviar
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const fields = form.querySelectorAll('.form__input[required], .form__select[required], .form__textarea[required], [data-validate]');
    let allValid = true;

    fields.forEach(field => {
      if (!validateField(field)) allValid = false;
    });

    const successMsg = form.querySelector('.form__success-msg');

    if (allValid) {
      if (successMsg) {
        successMsg.classList.add('form__success-msg--visible');
        form.reset();
        form.querySelectorAll('.form__input, .form__select, .form__textarea').forEach(f => {
          f.classList.remove('form__input--valid', 'form__input--error');
        });
        setTimeout(() => {
          successMsg.classList.remove('form__success-msg--visible');
        }, 6000);
      }
    } else {
      const firstError = form.querySelector('.form__input--error, .form__select--error');
      firstError?.focus();
      firstError?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });
}

// ============================================================
// FUNCIÓN: Contador animado
// ============================================================
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const suffix = el.dataset.suffix || '';
  const duration = 1500;
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(eased * target);
    el.textContent = current + suffix;
    if (progress < 1) requestAnimationFrame(update);
  }

  requestAnimationFrame(update);
}
