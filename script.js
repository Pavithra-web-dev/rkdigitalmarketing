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
  var map = { 'Social': 'Social Media Management', 'SEO': 'Search Engine Optimisation', 'Static': 'Static Website', 'Dynamic': 'Dynamic Website' };
  var service = document.getElementById('service');
  var msg = document.querySelector('[name="msg"]');
  document.querySelectorAll('[data-plan]').forEach(function (a) {
    a.addEventListener('click', function () {
      var plan = a.dataset.plan;
      var key = Object.keys(map).find(function (k) { return plan.indexOf(k) === 0; });
      service.value = key ? map[key] : 'A combined package';
      if (!msg.value) msg.value = 'Interested in: ' + plan;
    });
  });

  // enquiry form -> WhatsApp
  document.getElementById('enquiry').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = e.target;
    if (!f.name.value.trim()) { f.name.classList.add('err'); f.name.focus(); return; }
    f.name.classList.remove('err');
    var lines = [
      'Hi RK Digital Marketing,',
      'Name: ' + f.name.value.trim(),
      f.business.value.trim() ? 'Business: ' + f.business.value.trim() : '',
      'Interested in: ' + f.service.value,
      f.msg.value.trim() ? 'Details: ' + f.msg.value.trim() : ''
    ].filter(Boolean).join('\n');
    window.open('https://wa.me/919952060354?text=' + encodeURIComponent(lines), '_blank', 'noopener');
  });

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

  document.getElementById('yr').textContent = new Date().getFullYear();
})();
