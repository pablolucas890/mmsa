/* 
  Interações leves:
  - scroll suave com jQuery
  - destaque do link ativo
  - montagem dinâmica dos links do WhatsApp
*/

(function () {
  const $ = window.jQuery;
  const hasJquery = !!$;

  const WHATSAPP_NUMBER_E164 = "35998042006";
  const WHATSAPP_MESSAGE = "Olá! Gostaria de fazer um pedido.";

  const whatsappUrl = function () {
    const text = encodeURIComponent(WHATSAPP_MESSAGE);
    return `https://wa.me/${WHATSAPP_NUMBER_E164}?text=${text}`;
  };

  // Ano no rodapé
  const yearEl = document.getElementById("yearNow");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Configurar todos os links com data-whatsapp-link (jQuery opcional)
  if (hasJquery) {
    $('[data-whatsapp-link]').each(function () {
      const $a = $(this);
      $a.attr("href", whatsappUrl());
      $a.attr("target", "_blank");
      $a.attr("rel", "noopener noreferrer");
    });
  } else {
    document.querySelectorAll('[data-whatsapp-link]').forEach((el) => {
      el.setAttribute("href", whatsappUrl());
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    });
  }

  // Scroll suave para âncoras (via jQuery opcional)
  const navbarH = hasJquery ? $(".navbar").outerHeight() || 72 : 72;

  if (hasJquery) {
    function scrollToHash(hash) {
      if (!hash) return;
      const $target = $(hash);
      if ($target.length === 0) return;

      const top = $target.offset().top - navbarH - 10;
      $("html, body").animate({ scrollTop: Math.max(top, 0) }, 520, "swing");
    }

    $(document).on("click", 'a[href^="#"]:not([href="#"]):not([data-bs-toggle="collapse"])', function (e) {
      const href = $(this).attr("href");
      if (!href || href.length < 2) return;
      const targetExists = $(href).length > 0;
      if (!targetExists) return;

      e.preventDefault();
      scrollToHash(href);

      // Fecha o menu mobile após clicar (Bootstrap 5)
      const collapseEl = document.getElementById("navbarMain");
      if (
        collapseEl &&
        collapseEl.classList.contains("show") &&
        window.bootstrap &&
        window.bootstrap.Collapse
      ) {
        const instance =
          window.bootstrap.Collapse.getInstance(collapseEl) || new window.bootstrap.Collapse(collapseEl);
        instance.hide();
      }
    });
  }

  // Destaque de seção ativa (melhora navegação)
  const sectionIds = ["hero", "sobre", "servicos", "fotos", "avaliacoes", "contato"];

  if (hasJquery) {
    function setActiveByScroll() {
      const y = window.scrollY + navbarH + 60;
      let activeId = "hero";

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.offsetTop <= y) activeId = id;
      }

      $(".navbar .nav-link").removeClass("active");
      const $active = $(`.navbar .nav-link[href="#${activeId}"]`);
      $active.addClass("active");
    }

    $(window).on("scroll", function () {
      // Debounce simples
      window.clearTimeout(window.__mmsaScrollTimer);
      window.__mmsaScrollTimer = window.setTimeout(setActiveByScroll, 50);
    });

    // Primeira seleção
    setActiveByScroll();
  }

})();

 