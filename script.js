(function () {
  var nav = document.querySelector('.nav');
  var toggle = document.querySelector('.nav__toggle');
  toggle.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });
  document.querySelectorAll('.nav__links a').forEach(function (a) {
    a.addEventListener('click', function () { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', false); });
  });

  // package tabs
  var tabs = document.querySelectorAll('.tabs button');
  tabs.forEach(function (t) {
    t.addEventListener('click', function () {
      tabs.forEach(function (x) { x.setAttribute('aria-selected', x === t); });
      document.querySelectorAll('.panel').forEach(function (p) {
        var on = p.dataset.panel === t.dataset.tab;
        p.classList.toggle('is-active', on);
        p.hidden = !on;
      });
    });
  });

  // "Get a quote" pre-selects the service in the form
  var service = document.getElementById('service');
  var msg = document.querySelector('[name="msg"]');
  document.querySelectorAll('[data-service]').forEach(function (a) {
    a.addEventListener('click', function () {
      if (service && a.dataset.service) service.value = a.dataset.service;
      if (msg && a.dataset.plan) msg.value = 'Interested in: ' + a.dataset.plan;
    });
  });

  // ---- lead tracking (Google Analytics 4) ----
  function track(name, params) {
    try { if (window.gtag) window.gtag('event', name, Object.assign({ page_path: location.pathname }, params || {})); } catch (e) {}
  }
  function locOf(el) {
    if (el.dataset.loc) return el.dataset.loc;
    var s = el.closest('section, header, footer, nav');
    return s ? (s.id || s.className.split(' ')[0] || s.tagName.toLowerCase()) : 'page';
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (href.indexOf('wa.me') > -1) track('generate_lead', { method: 'whatsapp_click', location: locOf(a) });
    else if (href.indexOf('tel:') === 0) track('generate_lead', { method: 'phone_click', location: locOf(a) });
    else if (href.indexOf('mailto:') === 0) track('generate_lead', { method: 'email_click', location: locOf(a) });
    else if (href.indexOf('instagram.com') > -1) track('instagram_click', { location: locOf(a) });
    if (a.dataset.track) track(a.dataset.track, { location: locOf(a) });
  });

  // free audit form -> WhatsApp
  var audit = document.getElementById('audit-form');
  if (audit) {
    audit.addEventListener('submit', function (e) {
      e.preventDefault();
      var miss = [audit.name, audit.business].filter(function (i) { return !i.value.trim(); });
      [audit.name, audit.business].forEach(function (i) { i.classList.toggle('err', !i.value.trim()); });
      if (miss.length) { miss[0].focus(); return; }
      var text = [
        '[Website] FREE AUDIT REQUEST',
        'Name: ' + audit.name.value.trim(),
        'Business: ' + audit.business.value.trim(),
        audit.link.value.trim() ? 'Link: ' + audit.link.value.trim() : '',
        'Goal: ' + audit.goal.value
      ].filter(Boolean).join('\n');
      track('generate_lead', { method: 'audit_form', location: 'audit' });
      window.open('https://wa.me/919952060354?text=' + encodeURIComponent(text), '_blank', 'noopener');
    });
  }

  // enquiry form -> WhatsApp or email
  var form = document.getElementById('enquiry');
  function compose(f) {
    if (!f.name.value.trim()) { f.name.classList.add('err'); f.name.focus(); return null; }
    f.name.classList.remove('err');
    return [
      '[Website] Hi RK Digital Marketing,',
      'Name: ' + f.name.value.trim(),
      f.business.value.trim() ? 'Business: ' + f.business.value.trim() : '',
      'Interested in: ' + f.service.value,
      f.msg.value.trim() ? 'Details: ' + f.msg.value.trim() : ''
    ].filter(Boolean).join('\n');
  }
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var text = compose(form);
      if (!text) return;
      track('generate_lead', { method: 'enquiry_form_whatsapp', service: form.service.value, location: 'contact' });
      window.open('https://wa.me/919952060354?text=' + encodeURIComponent(text), '_blank', 'noopener');
    });
    var mailBtn = document.getElementById('send-mail');
    if (mailBtn && form.dataset.email) {
      mailBtn.addEventListener('click', function () {
        var text = compose(form);
        if (!text) return;
        var subject = '[Website] Enquiry: ' + form.service.value + ' – ' + form.name.value.trim();
        track('generate_lead', { method: 'enquiry_form_email', service: form.service.value, location: 'contact' });
        window.location.href = 'mailto:' + form.dataset.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(text);
      });
    }
  }

  // reveal on scroll
  var els = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en, i) {
        if (en.isIntersecting) {
          setTimeout(function () { en.target.classList.add('in'); }, i * 70);
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.15 });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add('in'); });
  }

  // process timeline: draw the line and pop the steps when it scrolls into view
  document.querySelectorAll('.steps').forEach(function (el) {
    if (!('IntersectionObserver' in window)) { el.classList.add('in'); return; }
    var so = new IntersectionObserver(function (en) {
      if (en[0].isIntersecting) { el.classList.add('in'); so.disconnect(); }
    }, { threshold: 0.3 });
    so.observe(el);
  });

  document.getElementById('yr').textContent = new Date().getFullYear();
})();
