/* ============================================================================
   egfconnect · LÓGICA DEL SITIO
   JS plano, sin módulos, patrón IIFE. Lee el contenido de window.__EGFCONNECT__
   ========================================================================== */
(function () {
  "use strict";

  var DATA = window.__EGFCONNECT__ || {};
  var hasGSAP = typeof window.gsap !== "undefined";
  var hasST = hasGSAP && typeof window.ScrollTrigger !== "undefined";
  var reduceMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var isTouch = window.matchMedia &&
    window.matchMedia("(hover: none), (pointer: coarse)").matches;

  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $all(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function esc(s) { return String(s == null ? "" : s); }

  /* ======================================================== SVG line-art */
  var SERVICE_SVG = {
    web:
      '<svg class="service-card__svg" viewBox="0 0 220 180" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<path class="draw" stroke="var(--card-acc)" d="M28 22 H164 a8 8 0 0 1 8 8 V110 a8 8 0 0 1 -8 8 H28 a8 8 0 0 1 -8 -8 V30 a8 8 0 0 1 8 -8 Z"/>' +
        '<path class="draw" stroke="var(--card-acc)" d="M70 134 H122 M96 118 V134 M58 146 H134"/>' +
        '<path class="draw" stroke="var(--card-acc)" d="M178 96 H210 a6 6 0 0 1 6 6 V156 a6 6 0 0 1 -6 6 H178 a6 6 0 0 1 -6 -6 V102 a6 6 0 0 1 6 -6 Z"/>' +
        '<path class="draw" stroke="var(--card-acc)" d="M34 40 H120 M34 54 H92 M34 68 H104"/>' +
        '<path class="draw" stroke="var(--card-acc)" d="M180 110 H208 M180 122 H200"/>' +
        '<circle class="dot" cx="194" cy="150" r="3.4" fill="var(--card-acc)"/>' +
      '</svg>',
    branding:
      '<svg class="service-card__svg" viewBox="0 0 220 180" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<circle class="draw" stroke="var(--card-acc)" cx="64" cy="62" r="34"/>' +
        '<path class="draw" stroke="var(--card-acc)" d="M64 40 a22 22 0 0 1 0 44"/>' +
        '<path class="draw" stroke="var(--card-acc)" d="M120 40 H198 M120 58 H180 M120 76 H192"/>' +
        '<path class="draw" stroke="var(--card-acc)" d="M30 118 H190 a6 6 0 0 1 6 6 V150 a6 6 0 0 1 -6 6 H30 a6 6 0 0 1 -6 -6 V124 a6 6 0 0 1 6 -6 Z"/>' +
        '<path class="draw" stroke="var(--card-acc)" d="M48 137 h0 M84 137 h0 M120 137 h0 M156 137 h0"/>' +
        '<circle class="dot" cx="48" cy="137" r="6" fill="var(--card-acc)"/>' +
        '<circle class="dot" cx="84" cy="137" r="6" fill="#00A8E8"/>' +
        '<circle class="dot" cx="120" cy="137" r="6" fill="#0E2F56"/>' +
        '<circle class="dot" cx="156" cy="137" r="6" fill="#10B981"/>' +
      '</svg>',
    maps:
      '<svg class="service-card__svg" viewBox="0 0 220 180" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<path class="draw" stroke="var(--card-acc)" d="M20 44 L74 26 L146 46 L200 28 V134 L146 152 L74 132 L20 150 Z"/>' +
        '<path class="draw" stroke="var(--card-acc)" d="M74 26 V132 M146 46 V152"/>' +
        '<path class="draw" stroke="var(--card-acc)" d="M40 70 q30 18 60 4 t60 -2" stroke-dasharray="6 7"/>' +
        '<path class="draw" stroke="var(--card-acc)" d="M120 64 a22 22 0 0 1 44 0 c0 18 -22 40 -22 40 s-22 -22 -22 -40 Z"/>' +
        '<circle class="dot" cx="142" cy="64" r="7" fill="var(--card-acc)"/>' +
      '</svg>',
    soporte:
      '<svg class="service-card__svg" viewBox="0 0 220 180" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        // Engranaje (mantenimiento)
        '<circle class="draw" stroke="var(--card-acc)" cx="78" cy="90" r="34"/>' +
        '<circle class="draw" stroke="var(--card-acc)" cx="78" cy="90" r="13"/>' +
        '<path class="draw" stroke="var(--card-acc)" d="M112 90 H122 M102 114 L109 121 M78 124 V134 M54 114 L47 121 M44 90 H34 M54 66 L47 59 M78 56 V46 M102 66 L109 59"/>' +
        // Escudo con check (soporte / seguridad)
        '<path class="draw" stroke="var(--card-acc)" d="M165 46 l26 10 v22 c0 20 -15 31 -26 36 c-11 -5 -26 -16 -26 -36 v-22 Z"/>' +
        '<path class="draw" stroke="var(--card-acc)" d="M152 86 l9 9 18 -20"/>' +
        '<circle class="dot" cx="78" cy="90" r="4" fill="var(--card-acc)"/>' +
      '</svg>',
    citas:
      '<svg class="service-card__svg" viewBox="0 0 220 180" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        // Calendario
        '<path class="draw" stroke="var(--card-acc)" d="M40 44 H180 a8 8 0 0 1 8 8 V150 a8 8 0 0 1 -8 8 H40 a8 8 0 0 1 -8 -8 V52 a8 8 0 0 1 8 -8 Z"/>' +
        '<path class="draw" stroke="var(--card-acc)" d="M32 74 H188"/>' +
        '<path class="draw" stroke="var(--card-acc)" d="M64 34 V52 M156 34 V52"/>' +
        // Marcas de los días
        '<path class="draw" stroke="var(--card-acc)" d="M58 96 h0 M90 96 h0 M122 96 h0 M154 96 h0 M58 124 h0 M90 124 h0 M154 124 h0"/>' +
        // Día reservado (check)
        '<path class="draw" stroke="var(--card-acc)" d="M114 124 l6 6 12 -14"/>' +
        '<circle class="dot" cx="122" cy="124" r="12" fill="none" stroke="var(--card-acc)" stroke-width="2.4"/>' +
      '</svg>'
  };

  var PROCESS_ICONS = {
    0: '<svg viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    1: '<svg viewBox="0 0 24 24"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.586 7.586"/><circle cx="11" cy="11" r="2"/></svg>',
    2: '<svg viewBox="0 0 24 24"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    3: '<svg viewBox="0 0 24 24"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></svg>'
  };

  /* ====================================================== 1) SPLASH hide */
  function hideSplash() {
    var splash = $("#splash");
    if (splash) splash.classList.add("is-hidden");
    document.body.style.overflow = "";
  }
  // Red de seguridad nº2: ocultar por JS pase lo que pase.
  window.addEventListener("load", function () { setTimeout(hideSplash, 1400); });
  // Salvavidas extra por si "load" nunca llega.
  setTimeout(hideSplash, 4500);

  /* ====================================================== 2) HIDRATACIÓN */
  function hydrate() {
    // --- Hero
    if (DATA.hero) {
      setText("#heroKicker", DATA.hero.kicker);
      setText("#heroSubtitle", DATA.hero.subtitulo);
      setText("#heroCtaPrimary", DATA.hero.ctaPrincipal);
      setText("#heroCtaSecondary", DATA.hero.ctaSecundario);
      var t = $("#heroTitle");
      if (t && DATA.hero.tituloLinea1) {
        t.innerHTML =
          '<span class="hero__line">' + esc(DATA.hero.tituloLinea1) + '</span>' +
          '<span class="hero__line hero__line--offset">' + esc(DATA.hero.tituloLinea2) + '</span>';
      }
    }

    // --- Marquee (duplicado x2 para bucle continuo)
    var mt = $("#marqueeTrack");
    if (mt && DATA.marquee && DATA.marquee.length) {
      var items = DATA.marquee.map(function (x) {
        return '<span class="marquee__item">' + esc(x) + "</span>";
      }).join("");
      mt.innerHTML = items + items;
    }

    // --- Valor
    if (DATA.valor) {
      setText("#valorTitle", DATA.valor.titulo);
      var copy = $("#valorCopy");
      if (copy && DATA.valor.parrafos) {
        copy.innerHTML = DATA.valor.parrafos.map(function (p) {
          return "<p>" + esc(p) + "</p>";
        }).join("");
      }
      var bl = $("#valorBullets");
      if (bl && DATA.valor.bullets) {
        bl.innerHTML = DATA.valor.bullets.map(function (b) {
          return "<li>" + esc(b) + "</li>";
        }).join("");
      }
    }

    // --- Servicios (rejilla de tarjetas + SVG)
    var grid = $("#servicesGrid");
    if (grid && DATA.servicios) {
      grid.innerHTML = DATA.servicios.map(function (s) {
        var art = SERVICE_SVG[s.icono] || "";
        var pts = (s.puntos || []).map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("");
        var precio = s.precio || "Presupuesto a medida";
        var modalidad = s.modalidad || "";
        return '' +
          '<article class="service-card reveal" style="--card-acc:' + esc(s.acento) + '">' +
            '<div class="service-card__top">' +
              '<div class="service-card__art">' + art + '</div>' +
              '<span class="service-card__index">' + esc(s.indice) + '</span>' +
            '</div>' +
            (modalidad ? '<span class="service-card__modality">' + esc(modalidad) + '</span>' : '') +
            '<h3 class="service-card__title">' + esc(s.titulo) + '</h3>' +
            '<p class="service-card__sub">' + esc(s.subtitulo) + '</p>' +
            '<p class="service-card__desc">' + esc(s.descripcion) + '</p>' +
            '<ul class="service-card__points">' + pts + '</ul>' +
            '<div class="service-card__foot">' +
              '<span class="service-card__price">' + esc(precio) + '</span>' +
              '<a class="service-card__cta" href="#contacto" data-cursor="conectar">Pedir presupuesto →</a>' +
            '</div>' +
          '</article>';
      }).join("");
      // Ajustar longitudes reales de los trazos SVG
      $all(".service-card__svg .draw", grid).forEach(function (p) {
        try {
          var len = p.getTotalLength();
          p.style.setProperty("--len", Math.ceil(len + 4));
        } catch (e) { /* fallback al valor CSS por defecto */ }
      });
    }

    // --- Pack Todo en Uno
    var packEl = $("#packBlock");
    if (packEl && DATA.pack) {
      var pk = DATA.pack;
      var incluye = (pk.incluye || []).map(function (i) {
        return '<li>' + esc(i) + '</li>';
      }).join("");
      packEl.innerHTML = '' +
        '<div class="pack__glow" aria-hidden="true"></div>' +
        (pk.badge ? '<span class="pack__badge">' + esc(pk.badge) + '</span>' : '') +
        '<div class="pack__main">' +
          '<p class="pack__label">' + esc(pk.etiqueta) + '</p>' +
          '<h3 class="pack__title">' + esc(pk.titulo) + '</h3>' +
          '<p class="pack__desc">' + esc(pk.descripcion) + '</p>' +
          '<ul class="pack__list">' + incluye + '</ul>' +
        '</div>' +
        '<div class="pack__side">' +
          '<span class="pack__priceLabel">' + esc(pk.modalidad) + '</span>' +
          '<span class="pack__price">' + esc(pk.precio) + '</span>' +
          '<a class="btn btn--primary btn--block" href="#contacto" data-cursor="conectar">' + esc(pk.cta) + '</a>' +
        '</div>';
    }

    // --- Proceso
    var pg = $("#processGrid");
    if (pg && DATA.proceso) {
      pg.innerHTML = DATA.proceso.map(function (f, i) {
        return '' +
          '<div class="process-step reveal">' +
            '<span class="process-step__num">' + (i + 1) + '</span>' +
            '<div class="process-step__icon">' + (PROCESS_ICONS[i] || PROCESS_ICONS[0]) + '</div>' +
            '<div class="process-step__phase">' + esc(f.fase) + '</div>' +
            '<h3 class="process-step__title">' + esc(f.titulo) + '</h3>' +
            '<p class="process-step__desc">' + esc(f.descripcion) + '</p>' +
          '</div>';
      }).join("");
    }

    // --- Portafolio (3 carriles, contenido duplicado para bucle)
    var rails = $("#portfolioRails");
    if (rails && DATA.portafolio) {
      var classes = ["rail--left", "rail--right", "rail--left2"];
      var keys = ["fila1", "fila2", "fila3"];
      rails.innerHTML = keys.map(function (k, idx) {
        var arr = DATA.portafolio[k] || [];
        var cards = arr.map(railCard).join("");
        return '<div class="rail ' + classes[idx] + '">' + cards + cards + "</div>";
      }).join("");
    }

    // --- FAQ (acordeón)
    var faqList = $("#faqList");
    if (faqList && DATA.faq) {
      faqList.innerHTML = DATA.faq.map(function (f, i) {
        return '' +
          '<div class="faq-item reveal">' +
            '<button class="faq-item__q" type="button" aria-expanded="false" data-cursor="ver" id="faqq' + i + '">' +
              '<span>' + esc(f.pregunta) + '</span>' +
              '<span class="faq-item__icon" aria-hidden="true"></span>' +
            '</button>' +
            '<div class="faq-item__a" role="region" aria-labelledby="faqq' + i + '">' +
              '<div class="faq-item__a-inner"><p>' + esc(f.respuesta) + '</p></div>' +
            '</div>' +
          '</div>';
      }).join("");
    }

    // --- Formulario (opciones del desplegable)
    var sel = $("#formServicio");
    if (sel && DATA.formularioServicios) {
      DATA.formularioServicios.forEach(function (opt) {
        var o = document.createElement("option");
        o.value = opt; o.textContent = opt; sel.appendChild(o);
      });
    }

    // --- Contacto (datos)
    buildContactInfo();

    // --- Footer
    if (DATA.marca) setText("#footerSlogan", DATA.marca.eslogan);
    if (DATA.contacto) {
      var fe = $("#footerEmail");
      if (fe) { fe.textContent = DATA.contacto.email; fe.href = "mailto:" + DATA.contacto.email; }
      var fw = $("#footerWhatsapp");
      if (fw) { fw.textContent = "WhatsApp"; fw.href = waLink(); }
    }
    if (DATA.legal) {
      setHref("#legalAviso", DATA.legal.avisoLegal);
      setHref("#legalPrivacidad", DATA.legal.privacidad);
      setHref("#legalCookies", DATA.legal.cookies);
    }
    var y = $("#year"); if (y) y.textContent = new Date().getFullYear();
  }

  function railCard(item) {
    return '' +
      '<figure class="rail__card" data-cursor="ver">' +
        '<img src="' + esc(item.img) + '" alt="' + esc(item.titulo) + '" loading="lazy" ' +
        'onerror="this.style.display=\'none\'">' +
        '<figcaption>' + esc(item.titulo) + '</figcaption>' +
      '</figure>';
  }

  function waLink() {
    if (!DATA.contacto) return "#";
    var msg = encodeURIComponent(DATA.contacto.mensajeWhatsapp || "");
    return "https://wa.me/" + esc(DATA.contacto.telefonoWhatsapp) + "?text=" + msg;
  }

  function buildContactInfo() {
    var el = $("#contactInfo");
    if (!el || !DATA.contacto) return;
    var c = DATA.contacto;
    var mail = '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>';
    var pin = '<svg viewBox="0 0 24 24"><path d="M21 10c0 7-9 12-9 12s-9-5-9-12a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>';
    var wa = '<svg viewBox="0 0 24 24"><path d="M21 11.5a8.38 8.38 0 0 1-8.9 8.4 8.5 8.5 0 0 1-3.9-.9L3 20l1.9-4.1a8.4 8.4 0 1 1 16.1-4.4z"/></svg>';
    el.innerHTML =
      row(mail, "Email", c.email, "mailto:" + c.email) +
      row(pin, "Zona de servicio", c.zonaServicio, null) +
      row(wa, "WhatsApp directo", c.telefonoVisible, waLink());
    function row(ic, k, v, href) {
      var val = href
        ? '<a class="ci-v" href="' + esc(href) + '" data-cursor="conectar">' + esc(v) + "</a>"
        : '<span class="ci-v">' + esc(v) + "</span>";
      return '<li><span class="ci-ic">' + ic + '</span><span><span class="ci-k">' +
        esc(k) + "</span><br>" + val + "</span></li>";
    }
  }

  function setText(sel, val) { var e = $(sel); if (e && val != null) e.textContent = val; }
  function setHref(sel, val) { var e = $(sel); if (e && val) e.href = val; }

  /* ===================================================== 3) HEADER + NAV */
  function initHeader() {
    var header = $("#header");
    var nav = $("#nav");
    var toggle = $("#navToggle");

    function onScroll() {
      if (header) header.classList.toggle("is-scrolled", window.scrollY > 40);
      document.documentElement.style.setProperty("--scrolly", window.scrollY);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (toggle && nav) {
      toggle.addEventListener("click", function () {
        var open = nav.classList.toggle("is-open");
        toggle.classList.toggle("is-open", open);
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
        toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
      });
      $all("a", nav).forEach(function (a) {
        a.addEventListener("click", function () {
          nav.classList.remove("is-open");
          toggle.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
        });
      });
    }

    // Resaltado del enlace activo según la sección visible
    var links = $all(".nav__link");
    var map = {};
    links.forEach(function (l) {
      var id = l.getAttribute("href").replace("#", "");
      var sec = document.getElementById(id);
      if (sec) map[id] = l;
    });
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            links.forEach(function (l) { l.classList.remove("is-active"); });
            var act = map[en.target.id];
            if (act) act.classList.add("is-active");
          }
        });
      }, { rootMargin: "-45% 0px -50% 0px" });
      Object.keys(map).forEach(function (id) {
        io.observe(document.getElementById(id));
      });
    }
  }

  /* ======================================================= 4) CURSOR */
  function initCursor() {
    if (isTouch) return;
    var cursor = $("#cursor");
    var label = $("#cursorLabel");
    if (!cursor) return;
    var x = 0, y = 0, cx = 0, cy = 0;

    document.addEventListener("mousemove", function (e) { x = e.clientX; y = e.clientY; });
    (function loop() {
      cx += (x - cx) * 0.2; cy += (y - cy) * 0.2;
      cursor.style.transform = "translate(" + cx + "px," + cy + "px)";
      requestAnimationFrame(loop);
    })();

    // Delegación: cualquier elemento con [data-cursor] o interactivo activa el anillo
    document.addEventListener("mouseover", function (e) {
      var t = e.target.closest("[data-cursor], a, button, input, select, textarea");
      if (t) {
        cursor.classList.add("is-active");
        if (label) label.textContent = t.getAttribute("data-cursor") || "";
      }
    });
    document.addEventListener("mouseout", function (e) {
      var t = e.target.closest("[data-cursor], a, button, input, select, textarea");
      if (t) { cursor.classList.remove("is-active"); if (label) label.textContent = ""; }
    });
  }

  /* ============================================ 5) REVEALS + SVG (GSAP) */
  function initAnimations() {
    if (!hasGSAP || reduceMotion) {
      // Sin GSAP: aseguramos que todo se ve y dibujamos los SVG directamente.
      $all(".service-card").forEach(function (c) { c.classList.add("is-drawn"); });
      return;
    }

    document.body.classList.add("gsap-ready");
    if (hasST) gsap.registerPlugin(ScrollTrigger);

    // Reveals genéricos
    $all(".reveal").forEach(function (el) {
      gsap.fromTo(el, { opacity: 0, y: 34 }, {
        opacity: 1, y: 0, duration: 0.9, ease: "power3.out",
        scrollTrigger: hasST ? { trigger: el, start: "top 86%" } : undefined
      });
    });

    if (!hasST) {
      $all(".service-card").forEach(function (c) { c.classList.add("is-drawn"); });
      return;
    }

    // Dibujo de los SVG de servicios al entrar en pantalla
    $all(".service-card").forEach(function (card) {
      ScrollTrigger.create({
        trigger: card, start: "top 80%",
        onEnter: function () { card.classList.add("is-drawn"); }
      });
    });

    initProcessReveal();
  }

  function initProcessReveal() {
    var steps = $all(".process-step");
    if (!steps.length) return;
    gsap.fromTo(steps, { opacity: 0, y: 40 }, {
      opacity: 1, y: 0, duration: 0.7, ease: "power3.out", stagger: 0.12,
      scrollTrigger: { trigger: "#processGrid", start: "top 82%" }
    });
  }

  /* ============================================================ FAQ */
  function initFaq() {
    var items = $all(".faq-item");
    if (!items.length) return;
    items.forEach(function (item) {
      var btn = $(".faq-item__q", item);
      var panel = $(".faq-item__a", item);
      if (!btn || !panel) return;
      btn.addEventListener("click", function () {
        var isOpen = item.classList.contains("is-open");
        // Cierra el resto (comportamiento acordeón)
        items.forEach(function (other) {
          if (other !== item) {
            other.classList.remove("is-open");
            var ob = $(".faq-item__q", other), op = $(".faq-item__a", other);
            if (ob) ob.setAttribute("aria-expanded", "false");
            if (op) op.style.maxHeight = null;
          }
        });
        if (isOpen) {
          item.classList.remove("is-open");
          btn.setAttribute("aria-expanded", "false");
          panel.style.maxHeight = null;
        } else {
          item.classList.add("is-open");
          btn.setAttribute("aria-expanded", "true");
          panel.style.maxHeight = panel.scrollHeight + "px";
        }
      });
    });
    // Reajusta la altura abierta al cambiar el tamaño de la ventana
    window.addEventListener("resize", function () {
      var open = $(".faq-item.is-open .faq-item__a");
      if (open) open.style.maxHeight = open.scrollHeight + "px";
    });
  }

  /* ===================================================== SEO (datos Google) */
  function initSEO() {
    var seo = DATA.seo || {};
    var origin = (seo.dominio || "").replace(/\/+$/, "");
    var base = origin ? origin + "/" : "";

    // Sincroniza título, descripción y enlaces con los datos del manifest
    if (seo.metaTitulo) {
      document.title = seo.metaTitulo;
      setAttr('meta[property="og:title"]', "content", seo.metaTitulo);
    }
    if (seo.metaDescripcion) {
      setAttr('meta[name="description"]', "content", seo.metaDescripcion);
      setAttr('meta[property="og:description"]', "content", seo.metaDescripcion);
      setAttr('meta[name="twitter:description"]', "content", seo.metaDescripcion);
    }
    if (origin) {
      setAttr('link[rel="canonical"]', "href", base);
      setAttr('meta[property="og:url"]', "content", base);
    }

    var nombre = (DATA.marca && DATA.marca.nombre) || "egfconnect";
    var logoRel = (DATA.marca && DATA.marca.logoEstandar) || "assets/img/logo-egfconnect.png";
    var logoAbs = base ? base + logoRel : logoRel;
    var tel = seo.telefono || (DATA.contacto && DATA.contacto.telefonoVisible);
    var email = DATA.contacto && DATA.contacto.email;
    var zona = seo.zonaServicio || (DATA.contacto && DATA.contacto.zonaServicio);

    // 1) Ficha de negocio local
    var biz = {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      "name": nombre,
      "description": seo.metaDescripcion || (DATA.hero && DATA.hero.subtitulo),
      "url": base || undefined,
      "image": logoAbs,
      "logo": logoAbs,
      "telephone": tel,
      "email": email,
      "areaServed": zona,
      "priceRange": seo.priceRange || "€€",
      "knowsLanguage": "es"
    };
    if (seo.redes && seo.redes.length) biz.sameAs = seo.redes;
    if (seo.direccion) {
      biz.address = {
        "@type": "PostalAddress",
        "streetAddress": seo.direccion,
        "postalCode": seo.codigoPostal || undefined,
        "addressLocality": seo.localidad || undefined,
        "addressRegion": seo.provincia || undefined,
        "addressCountry": seo.pais || "ES"
      };
    }
    if (DATA.servicios) {
      biz.makesOffer = DATA.servicios.map(function (s) {
        return { "@type": "Offer", "itemOffered": { "@type": "Service", "name": s.titulo, "description": s.descripcion } };
      });
    }
    addJsonLd(biz);

    // 2) Sitio web
    addJsonLd({ "@context": "https://schema.org", "@type": "WebSite", "name": nombre, "url": base || undefined, "inLanguage": "es" });

    // 3) Preguntas frecuentes (rich snippet de FAQ en Google)
    if (DATA.faq && DATA.faq.length) {
      addJsonLd({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": DATA.faq.map(function (f) {
          return { "@type": "Question", "name": f.pregunta,
            "acceptedAnswer": { "@type": "Answer", "text": f.respuesta } };
        })
      });
    }
  }
  function addJsonLd(obj) {
    var s = document.createElement("script");
    s.type = "application/ld+json";
    s.text = JSON.stringify(obj);
    document.head.appendChild(s);
  }
  function setAttr(sel, attr, val) { var e = $(sel); if (e && val) e.setAttribute(attr, val); }

  /* ======================================================= 6) FORMULARIO */
  function initForm() {
    var form = $("#contactForm");
    var note = $("#formNote");
    if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        if (note) { note.textContent = "Revisa los campos: faltan datos por completar."; note.classList.remove("is-ok"); }
        form.reportValidity();
        return;
      }
      var fd = new FormData(form);
      var nombre = fd.get("nombre"), email = fd.get("email"),
          servicio = fd.get("servicio"), mensaje = fd.get("mensaje");
      var to = (DATA.contacto && DATA.contacto.email) || "egf89connect@gmail.com";
      var subject = encodeURIComponent("Solicitud de presupuesto · " + nombre);
      var body = encodeURIComponent(
        "Nombre: " + nombre + "\n" +
        "Email: " + email + "\n" +
        "Servicio: " + servicio + "\n\n" +
        "Mensaje:\n" + mensaje
      );
      // Abre el cliente de correo del usuario con todo precargado.
      window.location.href = "mailto:" + to + "?subject=" + subject + "&body=" + body;
      if (note) {
        note.textContent = "¡Gracias, " + nombre + "! Se abrirá tu correo para enviar la solicitud.";
        note.classList.add("is-ok");
      }
      form.reset();
    });
  }

  /* ========================================================== ARRANQUE */
  function start() {
    try { hydrate(); } catch (e) { /* el sitio sigue funcionando aunque falle algo */ }
    initHeader();
    initCursor();
    initFaq();
    initForm();
    try { initSEO(); } catch (e) { /* el SEO no debe romper el sitio */ }
    // Las animaciones se inician tras un frame para que el DOM ya esté pintado.
    requestAnimationFrame(function () {
      initAnimations();
      if (hasST) setTimeout(function () { ScrollTrigger.refresh(); }, 300);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
