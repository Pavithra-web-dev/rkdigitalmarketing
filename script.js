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

  // enquiry form -> WhatsApp or email
  var form = document.getElementById('enquiry');
  function compose(f) {
    if (!f.name.value.trim()) { f.name.classList.add('err'); f.name.focus(); return null; }
    f.name.classList.remove('err');
    return [
      'Hi RK Digital Marketing,',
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
      if (text) window.open('https://wa.me/919952060354?text=' + encodeURIComponent(text), '_blank', 'noopener');
    });
    var mailBtn = document.getElementById('send-mail');
    if (mailBtn && form.dataset.email) {
      mailBtn.addEventListener('click', function () {
        var text = compose(form);
        if (!text) return;
        var subject = 'Enquiry: ' + form.service.value + ' – ' + form.name.value.trim();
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
