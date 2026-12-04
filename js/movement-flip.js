// Movement Is Medicine: each photo has a second photo (data-flip-src).
// Hover previews it with a quick crossfade; a click or tap keeps it until clicked again.
(function () {
  var CSS =
    '.mm-card{cursor:pointer;-webkit-tap-highlight-color:transparent}' +
    '.mm-stack{position:relative;width:100%;height:100%}' +
    '.mm-stack img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;transition:opacity .2s ease-out,transform .35s ease-out}' +
    '.mm-stack .mm-back{opacity:0}' +
    '@media(hover:hover){.mm-card:not(.no-hover):hover .mm-back{opacity:1}.mm-card:hover .mm-stack img{transform:scale(1.03)}}' +
    '.mm-card.is-locked .mm-back{opacity:1}' +
    '.mm-card:focus-visible{outline:3px solid var(--accent);outline-offset:4px}' +
    '@media(prefers-reduced-motion:reduce){.mm-stack img{transition:none}}';

  function init() {
    var imgs = document.querySelectorAll('.angular-scroll-item img[data-flip-src]');
    if (!imgs.length) return;
    var style = document.createElement('style');
    style.textContent = CSS;
    document.head.appendChild(style);

    imgs.forEach(function (img) {
      var item = img.closest('.angular-scroll-item');
      var back = document.createElement('img');
      back.src = img.getAttribute('data-flip-src');
      back.alt = img.getAttribute('data-flip-alt') || '';
      back.setAttribute('width', img.getAttribute('width'));
      back.setAttribute('height', img.getAttribute('height'));
      if (img.getAttribute('data-flip-srcset')) { back.srcset = img.getAttribute('data-flip-srcset'); back.sizes = img.sizes; }
      back.loading = 'lazy';
      back.decoding = 'async';
      back.className = 'mm-back';

      var stack = document.createElement('div');
      stack.className = 'mm-stack';
      img.classList.add('mm-front');
      img.parentNode.insertBefore(stack, img);
      stack.appendChild(img);
      stack.appendChild(back);

      item.classList.add('mm-card');
      item.setAttribute('tabindex', '0');
      item.setAttribute('role', 'button');
      item.setAttribute('aria-pressed', 'false');
      item.setAttribute('aria-label', 'Show another photo: ' + back.alt);

      function toggle() {
        var locked = item.classList.toggle('is-locked');
        item.setAttribute('aria-pressed', locked ? 'true' : 'false');
        if (!locked) item.classList.add('no-hover');
      }
      item.addEventListener('click', toggle);
      item.addEventListener('mouseleave', function () { item.classList.remove('no-hover'); });
      item.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
      });
    });
  }

  // Not needed for first paint: build the cards when the browser is idle
  function later() { (window.requestIdleCallback || function (f) { setTimeout(f, 200); })(init, { timeout: 2000 }); }
  if (document.readyState === 'complete') later();
  else window.addEventListener('load', later);
})();
