// Back-to-top button (orange / white, fixed bottom-right).
// Self-contained: injects its own CSS and HTML, so it does NOT depend on
// rebuilding Tailwind (css/output.css). Just include this file on a page.
(function () {
  if (document.getElementById('backToTop')) return;

  var SHOW_AFTER = 50; // px scrolled before the button appears

  var css = '' +
    '#backToTop{position:fixed;right:20px;bottom:calc(20px + env(safe-area-inset-bottom,0px));z-index:9999;' +
    'display:inline-flex;align-items:center;gap:10px;padding:6px 14px 6px 6px;border:2px solid #fff;border-radius:999px;' +
    'background:#ff7a00;color:#fff;font:700 15px/1 system-ui,Arial,sans-serif;cursor:pointer;' +
    'box-shadow:0 4px 14px rgba(0,0,0,.25);opacity:0;visibility:hidden;transform:translateY(16px);' +
    'transition:opacity .25s ease,transform .25s ease,visibility .25s,background .2s}' +
    '#backToTop.is-visible{opacity:1;visibility:visible;transform:translateY(0)}' +
    '#backToTop:hover{background:#e56a00}' +
    '#backToTop:focus-visible{outline:3px solid #fff;outline-offset:2px;box-shadow:0 0 0 5px #ff7a00}' +
    '#backToTop .btt-arrow{width:36px;height:36px;border-radius:50%;background:#fff;color:#ff7a00;display:grid;place-items:center}' +
    '#backToTop svg{width:18px;height:18px}' +
    '@media (max-width:480px){#backToTop .btt-label{display:none}#backToTop{padding:4px}}';

  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  var btn = document.createElement('button');
  btn.id = 'backToTop';
  btn.type = 'button';
  btn.setAttribute('aria-label', 'Back to top');
  btn.innerHTML =
    '<span class="btt-arrow" aria-hidden="true">' +
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M12 19V5M5 12l7-7 7 7"/></svg></span>' +
    '<span class="btt-label">Back to top</span>';
  document.body.appendChild(btn);

  function update() {
    var y = window.pageYOffset || document.documentElement.scrollTop || 0;
    btn.classList.toggle('is-visible', y > SHOW_AFTER);
  }
  window.addEventListener('scroll', update, { passive: true });
  update();

  btn.addEventListener('click', function () {
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  });
})();
