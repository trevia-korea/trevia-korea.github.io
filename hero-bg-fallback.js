/* tvi트비 hero background video fallback.
   On the public site (GitHub Pages) assets/hero-bg.mp4 plays directly.
   The Pickle mini-app folder does not carry .mp4 files, so if the mp4 cannot load
   the same clip is loaded from the data URI in hero-bg-data.js (mini-app folder only).
   If that is absent as well, the poster stays visible. */
(function () {
  var v = document.querySelector('.hero-bg-video');
  if (!v) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var busy = false;
  function apply() {
    if (!window.__TVI_HERO_BG_DATA__) return;
    v.src = window.__TVI_HERO_BG_DATA__;
    v.load();
    var p = v.play();
    if (p && p.catch) p.catch(function () {});
  }
  function useData() {
    if (busy) return;
    busy = true;
    if (window.__TVI_HERO_BG_DATA__) { apply(); return; }
    var s = document.createElement('script');
    s.src = 'hero-bg-data.js';
    s.onload = apply;
    document.body.appendChild(s);
  }
  var so = v.querySelector('source');
  if (so) so.addEventListener('error', useData);
  v.addEventListener('error', useData);
  window.setTimeout(function () {
    if (v.readyState === 0 && v.networkState === 3) useData();
  }, 1200);
})();
