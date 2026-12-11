/* Barki Sofa Hub - Christmas offer: £50 off every item until the end of 25 Dec 2026 (UK time).
   Loaded by barki-lead.js on every page.
   - Turns the thin strip at the top of every page into the Christmas offer bar.
   - Shows every price with the old price crossed out and the Christmas price next to it.
   - The order form total and its WhatsApp message take off £50 per item (that part is in barki-lead.js).
   - From 26 Dec this file does nothing, so normal prices come back by themselves.
   To change the offer, edit OFF and END below (END is the first moment the offer is OVER). */
(function () {
  var OFF = 50;
  var END = Date.UTC(2026, 11, 26, 0, 0, 0); // 26 Dec 2026 00:00 UK time (UK is on GMT in December)
  if (Date.now() >= END) return;
  if (window.__barkiXmas) return;
  window.__barkiXmas = true;

  function gbp(n) { return '£' + Number(n).toLocaleString('en-GB'); }

  /* ---------- styles ---------- */
  var css = document.createElement('style');
  css.textContent =
    '.topbar.bx-bar{background:#7A1F1F !important;color:#FFF6E8 !important;font-weight:600;letter-spacing:.02em}' +
    '.topbar.bx-bar b{color:#F3D58A}' +
    '.topbar.bx-bar .bx-long{display:inline}.topbar.bx-bar .bx-short{display:none}' +
    '@media(max-width:640px){.topbar.bx-bar .bx-long{display:none}.topbar.bx-bar .bx-short{display:inline}}' +
    '.bx-was{text-decoration:line-through;opacity:.55;font-weight:inherit;margin-right:.35em;font-size:.82em}' +
    '.bx-now{color:#A3262A;font-weight:700}' +
    '.bx-tag{display:inline-block;background:#7A1F1F;color:#FFF6E8;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;' +
    'font-size:12px;font-weight:700;letter-spacing:.02em;border-radius:999px;padding:3px 10px;margin:6px 0 2px;line-height:1.4}' +
    '.price .bx-tag{display:table;margin-top:8px}';
  document.head.appendChild(css);

  /* ---------- 1. Top bar ---------- */
  function bar() {
    var t = document.querySelector('.topbar');
    if (!t || t.classList.contains('bx-bar')) return;
    t.classList.add('bx-bar');
    t.style.cursor = 'pointer';
    t.setAttribute('role', 'link');
    t.setAttribute('title', 'See all Christmas prices');
    t.addEventListener('click', function () { location.href = 'christmas-sofa-offer.html'; });
    t.innerHTML =
      '<span class="bx-long">🎄 <b>Christmas offer: £' + OFF + ' off every item</b> until 25 Dec &nbsp;•&nbsp; Free delivery &nbsp;•&nbsp; <u>See all Christmas prices</u></span>' +
      '<span class="bx-short">🎄 <b>£' + OFF + ' off every item</b> until 25 Dec · <u>See prices</u></span>';
  }

  /* ---------- 2. Prices ---------- */
  var SEL = [
    '.price',            // main price on product pages
    '.cp',               // product cards on category pages
    '.hs__price',        // homepage best sellers
    '.pcard__price',     // homepage product grid
    '.adpick__price',    // featured pick
    '.d-price',          // homepage quick-view price
    '.d-addon__price',   // homepage quick-view add-ons
    '.fx-tag > span',    // "Best for big families" tags
    '.fx-fav__b > span'  // favourites row
  ].join(',');
  var RE = /£\s?(\d{1,3}(?:,\d{3})*|\d+)/;

  function mark(el) {
    if (!el || el.nodeType !== 1 || el.getAttribute('data-bx')) return;
    if (el.closest('.qz-overlay')) return; // the order form handles its own total
    var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null, false), node;
    while ((node = walker.nextNode())) {
      if (node.parentNode && node.parentNode.closest && node.parentNode.closest('.bx-was,.bx-now,.bx-tag')) continue;
      var m = RE.exec(node.nodeValue);
      if (!m) continue;
      var val = parseInt(m[1].replace(/,/g, ''), 10);
      if (!(val > OFF)) return;
      el.setAttribute('data-bx', '1');
      var before = node.nodeValue.slice(0, m.index), after = node.nodeValue.slice(m.index + m[0].length);
      var frag = document.createDocumentFragment();
      if (before) frag.appendChild(document.createTextNode(before));
      var was = document.createElement('s'); was.className = 'bx-was'; was.textContent = gbp(val);
      var now = document.createElement('span'); now.className = 'bx-now'; now.textContent = gbp(val - OFF);
      frag.appendChild(was); frag.appendChild(now);
      if (after) frag.appendChild(document.createTextNode(after));
      node.parentNode.replaceChild(frag, node);
      if (el.classList.contains('price')) {
        var tag = document.createElement('span'); tag.className = 'bx-tag';
        tag.textContent = '🎄 Christmas price: £' + OFF + ' off until 25 Dec';
        el.appendChild(tag);
      }
      return;
    }
  }

  function scan(root) {
    try {
      if (root.matches && root.matches(SEL)) mark(root);
      var list = (root.querySelectorAll ? root.querySelectorAll(SEL) : []);
      for (var i = 0; i < list.length; i++) mark(list[i]);
    } catch (e) { /* never break the page */ }
  }

  function start() {
    bar();
    scan(document);
    /* Prices drawn later by the page (homepage grid, quick view) get marked as they appear. */
    try {
      var mo = new MutationObserver(function (muts) {
        for (var i = 0; i < muts.length; i++) {
          var t = muts[i].target;
          if (t && t.nodeType === 1 && t.getAttribute('data-bx') && muts[i].type === 'childList') {
            /* the page rewrote a price we had marked (e.g. quick view opened on another sofa) */
            if (!t.querySelector('.bx-now')) { t.removeAttribute('data-bx'); mark(t); }
          }
          var added = muts[i].addedNodes;
          for (var j = 0; j < added.length; j++) if (added[j].nodeType === 1) scan(added[j]);
          if (t && t.nodeType === 1 && t.matches && t.matches(SEL)) mark(t);
        }
      });
      mo.observe(document.body, { childList: true, subtree: true });
    } catch (e) { /* older browsers: static prices are still marked */ }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
