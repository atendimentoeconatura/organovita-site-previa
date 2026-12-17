// Formulários do site (contato, onde comprar, novidades): o site novo não tem servidor,
// então a mensagem abre pronta no WhatsApp da empresa. Troque WHATS se o número mudar.
(function () {
  var WHATS = '555434624595';
  document.querySelectorAll('form[data-assunto]').forEach(function (form) {
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var linhas = ['*' + form.getAttribute('data-assunto') + '* (site organovita.com.br)'];
      form.querySelectorAll('input, select, textarea').forEach(function (campo) {
        if (campo.type === 'submit' || campo.type === 'hidden' || !campo.value) return;
        var nome = campo.getAttribute('placeholder') || campo.getAttribute('name') || '';
        if (campo.tagName === 'SELECT') nome = campo.options[0] ? campo.options[0].text : nome;
        linhas.push(nome.replace(/\.+$/, '') + ': ' + campo.value);
      });
      window.open('https://wa.me/' + WHATS + '?text=' + encodeURIComponent(linhas.join('\n')), '_blank', 'noopener');
    });
  });
})();
