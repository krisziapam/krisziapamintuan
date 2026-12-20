(function () {
  'use strict';
  var controls = document.getElementById('faq-controls');
  if (!controls) return;
  var form = document.getElementById('faq-search');
  var query = document.getElementById('faq-query');
  var category = document.getElementById('faq-category');
  var count = document.getElementById('faq-count');
  var empty = document.getElementById('faq-empty');
  var groups = Array.from(document.querySelectorAll('.faq-group'));
  function normalize(value) {
    return value.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9$]+/g, ' ').trim();
  }
  function filter() {
    var terms = normalize(query.value).split(/\s+/).filter(Boolean);
    var matches = 0;
    groups.forEach(function (group) {
      var sectionMatches = 0;
      var chosen = !category.value || group.id === category.value;
      group.querySelectorAll('.faq-item').forEach(function (item) {
        var text = normalize(item.textContent + ' ' + group.querySelector('h2').textContent);
        var visible = chosen && terms.every(function (term) { return text.indexOf(term) !== -1; });
        item.hidden = !visible;
        if (visible) sectionMatches++;
      });
      group.hidden = sectionMatches === 0;
      matches += sectionMatches;
    });
    count.textContent = matches + (matches === 1 ? ' answer found' : ' answers found');
    empty.hidden = matches !== 0;
  }
  function reset() { query.value = ''; category.value = ''; filter(); query.focus(); }
  form.addEventListener('submit', function (event) { event.preventDefault(); filter(); });
  query.addEventListener('input', filter);
  category.addEventListener('change', filter);
  document.getElementById('faq-clear').addEventListener('click', reset);
  document.getElementById('faq-reset').addEventListener('click', reset);
  document.querySelectorAll('.faq-jump a').forEach(function (link) {
    link.addEventListener('click', function () { query.value = ''; category.value = ''; filter(); });
  });
  controls.hidden = false;
  filter();
})();
