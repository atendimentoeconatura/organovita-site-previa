// Organovita – versão 2: movimento e interações (sem bibliotecas).
(function () {
  var reduzir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Cabeçalho encolhe ao rolar
  var marcar = function () { document.body.classList.toggle('rolou', window.scrollY > 40); };
  marcar();
  window.addEventListener('scroll', marcar, { passive: true });

  // Menu do celular
  var menu = document.querySelector('.menu-cel');
  document.querySelectorAll('[data-abre-menu]').forEach(function (b) {
    b.addEventListener('click', function () { menu.classList.add('aberto'); menu.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; });
  });
  document.querySelectorAll('[data-fecha-menu]').forEach(function (b) {
    b.addEventListener('click', function () { menu.classList.remove('aberto'); menu.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; });
  });
  if (menu) menu.querySelectorAll('a').forEach(function (a, i) { a.style.setProperty('--i', i); });

  // Aparecer ao rolar
  var alvos = document.querySelectorAll('.revela, .revela-img');
  if ('IntersectionObserver' in window && !reduzir) {
    var obs = new IntersectionObserver(function (itens) {
      itens.forEach(function (it) { if (it.isIntersecting) { it.target.classList.add('visto'); obs.unobserve(it.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    alvos.forEach(function (el) { obs.observe(el); });
  } else {
    alvos.forEach(function (el) { el.classList.add('visto'); });
  }

  // Números que contam
  var contar = function (el) {
    var fim = parseFloat(el.getAttribute('data-conta'));
    var prefixo = el.getAttribute('data-prefixo') || '';
    var sufixo = el.getAttribute('data-sufixo') || '';
    var t0 = null, dur = 1800;
    var passo = function (t) {
      if (!t0) t0 = t;
      var p = Math.min(1, (t - t0) / dur);
      var v = Math.round(fim * (1 - Math.pow(1 - p, 3)));
      el.textContent = prefixo + v.toLocaleString('pt-BR') + sufixo;
      if (p < 1) requestAnimationFrame(passo);
    };
    requestAnimationFrame(passo);
    // garante o número final mesmo se a aba ficar em segundo plano no meio da contagem
    setTimeout(function () { el.textContent = prefixo + fim.toLocaleString('pt-BR') + sufixo; }, dur + 300);
  };
  var nums = document.querySelectorAll('[data-conta]');
  if ('IntersectionObserver' in window && !reduzir) {
    var obsN = new IntersectionObserver(function (itens) {
      itens.forEach(function (it) { if (it.isIntersecting) { contar(it.target); obsN.unobserve(it.target); } });
    }, { threshold: 0.6 });
    nums.forEach(function (el) { obsN.observe(el); });
  }

  // Capa com fotos que se alternam
  var capa = document.querySelector('.capa');
  if (capa) {
    var slides = capa.querySelectorAll('.slide');
    var pontos = capa.querySelectorAll('.pontos button');
    var atual = 0, timer;
    var mostra = function (n) {
      slides[atual].classList.remove('ativo');
      if (pontos[atual]) pontos[atual].classList.remove('ativo');
      atual = (n + slides.length) % slides.length;
      slides[atual].classList.add('ativo');
      if (pontos[atual]) { pontos[atual].classList.remove('ativo'); void pontos[atual].offsetWidth; pontos[atual].classList.add('ativo'); }
      clearTimeout(timer);
      if (!reduzir) timer = setTimeout(function () { mostra(atual + 1); }, 7000);
    };
    pontos.forEach(function (b, i) { b.addEventListener('click', function () { mostra(i); }); });
    if (slides.length > 1) mostra(0);
  }

  // Abas da vitrine de produtos
  document.querySelectorAll('[data-abas]').forEach(function (grupo) {
    var botoes = grupo.querySelectorAll('[role="tab"]');
    botoes.forEach(function (b) {
      b.addEventListener('click', function () {
        botoes.forEach(function (o) {
          o.setAttribute('aria-selected', o === b ? 'true' : 'false');
          var p = document.getElementById(o.getAttribute('aria-controls'));
          if (p) p.hidden = o !== b;
        });
      });
    });
  });

  // Setas dos carrosséis
  document.querySelectorAll('.carrossel').forEach(function (c) {
    var pista = c.querySelector('.pista');
    c.querySelectorAll('[data-dir]').forEach(function (b) {
      b.addEventListener('click', function () {
        pista.scrollBy({ left: pista.clientWidth * 0.8 * parseInt(b.getAttribute('data-dir'), 10), behavior: 'smooth' });
      });
    });
  });

  // Paralaxe leve nas fotos grandes
  var paralaxe = document.querySelectorAll('[data-paralaxe]');
  if (paralaxe.length && !reduzir) {
    var anima = function () {
      var h = window.innerHeight;
      paralaxe.forEach(function (el) {
        var r = el.parentElement.getBoundingClientRect();
        if (r.bottom < 0 || r.top > h) return;
        var f = parseFloat(el.getAttribute('data-paralaxe')) || 0.12;
        var d = (r.top + r.height / 2 - h / 2) * f;
        el.style.transform = 'translate3d(0,' + d.toFixed(1) + 'px,0)';
      });
    };
    window.addEventListener('scroll', function () { requestAnimationFrame(anima); }, { passive: true });
    anima();
  }

  // Formulários: o site não tem servidor; a mensagem abre pronta no WhatsApp da empresa (igual à versão 1)
  var WHATS = '555434624595';
  document.querySelectorAll('form[data-assunto]').forEach(function (form) {
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var linhas = ['*' + form.getAttribute('data-assunto') + '* (site organovita.com.br)'];
      form.querySelectorAll('input, select, textarea').forEach(function (campo) {
        if (campo.type === 'submit' || campo.type === 'hidden' || !campo.value) return;
        var nome = campo.getAttribute('placeholder') || campo.getAttribute('name') || '';
        linhas.push(nome.replace(/\.+$/, '') + ': ' + campo.value);
      });
      window.open('https://wa.me/' + WHATS + '?text=' + encodeURIComponent(linhas.join('\n')), '_blank', 'noopener');
    });
  });
})();
