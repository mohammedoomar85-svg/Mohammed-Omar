// Rounds: every game has 10 rounds with their own questions (rounds-data.js, made by tools/rounds.py).
// Load after the game's rounds-data.js and before the game script:
//   <script src="/play/rounds.js" data-game="ashara" data-var="ASHARA" data-used="fzk-ashara-used"></script>
// The round comes from ?r=1..10. Without it, a picker is shown and the page reloads with ?r=N.
// window.<var> is set to that round's data, so the game script works as before.
// window.<var>_MORE holds the other rounds' data, for games that run out mid-round.
(function () {
  'use strict';
  var me = document.currentScript, game = me.getAttribute('data-game'), name = me.getAttribute('data-var');
  var usedKeys = (me.getAttribute('data-used') || '').split(' ').filter(Boolean);
  var all = window[name + '_ROUNDS'] || [], N = all.length;
  function get(k, d) { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } }
  function set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  var played = get('fzk-rounds-' + game, []);
  var m = /[?&]r=(\d+)/.exec(location.search), r = m ? +m[1] : 0;

  var css = document.createElement('style');
  css.textContent =
    '#fzk-rounds{position:fixed;inset:0;z-index:2147482000;display:grid;place-items:center;padding:16px;overflow:auto;' +
    'background:var(--bg,#1a1410);color:var(--ink,#f7ede4);font-family:Tajawal,Tahoma,sans-serif;direction:rtl}' +
    '#fzk-rounds .box{width:min(460px,100%);text-align:center}' +
    '#fzk-rounds h1{font-family:"Baloo Bhaijaan 2",Tajawal,sans-serif;font-size:1.7rem;margin:0 0 6px}' +
    '#fzk-rounds p{opacity:.75;margin:0 0 18px;line-height:1.6}' +
    '#fzk-rounds .g{display:grid;grid-template-columns:repeat(5,1fr);gap:10px}' +
    '#fzk-rounds a{position:relative;display:grid;place-items:center;aspect-ratio:1;border-radius:16px;text-decoration:none;' +
    'font:800 1.5rem Tajawal,Tahoma,sans-serif;background:#f08a24;color:#1a1410}' +
    '#fzk-rounds a.done{background:rgba(127,127,127,.25);color:inherit}' +
    '#fzk-rounds a.done::after{content:"✓";position:absolute;top:4px;left:8px;font-size:.9rem}' +
    '#fzk-rounds .back{display:inline-block;margin-top:18px;color:inherit;opacity:.75;font-size:1rem;background:none;aspect-ratio:auto}' +
    '#fzk-round-chip{position:fixed;bottom:12px;left:12px;z-index:50;padding:8px 14px;border-radius:999px;border:0;cursor:pointer;' +
    'font:700 .95rem Tajawal,Tahoma,sans-serif;background:#f08a24;color:#1a1410;box-shadow:0 4px 14px rgba(0,0,0,.25)}';
  document.head.appendChild(css);

  function url(n) {
    var s = location.search.replace(/([?&])r=\d+&?/, '$1').replace(/[?&]$/, '');
    return location.pathname + (s ? s + '&' : '?') + 'r=' + n + location.hash;
  }
  function picker(closable) {
    var box = document.createElement('div');
    box.id = 'fzk-rounds';
    var h = '<div class="box"><h1>اختار الجولة</h1><p>كل جولة فيها أسئلة مختلفة. الجولات اللي لعبتوها عليها ✓</p><div class="g">';
    for (var i = 1; i <= N; i++) h += '<a href="' + url(i) + '" class="' + (played.indexOf(i) >= 0 ? 'done' : '') + '">' + i + '</a>';
    h += '</div>' + (closable ? '<a class="back" href="#" id="fzk-rounds-x">رجوع للجولة ' + r + '</a>' : '<a class="back" href="/">رجوع للألعاب</a>') + '</div>';
    box.innerHTML = h;
    (document.body || document.documentElement).appendChild(box);
    var x = document.getElementById('fzk-rounds-x');
    if (x) x.onclick = function (e) { e.preventDefault(); box.parentNode.removeChild(box); };
  }

  if (!(r >= 1 && r <= N)) {
    // No round chosen: show the picker over the page. The game still loads round 1 behind it.
    r = 0;
    window[name] = all[0];
    window[name + '_MORE'] = all.slice(1);
    if (document.body) picker(false); else document.addEventListener('DOMContentLoaded', function () { picker(false); });
    return;
  }

  // A new round starts clean: forget which of the old round's questions were used.
  if (get('fzk-round-' + game, 0) !== r) {
    usedKeys.forEach(function (k) { try { localStorage.removeItem(k); } catch (e) {} });
    set('fzk-round-' + game, r);
  }
  if (played.indexOf(r) < 0) { played.push(r); set('fzk-rounds-' + game, played); }
  window[name] = all[r - 1];
  window[name + '_MORE'] = all.slice(r).concat(all.slice(0, r - 1));
  window.FZK_ROUND = r;

  function chip() {
    var b = document.createElement('button');
    b.id = 'fzk-round-chip'; b.type = 'button'; b.textContent = 'الجولة ' + r + ' · غيّر';
    b.onclick = function () { picker(true); };
    document.body.appendChild(b);
  }
  if (document.body) chip(); else document.addEventListener('DOMContentLoaded', chip);
})();
