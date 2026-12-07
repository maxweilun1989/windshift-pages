(function () {
  var btns = document.querySelectorAll('[data-lang-btn]');
  var blocks = document.querySelectorAll('[data-lang]');
  if (!btns.length || !blocks.length) return;

  function activate(lang) {
    btns.forEach(function (b) {
      b.classList.toggle('active', b.dataset.langBtn === lang);
    });
    blocks.forEach(function (b) {
      b.hidden = b.dataset.lang !== lang;
    });
  }

  activate('zh-Hant');
  btns.forEach(function (b) {
    b.addEventListener('click', function () { activate(b.dataset.langBtn); });
  });
})();
