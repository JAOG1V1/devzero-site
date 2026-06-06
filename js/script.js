/* ============================================================
   DEVZERO — JAVASCRIPT PRINCIPAL
   Funcionalidades:
     1. Configuração (WhatsApp / contatos)
     2. Links de WhatsApp dinâmicos
     3. Menu mobile
     4. Cabeçalho que muda ao rolar
     5. Reveal on scroll (animações de entrada)
     6. Fundo animado de partículas (canvas)
   ============================================================ */

(function () {
  "use strict";

  /* ============================================================
     1. CONFIGURAÇÃO
     Contatos oficiais da DevZero. Para alterar o WhatsApp, use o
     formato internacional só com dígitos: 55 (Brasil) + DDD + número.
     ============================================================ */
  const CONFIG = {
    whatsappNumber: "5544997652368", // WhatsApp oficial DevZero: +55 44 99765-2368
    whatsappMessage: "Olá! Vim pelo site da DevZero e gostaria de solicitar um orçamento.",
    instagram: "https://instagram.com/devzero.oficial",
    github: "https://github.com/JAOG1V1"
  };

  /* ============================================================
     2. LINKS DE WHATSAPP DINÂMICOS
     Todo elemento com [data-whatsapp] recebe o link correto.
     ============================================================ */
  function setupWhatsApp() {
    const url =
      "https://wa.me/" +
      CONFIG.whatsappNumber +
      "?text=" +
      encodeURIComponent(CONFIG.whatsappMessage);

    document.querySelectorAll("[data-whatsapp]").forEach(function (el) {
      el.setAttribute("href", url);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener");
    });
  }

  /* ============================================================
     3. MENU MOBILE
     ============================================================ */
  function setupMobileMenu() {
    const toggle = document.getElementById("nav-toggle");
    const nav = document.getElementById("nav");
    if (!toggle || !nav) return;

    function closeMenu() {
      nav.classList.remove("open");
      toggle.classList.remove("active");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Abrir menu");
    }

    toggle.addEventListener("click", function () {
      const isOpen = nav.classList.toggle("open");
      toggle.classList.toggle("active", isOpen);
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
    });

    // Fecha ao clicar em um link
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    // Fecha ao apertar ESC
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMenu();
    });
  }

  /* ============================================================
     4. CABEÇALHO AO ROLAR
     ============================================================ */
  function setupHeaderScroll() {
    const header = document.getElementById("header");
    if (!header) return;

    function onScroll() {
      header.classList.toggle("scrolled", window.scrollY > 30);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ============================================================
     5. REVEAL ON SCROLL
     Anima elementos .reveal quando entram na viewport.
     Usa IntersectionObserver (performático).
     ============================================================ */
  function setupReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!items.length) return;

    // Fallback: sem suporte, mostra tudo
    if (!("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry, i) {
          if (entry.isIntersecting) {
            // Pequeno atraso escalonado para efeito cascata
            setTimeout(function () {
              entry.target.classList.add("is-visible");
            }, (i % 6) * 70);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    items.forEach(function (el) { observer.observe(el); });
  }

  /* ============================================================
     6. FUNDO ANIMADO DE PARTÍCULAS (CANVAS)
     Rede de pontos conectados — visual "tech/IA".
     Desligado para quem prefere menos movimento ou telas pequenas.
     ============================================================ */
  function setupParticles() {
    const canvas = document.getElementById("bg-canvas");
    if (!canvas) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const ctx = canvas.getContext("2d");
    let width, height, particles, animationId;
    const mouse = { x: null, y: null };

    // Quantidade adaptativa de partículas (mais leve no mobile)
    function particleCount() {
      const area = window.innerWidth * window.innerHeight;
      const base = Math.floor(area / 16000);
      return Math.max(30, Math.min(110, base));
    }

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }

    function createParticles() {
      const count = particleCount();
      particles = [];
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4,
          r: Math.random() * 1.6 + 0.6
        });
      }
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Movimento
        p.x += p.vx;
        p.y += p.vy;

        // Rebote nas bordas
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        // Ponto
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(56, 189, 248, 0.7)";
        ctx.fill();

        // Conexões com vizinhos próximos
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = "rgba(56, 189, 248, " + (0.12 * (1 - dist / 130)) + ")";
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        // Conexão com o cursor (interatividade)
        if (mouse.x !== null) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 160) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = "rgba(34, 211, 238, " + (0.2 * (1 - dist / 160)) + ")";
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      animationId = requestAnimationFrame(draw);
    }

    // Eventos
    window.addEventListener("resize", function () {
      cancelAnimationFrame(animationId);
      resize();
      createParticles();
      draw();
    });
    window.addEventListener("mousemove", function (e) {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });
    window.addEventListener("mouseout", function () {
      mouse.x = null;
      mouse.y = null;
    });

    // Pausa quando a aba não está visível (economia de bateria)
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        cancelAnimationFrame(animationId);
      } else {
        draw();
      }
    });

    resize();
    createParticles();
    draw();
  }

  /* ============================================================
     INICIALIZAÇÃO
     ============================================================ */
  function init() {
    setupWhatsApp();
    setupMobileMenu();
    setupHeaderScroll();
    setupReveal();
    setupParticles();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
