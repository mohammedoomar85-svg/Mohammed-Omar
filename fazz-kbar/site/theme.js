// Light / dark switch for the store pages. Loaded in <head> so the saved choice applies before first paint.
(function () {
  var KEY = 'fzk-theme', root = document.documentElement;
  function saved() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function current() { return root.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'); }
  function apply(t) {
    root.dataset.theme = t;
    var m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = t === 'dark' ? '#07090d' : '#14213d';
    var b = document.getElementById('theme-btn');
    if (b) { b.textContent = t === 'dark' ? '☀️' : '🌙'; b.setAttribute('aria-label', t === 'dark' ? 'الوضع الفاتح' : 'الوضع الداكن'); b.title = b.getAttribute('aria-label'); }
  }
  var s = saved(); if (s === 'dark' || s === 'light') root.dataset.theme = s;
  document.addEventListener('DOMContentLoaded', function () {
    var w = document.querySelector('.top .wrap'); if (!w) return;
    var b = document.createElement('button'); b.type = 'button'; b.id = 'theme-btn'; b.className = 'btn btn-ghost theme-btn';
    b.onclick = function () { var t = current() === 'dark' ? 'light' : 'dark'; try { localStorage.setItem(KEY, t); } catch (e) {} apply(t); };
    w.appendChild(b); apply(current());
  });
})();
