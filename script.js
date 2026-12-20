/* =========================================================
   LITORAL MATERIAIS PARA CONSTRUÇÃO LTDA
   script.js - Interações e comportamentos do site
   ========================================================= */

document.addEventListener('DOMContentLoaded', function () {
  'use strict';

  /* =========================================================
     1. MENU MOBILE (TOGGLE)
     ========================================================= */
  const menuToggle = document.getElementById('menuToggle');
  const nav = document.getElementById('nav');

  if (menuToggle && nav) {
    const icon = menuToggle.querySelector('i');

    menuToggle.addEventListener('click', function (e) {
      e.stopPropagation();
      nav.classList.toggle('active');
      menuToggle.setAttribute(
        'aria-expanded',
        nav.classList.contains('active') ? 'true' : 'false'
      );

      // Troca o ícone entre barras e X
      if (icon) {
        if (nav.classList.contains('active')) {
          icon.classList.remove('fa-bars');
          icon.classList.add('fa-xmark');
        } else {
          icon.classList.remove('fa-xmark');
          icon.classList.add('fa-bars');
        }
      }
    });

    // Fecha o menu ao clicar em qualquer link interno
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
        if (icon) {
          icon.classList.remove('fa-xmark');
          icon.classList.add('fa-bars');
        }
      });
    });

    // Fecha o menu ao clicar fora dele
    document.addEventListener('click', function (e) {
      if (
        nav.classList.contains('active') &&
        !nav.contains(e.target) &&
        !menuToggle.contains(e.target)
      ) {
        nav.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
        if (icon) {
          icon.classList.remove('fa-xmark');
          icon.classList.add('fa-bars');
        }
      }
    });

    // Fecha o menu com a tecla ESC
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('active')) {
        nav.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
        if (icon) {
          icon.classList.remove('fa-xmark');
          icon.classList.add('fa-bars');
        }
      }
    });
  }

  /* =========================================================
     2. ANO AUTOMÁTICO NO RODAPÉ
     ========================================================= */
  const anoAtual = document.getElementById('anoAtual');
  if (anoAtual) {
    anoAtual.textContent = new Date().getFullYear();
  }

  /* =========================================================
     3. SCROLL SUAVE COM COMPENSAÇÃO DO HEADER FIXO
     ========================================================= */
  const header = document.querySelector('.header');
  const headerOffset = header ? header.offsetHeight + 10 : 80;

  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');

      if (targetId === '#' || targetId.length < 2) return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();

      const targetPosition =
        target.getBoundingClientRect().top + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    });
  });

  /* =========================================================
     4. DESTAQUE DO LINK ATIVO NA NAVEGAÇÃO
     ========================================================= */
  const navLinks = document.querySelectorAll('.nav a[href^="#"]');
  const sections = [];

  navLinks.forEach(function (link) {
    const id = link.getAttribute('href');
    if (id.length > 1) {
      const section = document.querySelector(id);
      if (section) {
        sections.push({ id: id, section: section, link: link });
      }
    }
  });

  function updateActiveLink() {
    const scrollPos = window.pageYOffset + headerOffset + 40;

    let current = null;

    sections.forEach(function (item) {
      if (item.section.offsetTop <= scrollPos) {
        current = item;
      }
    });

    navLinks.forEach(function (link) {
      link.classList.remove('active');
    });

    if (current) {
      current.link.classList.add('active');
    }
  }

  /* =========================================================
     5. ANIMAÇÃO DE REVELAÇÃO AO ROLAR
     ========================================================= */
  const revealElements = document.querySelectorAll(
    '.produto-card, .servico-card, .diferencial-card, .sobre-card, .contato-card, .privacidade-bloco, .info-item, .stat'
  );

  revealElements.forEach(function (el) {
    el.classList.add('reveal');
  });

  let revealObserver = null;

  if ('IntersectionObserver' in window) {
    revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    revealElements.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    // Fallback para navegadores antigos
    revealElements.forEach(function (el) {
      el.classList.add('visible');
    });
  }

  /* =========================================================
     6. HEADER COM SOMBRA AO ROLAR
     ========================================================= */
  if (header) {
    window.addEventListener('scroll', function () {
      if (window.pageYOffset > 10) {
        header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
      } else {
        header.style.boxShadow = '0 2px 12px rgba(0, 0, 0, 0.08)';
      }
    });
  }

  /* =========================================================
     7. ATUALIZAÇÃO DO LINK ATIVO NO SCROLL (com throttle)
     ========================================================= */
  let ticking = false;

  window.addEventListener('scroll', function () {
    if (!ticking) {
      window.requestAnimationFrame(function () {
        updateActiveLink();
        ticking = false;
      });
      ticking = true;
    }
  });

  updateActiveLink();

  /* =========================================================
     8. EFEITO DE CONTAGEM NOS NÚMEROS DO HERO
     ========================================================= */
  const stats = document.querySelectorAll('.stat strong');

  function animateCounter(el) {
    const text = el.textContent.trim();
    const match = text.match(/([+]?)(\d+)(.*)/);

    if (!match) return;

    const prefix = match[1] || '';
    const target = parseInt(match[2], 10);
    const suffix = match[3] || '';

    if (isNaN(target)) return;

    const duration = 1200;
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Easing suave
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);

      el.textContent = prefix + current + suffix;

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = prefix + target + suffix;
      }
    }

    requestAnimationFrame(update);
  }

  if ('IntersectionObserver' in window && stats.length > 0) {
    const statsObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    stats.forEach(function (stat) {
      statsObserver.observe(stat);
    });
  }

  /* =========================================================
     9. BOTÃO WHATSAPP FLUTUANTE - APARECE COM DELAY
     ========================================================= */
  const whatsappFloat = document.querySelector('.whatsapp-float');

  if (whatsappFloat) {
    whatsappFloat.style.opacity = '0';
    whatsappFloat.style.transform = 'scale(0.5)';
    whatsappFloat.style.transition = 'opacity 0.4s ease, transform 0.4s ease';

    setTimeout(function () {
      whatsappFloat.style.opacity = '1';
      whatsappFloat.style.transform = 'scale(1)';
    }, 800);
  }

  /* =========================================================
     10. LOG DE INICIALIZAÇÃO (opcional, útil para debug)
     ========================================================= */
  console.log(
    '%cLitoral Materiais Para Construção LTDA',
    'color: #ff6b1a; font-weight: bold; font-size: 14px;'
  );
  console.log(
    '%cSite carregado com sucesso ✔',
    'color: #25d366; font-weight: bold;'
  );
});
