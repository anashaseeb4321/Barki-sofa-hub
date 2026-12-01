/* Barki Sofa Hub - floating green WhatsApp button (sits just above the orange "Ask us" helper).
   - Pulses like the helper button.
   - Shows a small bubble with a line that matches the page (corner, U-shape, 3+2, sofa bed, bed, armchair).
   - On product pages the WhatsApp message names the sofa.
   - Clicks are tracked by barki-lead.js (Meta "Contact" + GA "whatsapp_click"), because the link has data-no-form.
   Edit the bubble lines in LINES below. */
(function () {
  if (document.getElementById('bwa-root')) return;

  var WA = '447424333739';

  var LINES = {
    corner:   'Not sure which corner fits? Ask us',
    ushape:   'Big family? We\'ll help you choose',
    sets:     'Want a custom size? Chat with us',
    sofabed:  'Questions about the bed? Ask us',
    bed:      'Need a custom bed size? Ask us',
    armchair: 'Want it to match your sofa? Ask us',
    other:    'Confused? Ask us on WhatsApp'
  };

  var page = (location.pathname.split('/').pop() || 'index.html').toLowerCase();

  function kind() {
    if (/sofa-?bed/.test(page)) return 'sofabed';
    if (/u-shape/.test(page)) return 'ushape';
    if (/armchair|cuddle-chair/.test(page)) return 'armchair';
    if (/bed/.test(page)) return 'bed';
    if (/corner|l-shape|lilly-alaska-sofa|borius-sofa|ambassador-sofa|ashton-l-shape/.test(page)) return 'corner';
    if (/2-3-seater|3-2|4-3-2|fixed-seat|aurelia-chesterfield-sofa|chesterfield-sofa\.html|chesterfield-sofas|fluted-velvet|marilain|ashton-chesterfield|borius-box-arm|lilly-channel-tufted/.test(page)) return 'sets';
    return 'other';
  }

  /* Product name, only on product pages (h1 like "Verona Corner Sofa — Made to Order"). */
  function productName() {
    var og = document.querySelector('meta[property="og:type"]');
    var h1 = document.querySelector('h1');
    if (!h1 || !og || og.getAttribute('content') !== 'product' || page === 'index.html') return '';
    var t = (h1.textContent || '').trim();
    return t.split(/\s[—–-]\s/)[0].trim();
  }

  var k = kind();
  var name = productName();
  var msg = name
    ? 'Hi Barki Sofa Hub, I have a question about the ' + name + '.'
    : 'Hi Barki Sofa Hub, I have a question about your sofas.';
  var href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(msg);

  var css = '' +
    '#bwa-btn{position:fixed;right:21px;bottom:110px;z-index:99999;width:60px;height:60px;border-radius:50%;border:3px solid #fff;' +
    'background:#25D366;color:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 8px 22px rgba(37,211,102,.45);' +
    'animation:bwaBoom 1.8s ease-in-out infinite;text-decoration:none}' +
    '#bwa-btn svg{width:32px;height:32px;position:relative;z-index:1}' +
    '#bwa-btn::before,#bwa-btn::after{content:"";position:absolute;inset:-3px;border-radius:50%;border:3px solid #25D366;animation:bwaRing 1.8s ease-out infinite;pointer-events:none}' +
    '#bwa-btn::after{animation-delay:.9s}' +
    '#bwa-btn:hover{animation-play-state:paused;transform:scale(1.08)}' +
    '@keyframes bwaBoom{0%,100%{transform:scale(1)}50%{transform:scale(1.1)}}' +
    '@keyframes bwaRing{0%{transform:scale(1);opacity:.8}100%{transform:scale(1.8);opacity:0}}' +
    '#bwa-bub{position:fixed;right:94px;bottom:116px;z-index:99999;background:#fff;color:#144E4A;border-radius:14px;' +
    'padding:10px 30px 10px 14px;font:14px Arial,sans-serif;box-shadow:0 6px 20px rgba(0,0,0,.15);max-width:220px;' +
    'display:none;cursor:pointer;line-height:1.35}' +
    '#bwa-bub b{display:block}' +
    '#bwa-bub span{font-size:12px;color:#25a35a}' +
    '#bwa-bub .bwa-x{position:absolute;right:6px;top:4px;border:0;background:none;font-size:18px;color:#888;cursor:pointer;padding:0 4px}' +
    '#bsh-nudge{display:none!important}' +
    '@media (prefers-reduced-motion:reduce){#bwa-btn,#bwa-btn::before,#bwa-btn::after{animation:none}}';

  var st = document.createElement('style');
  st.id = 'bwa-css';
  st.textContent = css;
  document.head.appendChild(st);

  var root = document.createElement('div');
  root.id = 'bwa-root';
  root.innerHTML =
    '<a id="bwa-btn" href="' + href + '" target="_blank" rel="noopener" data-no-form aria-label="Chat with us on WhatsApp">' +
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 004.74 1.21c5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.8 14.03c-.24.68-1.42 1.3-1.95 1.35-.5.05-.97.23-3.27-.68-2.77-1.09-4.52-3.92-4.66-4.1-.13-.18-1.11-1.48-1.11-2.82s.7-2 .95-2.27c.25-.27.54-.34.72-.34l.52.01c.17 0 .39-.06.61.47.24.56.79 1.92.86 2.06.07.14.11.3.02.48-.09.18-.14.3-.27.46-.14.16-.29.36-.41.48-.14.14-.28.29-.12.56.16.27.71 1.17 1.52 1.9 1.05.93 1.93 1.22 2.2 1.36.27.14.43.11.59-.07.16-.18.68-.79.86-1.07.18-.27.36-.23.61-.14.25.09 1.59.75 1.86.89.27.14.45.2.52.32.07.11.07.66-.17 1.35z"/></svg>' +
    '</a>' +
    '<div id="bwa-bub" role="button" tabindex="0"><button class="bwa-x" aria-label="Close">×</button>' +
      '<b>' + LINES[k] + '</b><span>Tap to chat on WhatsApp</span></div>';
  document.body.appendChild(root);

  var btn = document.getElementById('bwa-btn');
  var bub = document.getElementById('bwa-bub');
  var closed = false;

  bub.addEventListener('click', function (e) {
    if (e.target.className === 'bwa-x') { e.stopPropagation(); closed = true; bub.style.display = 'none'; return; }
    btn.click();
  });

  var isPhone = window.matchMedia && window.matchMedia('(max-width: 600px)').matches;
  setTimeout(function () {
    if (closed) return;
    bub.style.display = 'block';
    if (isPhone) setTimeout(function () { bub.style.display = 'none'; }, 7000);
  }, 3000);

  /* Stay above the orange helper and the site's sticky bottom bars (same rule the helper uses). */
  function lift() {
    var h = 0;
    document.querySelectorAll('.pbar,.stickybar,.cookiebar').forEach(function (el) {
      var cs = getComputedStyle(el);
      if (cs.display === 'none' || cs.visibility === 'hidden') return;
      var r = el.getBoundingClientRect();
      if (r.height > 0 && r.top < window.innerHeight && r.bottom > window.innerHeight - 40) h = Math.max(h, window.innerHeight - r.top);
    });
    btn.style.bottom = (110 + h) + 'px';
    bub.style.bottom = (116 + h) + 'px';
    /* Hide the button while the helper chat is open. */
    var panel = document.getElementById('bsh-panel');
    var open = panel && panel.classList.contains('open');
    btn.style.display = open ? 'none' : 'flex';
    if (open) bub.style.display = 'none';
  }
  lift();
  window.addEventListener('scroll', lift, { passive: true });
  window.addEventListener('resize', lift);
  setInterval(lift, 1000);
})();
