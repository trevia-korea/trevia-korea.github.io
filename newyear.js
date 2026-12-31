/* tvi트비 · 2027 New Year Greeting — first-visit greeting modal + section card trigger
 *
 *   · × / Close (also Esc or backdrop): remembered in localStorage -> never auto-shows again
 *   · "오늘 하루 보지 않기 / Don't show again today": hidden until local midnight
 *   · The popup runs only during the New Year season (until 1 Mar 2027 00:00 local);
 *     the #newyear section stays on the homepage all year.
 *   · Self-contained: uses its own .ny-* hooks so app.js overlay logic is untouched.
 *   · Texts come from app.data.js (ny.* keys) — applied by app.js applyI18n().
 */
(function () {
  'use strict';

  var KEY_DISMISS = 'tvi.ny2027.dismissed';  /* '1' -> closed for good */
  var KEY_HIDE = 'tvi.ny2027.hideUntil';     /* epoch ms -> hidden until then (today) */
  var SEASON_END = new Date(2027, 2, 1, 0, 0, 0); /* 1 Mar 2027 00:00 local time */

  var ov = null, dlg = null, isOpen = false, lastFocus = null;

  function lsGet(k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { window.localStorage.setItem(k, v); } catch (e) {} }
  function nextMidnight() { var d = new Date(); d.setHours(24, 0, 0, 0); return d.getTime(); }

  function shouldOpen() {
    if (!ov) return false;
    var now = new Date();
    if (now >= SEASON_END) return false;
    if (lsGet(KEY_DISMISS) === '1') return false;
    var hu = Number(lsGet(KEY_HIDE) || 0);
    if (hu && now.getTime() < hu) return false;
    if (window.location.hash) return false; /* deep link -> do not cover the target section */
    return true;
  }

  function focusables() {
    if (!dlg) return [];
    return Array.prototype.slice.call(dlg.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'))
      .filter(function (el) { return el.offsetParent !== null; });
  }

  function open() {
    if (!ov || isOpen) return;
    lastFocus = document.activeElement;
    isOpen = true;
    ov.classList.add('open');
    ov.setAttribute('aria-hidden', 'false');
    document.body.classList.add('locked');
    window.setTimeout(function () { try { dlg.focus({ preventScroll: true }); } catch (e) {} }, 60);
  }

  function close() {
    if (!ov || !isOpen) return;
    isOpen = false;
    ov.classList.remove('open');
    ov.setAttribute('aria-hidden', 'true');
    if (!document.querySelector('.overlay.open')) document.body.classList.remove('locked');
    if (lastFocus && lastFocus.focus) { try { lastFocus.focus({ preventScroll: true }); } catch (e) {} }
    lastFocus = null;
  }

  function dismiss() { lsSet(KEY_DISMISS, '1'); close(); }
  function hideToday() { lsSet(KEY_HIDE, String(nextMidnight())); close(); }

  function onKey(e) {
    if (!isOpen) return;
    if (e.key === 'Escape' || e.key === 'Esc') { e.preventDefault(); dismiss(); return; }
    if (e.key === 'Tab') {
      var f = focusables();
      if (!f.length) { e.preventDefault(); dlg.focus(); return; }
      var first = f[0], last = f[f.length - 1], active = document.activeElement;
      if (e.shiftKey && (active === first || active === dlg)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && active === last) { e.preventDefault(); first.focus(); }
    }
  }

  function onClick(e) {
    if (!e.target || !e.target.closest) return;
    if (e.target.closest('[data-ny-open]')) { open(); return; }
    if (!isOpen) return;
    if (e.target.closest('[data-ny-hide]')) { hideToday(); return; }
    if (e.target.closest('[data-ny-close]')) { dismiss(); }
  }

  function init() {
    ov = document.getElementById('overlayNewYear');
    if (!ov) return;
    dlg = ov.querySelector('.ny-dialog');
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);

    if (!shouldOpen()) return;
    var img = ov.querySelector('.ny-d-fig img');
    var fired = false;
    function go() { if (fired) return; fired = true; window.setTimeout(open, 500); }
    if (!img || img.complete) { go(); return; }
    img.addEventListener('load', go);
    img.addEventListener('error', go);
    window.setTimeout(go, 2000);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
