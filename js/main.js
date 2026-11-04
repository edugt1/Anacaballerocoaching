/* ============================================
   ANA CABALLERO COACH — JavaScript principal
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* ------------------------------------------
     NAV — scroll + mobile toggle
  ------------------------------------------ */
  const nav = document.getElementById('nav');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  // Scroll shadow
  window.addEventListener('scroll', function () {
    nav.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });

  // Mobile toggle
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.classList.toggle('open', isOpen);
      navToggle.setAttribute('aria-expanded', isOpen);
    });

    // Close nav on link click (mobile)
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('open');
        navToggle.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });

    // Close on outside click
    document.addEventListener('click', function (e) {
      if (!nav.contains(e.target)) {
        navLinks.classList.remove('open');
        navToggle.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ------------------------------------------
     TABS — ¿Te reconoces?
  ------------------------------------------ */
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  tabBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const target = btn.getAttribute('aria-controls');

      tabBtns.forEach(function (b) {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      tabPanels.forEach(function (p) {
        p.classList.remove('active');
      });

      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const panel = document.getElementById(target);
      if (panel) panel.classList.add('active');
    });
  });

  /* ------------------------------------------
     TIMELINE — Cómo trabajo (Fases)
     Ordenador: pestañas accesibles (flechas, Inicio/Fin).
     Móvil (hasta 768 px): las tres fases apiladas, sin pestañas.
  ------------------------------------------ */
  const fases = Array.prototype.slice.call(document.querySelectorAll('.fase'));
  const faseContents = Array.prototype.slice.call(document.querySelectorAll('.como__active-content'));
  const faseList = document.querySelector('.como__timeline');
  const mobileFases = window.matchMedia('(max-width: 768px)');

  function selectFase(fase, focus) {
    fases.forEach(function (f) {
      const on = f === fase;
      f.classList.toggle('active', on);
      f.setAttribute('aria-selected', on ? 'true' : 'false');
      f.setAttribute('tabindex', on ? '0' : '-1');
      const panel = document.getElementById(f.getAttribute('aria-controls'));
      if (panel) panel.classList.toggle('is-active', on);
    });
    if (focus) fase.focus();
  }

  function applyFaseMode() {
    const stacked = mobileFases.matches;
    if (faseList) {
      if (stacked) faseList.removeAttribute('role'); else faseList.setAttribute('role', 'tablist');
    }
    faseContents.forEach(function (c) {
      if (stacked) {
        c.removeAttribute('role');
        c.removeAttribute('aria-labelledby');
        c.removeAttribute('tabindex');
      } else {
        c.setAttribute('role', 'tabpanel');
        c.setAttribute('aria-labelledby', c.id.replace('fase-content', 'fase-tab'));
        c.setAttribute('tabindex', '0');
      }
    });
  }

  if (fases.length) {
    fases.forEach(function (fase, index) {
      fase.addEventListener('click', function () { selectFase(fase, false); });
      fase.addEventListener('keydown', function (e) {
        let next = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = fases[(index + 1) % fases.length];
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = fases[(index - 1 + fases.length) % fases.length];
        else if (e.key === 'Home') next = fases[0];
        else if (e.key === 'End') next = fases[fases.length - 1];
        else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectFase(fase, false); return; }
        if (next) { e.preventDefault(); selectFase(next, true); }
      });
    });
    applyFaseMode();
    if (mobileFases.addEventListener) mobileFases.addEventListener('change', applyFaseMode);
    else if (mobileFases.addListener) mobileFases.addListener(applyFaseMode);
  }

  /* ------------------------------------------
     FAQ — Accordion
  ------------------------------------------ */
  const faqQuestions = document.querySelectorAll('.faq-question');

  faqQuestions.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const answer = document.getElementById(btn.getAttribute('aria-controls'));
      const isExpanded = btn.getAttribute('aria-expanded') === 'true';
      const icon = btn.querySelector('.faq-icon');

      // Close all others
      faqQuestions.forEach(function (other) {
        if (other !== btn) {
          other.setAttribute('aria-expanded', 'false');
          const otherAnswer = document.getElementById(other.getAttribute('aria-controls'));
          if (otherAnswer) otherAnswer.classList.remove('open');
          const otherIcon = other.querySelector('.faq-icon');
          if (otherIcon) otherIcon.textContent = '+';
        }
      });

      // Toggle current
      btn.setAttribute('aria-expanded', !isExpanded);
      answer.classList.toggle('open', !isExpanded);
      if (icon) icon.textContent = isExpanded ? '+' : '×';
    });
  });

  /* ------------------------------------------
     COOKIE BANNER
  ------------------------------------------ */
  const cookieBanner = document.getElementById('cookieBanner');
  const cookieAccept = document.getElementById('cookieAccept');
  const cookieEssential = document.getElementById('cookieEssential');

  function getCookie(name) {
    const value = '; ' + document.cookie;
    const parts = value.split('; ' + name + '=');
    if (parts.length === 2) return parts.pop().split(';').shift();
    return null;
  }

  function setCookie(name, value, days) {
    const expires = new Date(Date.now() + days * 864e5).toUTCString();
    document.cookie = name + '=' + value + '; expires=' + expires + '; path=/; SameSite=Lax';
  }

  // Show banner if no consent stored
  if (cookieBanner && !getCookie('cookie_consent')) {
    setTimeout(function () {
      cookieBanner.classList.add('visible');
    }, 1200);
  }

  function hideBanner() {
    if (cookieBanner) {
      cookieBanner.classList.remove('visible');
      setTimeout(function () { cookieBanner.classList.add('hidden'); }, 400);
    }
  }

  if (cookieAccept) {
    cookieAccept.addEventListener('click', function () {
      setCookie('cookie_consent', 'all', 365);
      if (typeof window.loadGA === 'function') window.loadGA();
      hideBanner();
    });
  }

  if (cookieEssential) {
    cookieEssential.addEventListener('click', function () {
      setCookie('cookie_consent', 'essential', 365);
      // Si antes se habían aceptado, borra las cookies de Google Analytics
      document.cookie.split(';').forEach(function (c) {
        var name = c.split('=')[0].trim();
        if (name === '_ga' || name.indexOf('_ga_') === 0 || name === '_gid') {
          var host = location.hostname.replace(/^www\./, '');
          ['', '; domain=' + host, '; domain=.' + host].forEach(function (d) {
            document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + d;
          });
        }
      });
      hideBanner();
    });
  }

  // «Configurar cookies» en el pie: vuelve a mostrar el aviso
  document.querySelectorAll('[data-cookie-settings]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      if (!cookieBanner) return;
      cookieBanner.classList.remove('hidden');
      void cookieBanner.offsetWidth;
      cookieBanner.classList.add('visible');
    });
  });

  /* ------------------------------------------
     LAZY LOADING (fallback for older browsers)
  ------------------------------------------ */
  if ('IntersectionObserver' in window) {
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('loaded');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '200px' });

    lazyImages.forEach(function (img) {
      observer.observe(img);
    });
  }

  /* ------------------------------------------
     SMOOTH SCROLL for anchor links
  ------------------------------------------ */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });

  /* ------------------------------------------
     SERVICIOS — paneles expandibles
  ------------------------------------------ */
  document.querySelectorAll('.servicio-toggle').forEach(function(btn) {
    btn.dataset.originalText = btn.textContent.trim();
    btn.addEventListener('click', function(e) {
      var targetId = btn.getAttribute('data-target');
      if (!targetId) return;
      e.preventDefault();
      var panel = document.getElementById(targetId);
      if (panel) {
        var isHidden = panel.hidden;
        panel.hidden = !isHidden;
        btn.setAttribute('aria-expanded', isHidden);
        btn.textContent = isHidden ? 'Ocultar detalle' : btn.dataset.originalText;
      }
    });
  });

  /* ------------------------------------------
     MEDICIÓN (Google Analytics 4)
     Solo se envía si la persona aceptó las cookies y GA está cargado
     (window.__gaLoaded lo marca loadGA). Si no, no hace nada.
  ------------------------------------------ */
  function gaEvento(nombre, params) {
    try {
      if (window.__gaLoaded && typeof window.gtag === 'function') {
        window.gtag('event', nombre, params);
      }
    } catch (err) { /* la medición nunca debe romper la web */ }
  }

  function ubicacionDelEnlace(el) {
    if (el.closest('nav')) return 'menú';
    if (el.closest('footer')) return 'pie';
    if (el.closest('.cta-final')) return 'cierre';
    if (el.closest('.sv-card')) return 'tarjeta';
    if (el.closest('.hero, .servicios-page__hero')) return 'hero';
    if (el.closest('.servicios__cta-comun')) return 'servicios';
    if (el.closest('.contact-aside, .contact-aside__box')) return 'contacto';
    if (el.closest('.sm-inline-cta')) return 'texto';
    return 'otro';
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '';
    var pagina = location.pathname;
    if (href.indexOf('calendly.com') !== -1) {
      gaEvento('reservar_valoracion', { pagina: pagina, ubicacion: ubicacionDelEnlace(a) });
    } else if (href.indexOf('wa.me') !== -1 || href.indexOf('whatsapp.com') !== -1) {
      gaEvento('contacto_whatsapp', { pagina: pagina });
    } else if (href.indexOf('mailto:') === 0) {
      gaEvento('contacto_email', { pagina: pagina });
    }
  });

  // /contacto lanza este evento cuando Formspree responde OK
  document.addEventListener('formulario:enviado', function () {
    gaEvento('formulario_enviado', { pagina: location.pathname });
  });

});
