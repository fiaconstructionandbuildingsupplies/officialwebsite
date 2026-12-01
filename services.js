
(function () {
  'use strict';

  var input = document.getElementById('serviceSearch');
  var clearBtn = document.getElementById('clearSearch');
  var resetBtn = document.getElementById('resetSearch');
  var status = document.getElementById('searchStatus');
  var noResults = document.getElementById('noResults');
  var noResultsTerm = document.getElementById('noResultsTerm');
  var cards = Array.prototype.slice.call(document.querySelectorAll('.service-card'));

  if (!input || !cards.length) return;

  var index = cards.map(function (card) {
    return normalize(card.textContent + ' ' + (card.getAttribute('data-keywords') || ''));
  });


  var highlightTargets = cards.map(function (card) {
    return Array.prototype.slice.call(
      card.querySelectorAll('.card-title, .card-text, .service-tags li')
    ).map(function (el) {
      return { el: el, html: el.innerHTML };
    });
  });

  function normalize(text) {
    return text
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '') 
      .replace(/\s+/g, ' ')
      .trim();
  }

  function escapeRegExp(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function clearHighlights(i) {
    highlightTargets[i].forEach(function (t) { t.el.innerHTML = t.html; });
  }

  function highlight(i, words) {
    var pattern = new RegExp('(' + words.map(escapeRegExp).join('|') + ')', 'gi');
    highlightTargets[i].forEach(function (t) {
      t.el.innerHTML = t.html.replace(/(<[^>]*>)|([^<]+)/g, function (m, tag, text) {
        return tag ? tag : text.replace(pattern, '<mark>$1</mark>');
      });
    });
  }

  function runSearch() {
    var raw = input.value;
    var query = normalize(raw);
    var words = query ? query.split(' ') : [];
    var visible = 0;

    cards.forEach(function (card, i) {
      clearHighlights(i);
      var match = words.every(function (w) { return index[i].indexOf(w) !== -1; });
      card.hidden = !match;
      if (match) {
        visible++;
        if (words.length) highlight(i, words);
      }
    });

    clearBtn.hidden = !raw;
    noResults.hidden = visible !== 0;
    noResultsTerm.textContent = raw.trim();

    if (!words.length) {
      status.textContent = '';
    } else if (visible === 0) {
      status.textContent = 'No results found.';
    } else {
      status.textContent = visible + (visible === 1 ? ' result' : ' results') + ' found.';
    }
  }

  function reset() {
    input.value = '';
    runSearch();
    input.focus();
  }

  input.addEventListener('input', runSearch);
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && input.value) reset();
  });
  clearBtn.addEventListener('click', reset);
  resetBtn.addEventListener('click', reset);

  // Support links like services.html?q=roofing
  var params = new URLSearchParams(window.location.search);
  if (params.get('q')) {
    input.value = params.get('q');
    runSearch();
  }
})();