/* =========================================================
   Dra. Ludmila Lopes — comportamento do site
   (sem dependências; os dados editáveis ficam em js/config.js)
   ========================================================= */
(function () {
  'use strict';

  var cfg = window.SITE_CONFIG || {};
  var root = document.documentElement;
  var pending = {};

  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function text(v) { return (v == null ? '' : String(v)).trim(); }

  /* ---------------------------------------------------------
     1. WhatsApp
     --------------------------------------------------------- */
  var DEFAULT_MSG = 'Olá! Encontrei seu site e gostaria de agendar uma avaliação odontológica. Poderia me passar mais informações sobre os horários disponíveis?';
  var digits = text(cfg.whatsappNumber).replace(/\D/g, '');
  var hasPhone = digits.length >= 10;

  function waLink(key) {
    var msgs = cfg.whatsappMessages || {};
    var msg = msgs[key] || msgs['default'] || DEFAULT_MSG;
    // Sem número configurado, wa.me/?text= abre o WhatsApp para escolher o contato (modo de testes)
    return 'https://wa.me/' + (hasPhone ? digits : '') + '?text=' + encodeURIComponent(msg);
  }

  function formatPhone(d) {
    if (!d) return '';
    var m = d.match(/^55(\d{2})(\d{4,5})(\d{4})$/);
    if (m) return '(' + m[1] + ') ' + m[2] + '-' + m[3];
    m = d.match(/^(\d{2})(\d{4,5})(\d{4})$/);
    if (m) return '(' + m[1] + ') ' + m[2] + '-' + m[3];
    return '+' + d;
  }

  $$('[data-wa]').forEach(function (el) {
    el.setAttribute('href', waLink(el.getAttribute('data-wa')));
  });

  /* ---------------------------------------------------------
     2. Campos editáveis (config.js → página)
     --------------------------------------------------------- */
  var showPending = cfg.showPlaceholders === true;

  // Campo sem valor: some do site (e do leitor de tela). Em modo de montagem, fica destacado.
  function markEmpty(el, name) {
    pending[name] = true;
    var box = el.closest('[data-hide-if-empty]');
    if (box && !showPending) { box.hidden = true; return; }
    el.classList.add('is-pending');
  }

  function setField(name, value) {
    $$('[data-cfg="' + name + '"]').forEach(function (el) {
      if (value) {
        el.textContent = value;
        el.classList.remove('is-pending');
      } else {
        markEmpty(el, name);
      }
    });
  }

  var pro = cfg.professional || {};
  var adr = cfg.address || {};

  setField('cro', text(pro.cro));
  setField('formation', text(pro.formation));

  // Qualificações: lista
  var quals = Array.isArray(pro.qualifications) ? pro.qualifications.map(text).filter(Boolean) : (text(pro.qualifications) ? [text(pro.qualifications)] : []);
  $$('[data-cfg="qualifications"]').forEach(function (el) {
    if (quals.length) {
      el.classList.remove('is-pending');
      el.textContent = '';
      var ul = document.createElement('ul');
      quals.forEach(function (q) {
        var li = document.createElement('li');
        li.textContent = q;
        ul.appendChild(li);
      });
      el.appendChild(ul);
    } else {
      markEmpty(el, 'qualifications');
    }
  });

  var line = text(adr.line);
  var district = text(adr.district);
  var city = text(adr.city);
  var state = text(adr.state);
  var zip = text(adr.zip);

  var addressLine = [line, zip ? 'CEP ' + zip : ''].filter(Boolean).join(' — ');
  var districtCity = [district, city ? city + (state ? '/' + state : '') : ''].filter(Boolean).join(' — ');
  var addressShort = [line, district, city ? city + (state ? '/' + state : '') : ''].filter(Boolean).join(', ');

  setField('addressLine', addressLine);
  setField('districtCity', districtCity);
  setField('addressShort', line && city ? addressShort : '');
  setField('hours', text(cfg.hours));
  setField('phone', hasPhone ? formatPhone(digits) : '');

  // Segundo telefone (link de ligação)
  var phone2 = text(cfg.secondaryPhone).replace(/\D/g, '');
  if (phone2 && phone2.length <= 11) phone2 = '55' + phone2;       // sem DDI: assume Brasil
  var hasPhone2 = phone2.length >= 12;
  setField('phone2', hasPhone2 ? formatPhone(phone2) : '');
  $$('[data-tel]').forEach(function (el) {
    if (hasPhone2) el.setAttribute('href', 'tel:+' + phone2);
  });

  // Se todas as credenciais estiverem vazias, a lista inteira some
  $$('.credentials').forEach(function (ul) {
    if (!$$('.credential:not([hidden])', ul).length) ul.hidden = true;
  });

  // Instagram
  var ig = text(cfg.instagramUser).replace(/^@/, '').replace(/^https?:\/\/(www\.)?instagram\.com\//i, '').replace(/\/.*$/, '');
  setField('instagram', ig ? '@' + ig : '');
  $$('[data-instagram]').forEach(function (el) {
    if (ig) el.setAttribute('href', 'https://www.instagram.com/' + encodeURIComponent(ig) + '/');
  });

  // Aviso para quem está montando o site (só no console)
  var missing = Object.keys(pending);
  if (!hasPhone) missing.unshift('whatsappNumber');
  if (missing.length && window.console && console.info) {
    console.info('[site] Itens ainda não preenchidos em js/config.js (ocultos no site):', missing.join(', '));
  }

  /* ---------------------------------------------------------
     3. Google Maps (carrega só quando chega perto da tela)
     --------------------------------------------------------- */
  var mapQuery = text(cfg.mapsQuery) || (line && city ? [line, district, city, state, 'Brasil'].filter(Boolean).join(', ') : '');

  $$('[data-directions]').forEach(function (el) {
    if (mapQuery) el.setAttribute('href', 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(mapQuery));
    // sem endereço, o link só leva até o mapa e não abre nova aba
    else { el.removeAttribute('target'); el.removeAttribute('rel'); }
  });

  var mapBox = $('[data-map]');
  if (mapBox && mapQuery) {
    var loadMap = function () {
      var iframe = document.createElement('iframe');
      iframe.src = 'https://www.google.com/maps?q=' + encodeURIComponent(mapQuery) + '&output=embed&hl=pt-BR';
      iframe.title = 'Mapa com a localização do consultório da Dra. Ludmila Lopes';
      iframe.loading = 'lazy';
      iframe.referrerPolicy = 'no-referrer-when-downgrade';
      iframe.setAttribute('allowfullscreen', '');
      mapBox.textContent = '';
      mapBox.appendChild(iframe);
    };
    if ('IntersectionObserver' in window) {
      var mapIO = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) { mapIO.disconnect(); loadMap(); }
      }, { rootMargin: '400px 0px' });
      mapIO.observe(mapBox);
    } else {
      loadMap();
    }
  }

  /* ---------------------------------------------------------
     4. Dados estruturados (SEO local)
     --------------------------------------------------------- */
  var ld = $('#ld-json');
  if (ld) {
    try {
      var data = JSON.parse(ld.textContent);
      if (text(cfg.siteUrl)) data.url = text(cfg.siteUrl);
      if (hasPhone) data.telephone = '+' + digits;
      if (line && city) {
        data.address = {
          '@type': 'PostalAddress',
          streetAddress: [line, district].filter(Boolean).join(', '),
          addressLocality: city,
          addressRegion: state || undefined,
          postalCode: zip || undefined,
          addressCountry: 'BR'
        };
      }
      if (Array.isArray(cfg.openingHours) && cfg.openingHours.length) {
        data.openingHoursSpecification = cfg.openingHours.map(function (h) {
          return { '@type': 'OpeningHoursSpecification', dayOfWeek: h.days, opens: h.opens, closes: h.closes };
        });
      }
      if (ig) data.sameAs = ['https://www.instagram.com/' + ig + '/'];
      ld.textContent = JSON.stringify(data);
    } catch (e) { /* mantém o JSON original */ }
  }

  /* ---------------------------------------------------------
     4b. Botão flutuante do WhatsApp
     Fica escondido enquanto os botões do início da página estão visíveis
     (para não cobrir o CTA) e aparece assim que o visitante rola.
     --------------------------------------------------------- */
  var waFloat = $('.wa-float');
  var heroActions = $('.hero__actions');
  if (waFloat) {
    if (heroActions && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        waFloat.classList.toggle('is-on', !entries[0].isIntersecting);
      }).observe(heroActions);
    } else {
      waFloat.classList.add('is-on');
    }
  }

  /* ---------------------------------------------------------
     5. Menu mobile
     --------------------------------------------------------- */
  var header = $('.site-header');
  var nav = $('#menu');
  var toggle = $('.menu-toggle');

  function setMenu(open) {
    if (!nav || !toggle) return;
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    root.classList.toggle('menu-open', open);
  }
  function menuIsOpen() { return nav && nav.classList.contains('is-open'); }

  if (nav && toggle) {
    toggle.addEventListener('click', function () { setMenu(!menuIsOpen()); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menuIsOpen()) { setMenu(false); toggle.focus(); }
    });
    document.addEventListener('click', function (e) {
      if (menuIsOpen() && !e.target.closest('.site-header')) setMenu(false);
    });
    var mq = window.matchMedia('(min-width: 960px)');
    var onMq = function (e) { if (e.matches) setMenu(false); };
    if (mq.addEventListener) mq.addEventListener('change', onMq); else if (mq.addListener) mq.addListener(onMq);
  }

  /* Sombra do cabeçalho ao rolar */
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      if (header) header.classList.toggle('is-scrolled', window.scrollY > 8);
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------------------------------------------------------
     6. Item ativo no menu (scroll-spy)
     --------------------------------------------------------- */
  var navLinks = $$('.nav__list a');
  var spyTargets = navLinks.map(function (a) {
    return { link: a, section: $(a.getAttribute('href')) };
  }).filter(function (t) { return t.section; });

  if ('IntersectionObserver' in window && spyTargets.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var hit = null;
        spyTargets.forEach(function (t) { if (t.section === entry.target) hit = t; });
        navLinks.forEach(function (a) { a.removeAttribute('aria-current'); });
        if (hit) hit.link.setAttribute('aria-current', 'true');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $$('main > section[id]').forEach(function (s) { spy.observe(s); });
  }

  /* ---------------------------------------------------------
     7. Revelar ao rolar
     --------------------------------------------------------- */
  var reveals = $$('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var rio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          rio.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    reveals.forEach(function (el) { rio.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------------------------------------------------------
     8. FAQ (acordeão acessível)
     --------------------------------------------------------- */
  var faqButtons = $$('.faq__q');
  function setFaq(btn, open) {
    btn.setAttribute('aria-expanded', String(open));
    btn.closest('.faq__item').classList.toggle('is-open', open);
  }
  faqButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var willOpen = btn.getAttribute('aria-expanded') !== 'true';
      faqButtons.forEach(function (other) { if (other !== btn) setFaq(other, false); });
      setFaq(btn, willOpen);
    });
  });

  /* ---------------------------------------------------------
     9. Política de privacidade (dialog)
     --------------------------------------------------------- */
  var dlg = $('#privacy');
  if (dlg) {
    var openDlg = function () {
      if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
      root.classList.add('modal-open');
    };
    var closeDlg = function () {
      if (typeof dlg.close === 'function') dlg.close(); else dlg.removeAttribute('open');
      root.classList.remove('modal-open');
    };
    $$('[data-open-privacy]').forEach(function (b) { b.addEventListener('click', openDlg); });
    $$('[data-close-privacy]').forEach(function (b) { b.addEventListener('click', closeDlg); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) closeDlg(); });
    dlg.addEventListener('close', function () { root.classList.remove('modal-open'); });
  }

  /* ---------------------------------------------------------
     10. Google Analytics (opcional — só carrega se houver ID)
     --------------------------------------------------------- */
  var gaId = text(cfg.analytics && cfg.analytics.gaMeasurementId);
  if (/^G-[A-Z0-9]+$/i.test(gaId)) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', gaId, { anonymize_ip: true });

    var loadGA = function () {
      var s = document.createElement('script');
      s.async = true;
      s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(gaId);
      document.head.appendChild(s);
    };
    if ('requestIdleCallback' in window) window.requestIdleCallback(loadGA, { timeout: 4000 });
    else window.addEventListener('load', function () { setTimeout(loadGA, 1500); });

    // Conta cada clique em botão de WhatsApp como um contato
    document.addEventListener('click', function (e) {
      var a = e.target.closest('[data-wa]');
      if (a && window.gtag) window.gtag('event', 'whatsapp_click', { link_location: a.getAttribute('data-wa') });
    });
  }
})();
