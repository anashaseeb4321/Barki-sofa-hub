/* Barki Sofa Hub - Meta Pixel + WhatsApp order form + Lead tracking.
   One file, loaded on every page (added by add-analytics.py).

   1. The Meta Pixel only loads after the visitor clicks "Accept" on the cookie bar (UK cookie rules).
   2. Every WhatsApp button opens the short order form first (sofa, colour, sizes).
      Pages listed in NO_FORM_PAGES skip the form and go straight to WhatsApp.
      A single link can also skip it by adding data-no-form to the <a> tag.
   Form: sofa (pre-picked on sofa pages) and size are one tap each; fabric & colour and matching extras are optional
   (pick from our 8 fabrics / type your own / not sure). window.openQualify(name, {fabric, colour}) can pre-select a colour.
   3. When the form is sent: "Lead" goes to Meta, "generate_lead" goes to Google Analytics,
      then WhatsApp opens with the customer's answers already typed in.
   Leads from people who arrived from a Meta ad end with "(Meta ad)" in the WhatsApp message.
   4. A "skip" link in the form goes straight to WhatsApp with a short message.
      GA4 "whatsapp_click" is sent only when WhatsApp actually opens: method = form, skip or direct. */
(function () {
  'use strict';
  var PIXEL_ID = '1000251226315100';
  var WA_NUMBER = '447424333739';
  var NO_FORM_PAGES = ['returns.html', 'terms.html', 'privacy.html'];

  function hasConsent() {
    try { return localStorage.getItem('bsh_consent') === 'granted'; } catch (e) { return false; }
  }
  function pageName() {
    var p = location.pathname.split('/').pop();
    return p || 'index.html';
  }

  /* ---------- 1. Meta Pixel, only after consent ---------- */
  var pixelOn = false;
  function loadPixel() {
    if (pixelOn || !hasConsent()) return;
    pixelOn = true;
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = [];
      t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', PIXEL_ID);
    window.fbq('track', 'PageView');
  }
  function metaEvent(name, params, options) {
    if (!pixelOn || typeof window.fbq !== 'function') return;
    try { window.fbq('track', name, params || {}, options || {}); } catch (e) {}
  }
  function gaEvent(name, params) {
    if (typeof window.gtag !== 'function') return;
    try { params.page_path = location.pathname; window.gtag('event', name, params); } catch (e) {}
  }

  /* Did this visit start from a Meta ad? (Meta adds ?fbclid=..., or use utm_source=meta in the ad link.) */
  var landedFromAd = /[?&](fbclid=|utm_source=(meta|facebook|fb|instagram|ig)(&|$))/i.test(location.search);
  /* Which ad set they came from (utm_content in the ad link: corner, 3-2, u-shape, sofa-beds) */
  var adLabel = (function () {
    var m = location.search.match(/[?&]utm_content=([^&#]+)/i);
    try { return m ? decodeURIComponent(m[1]).replace(/[^\w-]/g, '').slice(0, 24) : ''; } catch (e) { return ''; }
  })();
  function rememberAd() {
    if (landedFromAd && hasConsent()) { try { sessionStorage.setItem('bsh_src', 'meta'); if (adLabel) sessionStorage.setItem('bsh_ad', adLabel); } catch (e) {} }
  }
  function adName() {
    if (landedFromAd) return adLabel;
    if (!hasConsent()) return '';
    try { return sessionStorage.getItem('bsh_ad') || ''; } catch (e) { return ''; }
  }
  function adTag() { if (!cameFromAd()) return ''; var n = adName(); return ' (Meta ad' + (n ? ': ' + n : '') + ')'; }
  function cameFromAd() {
    if (landedFromAd) return true;
    if (!hasConsent()) return false;
    try { return sessionStorage.getItem('bsh_src') === 'meta'; } catch (e) { return false; }
  }

  loadPixel();
  rememberAd();
  // The cookie bar's own script saves the choice first; this runs just after it.
  document.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('#ckYes')) { loadPixel(); rememberAd(); }
  });

  /* ---------- 2. The order form ---------- */
  var FORM_CSS = "html.qz-is-open #bwa-btn,html.qz-is-open #bwa-bub,html.qz-is-open #bsh-btn,html.qz-is-open #bsh-nudge,html.qz-is-open #bsh-panel{display:none!important}\n.qz-overlay{display:none;position:fixed;inset:0;z-index:10000;background:rgba(15,58,54,.55);backdrop-filter:blur(3px);align-items:center;justify-content:center;padding:20px}\n.qz-overlay.open{display:flex}\n.qz-modal{background:var(--white);width:100%;max-width:440px;max-height:92vh;overflow-y:auto;border-radius:var(--radius);box-shadow:0 30px 60px -20px rgba(15,58,54,.5);position:relative;animation:qzPop .22s ease}\n@keyframes qzPop{from{opacity:0;transform:translateY(10px) scale(.98)}to{opacity:1;transform:none}}\n.qz-header{padding:24px 28px 16px;border-bottom:1px solid #ECE6DA;position:sticky;top:0;background:var(--white);border-radius:var(--radius) var(--radius) 0 0}\n.qz-eyebrow{font-family:var(--sans);font-size:11px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--gold);margin-bottom:8px}\n.qz-title{font-family:var(--serif);font-size:23px;font-weight:600;color:var(--ink);line-height:1.2;margin:0}\n.qz-sub{font-family:var(--sans);font-size:13px;color:var(--muted);margin-top:6px;line-height:1.45}\n.qz-close{position:absolute;top:18px;right:20px;background:none;border:none;font-size:26px;line-height:1;color:var(--muted);cursor:pointer;padding:2px 6px}\n.qz-close:hover{color:var(--ink)}\n.qz-body{padding:20px 28px 8px;font-family:var(--sans)}\n.qz-q{margin-bottom:22px}\n.qz-q-label{font-size:14px;font-weight:700;color:var(--ink);margin-bottom:10px;display:block}\n.qz-q-label .qz-num{display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;border-radius:50%;background:var(--cream-2);color:var(--teal);font-size:12px;font-weight:800;margin-right:8px}\n.qz-opts{display:flex;flex-direction:column;gap:8px}\n.qz-opt{display:flex;align-items:center;gap:10px;padding:11px 14px;border:1.5px solid #E4DECF;border-radius:var(--radius-sm);cursor:pointer;font-size:14px;color:var(--ink);transition:border-color .15s,background .15s;user-select:none}\n.qz-opt:hover{border-color:var(--gold-soft)}\n.qz-opt.selected{border-color:var(--gold);background:rgba(190,154,92,.08)}\n.qz-opt .qz-dot{width:16px;height:16px;border-radius:50%;border:2px solid #D6CFBE;flex-shrink:0;position:relative;transition:border-color .15s}\n.qz-opt.selected .qz-dot{border-color:var(--gold)}\n.qz-opt.selected .qz-dot::after{content:'';position:absolute;inset:3px;border-radius:50%;background:var(--gold)}\n.qz-reveal{display:none;margin-top:10px}\n.qz-reveal.show{display:block}\n.qz-input,.qz-select{width:100%;padding:11px 13px;border:1.5px solid #E4DECF;border-radius:var(--radius-sm);font-family:var(--sans);font-size:14px;color:var(--ink);background:var(--white)}\n.qz-input:focus,.qz-select:focus{outline:none;border-color:var(--gold)}\n.qz-footer{padding:8px 28px 26px;font-family:var(--sans)}\n.qz-submit{width:100%;padding:14px;border:none;border-radius:var(--radius-sm);background:#25D366;color:#0B3D24;font-family:var(--sans);font-size:15px;font-weight:800;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:9px;transition:opacity .15s}\n.qz-submit svg{width:18px;height:18px}\n.qz-submit:disabled{background:var(--cream-2);color:#A79E88;cursor:not-allowed}\n.qz-opt-tag{font-size:11px;font-weight:600;color:var(--muted);background:var(--cream-2);border-radius:20px;padding:2px 8px;margin-left:6px;vertical-align:middle}\n.qz-hint{font-size:12px;color:var(--muted);text-align:center;margin-top:10px;line-height:1.4}\n@media (max-width:480px){.qz-header,.qz-body,.qz-footer{padding-left:20px;padding-right:20px}.qz-title{font-size:21px}}\n.qz-mini{font-size:12px;font-weight:700;color:var(--muted);margin:2px 0 8px}\n.qz-mini span{color:var(--ink)}\n.qz-fabs{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px}\n.qz-fab{border:1.5px solid #E4DECF;background:var(--white);border-radius:999px;padding:6px 12px;font-family:var(--sans);font-size:13px;font-weight:700;color:var(--ink);cursor:pointer}\n.qz-fab.selected{border-color:var(--gold);background:rgba(190,154,92,.12)}\n.qz-chips{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:10px}\n.qz-chip{border:1.5px solid #E4DECF;background:var(--white);border-radius:10px;padding:3px 3px 5px;cursor:pointer;text-align:left;font-family:var(--sans);color:var(--ink)}\n.qz-chip i{display:block;aspect-ratio:3/2;border-radius:7px;background-repeat:no-repeat}\n.qz-chip b{display:block;font-size:11px;line-height:1.2;margin:4px 2px 0;font-weight:700}\n.qz-chip small{display:block;font-size:10px;color:var(--muted);margin:0 2px}\n.qz-chip.selected{border-color:var(--gold);box-shadow:0 0 0 2px var(--gold)}\n.qz-all{display:inline-block;font-size:12.5px;font-weight:700;color:var(--teal);text-decoration:underline;text-underline-offset:2px;margin:2px 0 4px}\n@media (max-width:380px){.qz-chips{grid-template-columns:repeat(3,1fr)}}\n.qz-xtras{display:flex;flex-direction:column;gap:8px}\n.qz-xtra{display:flex;align-items:center;gap:12px;padding:8px 12px 8px 8px;border:1.5px solid #E4DECF;border-radius:var(--radius-sm);cursor:pointer;background:var(--white);font-family:var(--sans);text-align:left;width:100%;color:var(--ink)}\n.qz-xtra img{width:48px;height:36px;object-fit:cover;border-radius:6px;flex:none;background:var(--cream-2)}\n.qz-xtra span{flex:1;font-size:14px;font-weight:600}\n.qz-xtra b{font-size:14px;color:var(--gold);white-space:nowrap}\n.qz-xtra i{width:20px;height:20px;border-radius:5px;border:2px solid #D6CFBE;flex:none;position:relative;font-style:normal}\n.qz-xtra.selected{border-color:var(--gold);background:rgba(190,154,92,.08)}\n.qz-xtra--svc{padding-left:14px}\n.qz-bedrow{flex:1;display:flex;align-items:baseline;justify-content:space-between;gap:12px}\n.qz-bedrow b{font-weight:800;color:var(--ink);white-space:nowrap}\n.qz-tag{display:block;font-style:normal;font-size:10px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:var(--gold);margin-bottom:2px}\n.qz-xtra span small{display:block;font-size:12px;font-weight:500;color:var(--muted);margin-top:3px;line-height:1.35}\n.qz-xtra.selected i{background:var(--gold);border-color:var(--gold)}\n.qz-xtra.selected i::after{content:\"\";position:absolute;left:5px;top:1px;width:5px;height:10px;border:solid #fff;border-width:0 2px 2px 0;transform:rotate(45deg)}\n.qz-total{display:flex;justify-content:space-between;align-items:baseline;gap:10px;margin-top:10px;padding:10px 12px;border-radius:var(--radius-sm);background:rgba(190,154,92,.1);font-family:var(--sans);font-size:13px;color:var(--muted)}\n.qz-total b{font-family:var(--serif);font-size:20px;color:var(--ink)}\n.qz-header{z-index:3}\n.qz-footer{position:sticky;bottom:0;z-index:3;background:var(--white);border-top:1px solid #ECE6DA;padding-top:12px;padding-bottom:14px;border-radius:0 0 var(--radius) var(--radius)}\n.qz-footer .qz-total{margin:0 0 10px;padding:8px 12px}\n.qz-footer .qz-total b{font-size:18px}\n.qz-hint{margin-top:8px}\n.qz-more{display:flex;align-items:center;width:100%;gap:0;background:none;border:1.5px dashed #D6CFBE;border-radius:var(--radius-sm);padding:12px 14px;font-family:var(--sans);font-size:14px;font-weight:700;color:var(--ink);cursor:pointer;text-align:left}\n.qz-more .qz-num{display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;border-radius:50%;background:var(--cream-2);color:var(--teal);font-size:12px;font-weight:800;margin-right:8px}\n.qz-more em{margin-left:auto;font-style:normal;font-size:20px;line-height:1;color:var(--gold)}\n.qz-more[aria-expanded=\"true\"]{border-style:solid;margin-bottom:10px}\n.qz-more[aria-expanded=\"true\"] em{transform:rotate(45deg)}\n.qz-q.qz-miss .qz-q-label{color:#B03A2E}\n.qz-q.qz-miss .qz-q-label::after{content:'Please choose one';display:block;font-size:12px;font-weight:700;color:#B03A2E;margin-top:4px}\n.qz-q.qz-miss .qz-opt{border-color:#E8B4AC}\n.qz-submit.qz-wait{opacity:.75}\n.qz-skip{display:inline-block;margin-top:10px;font-family:var(--sans);font-size:13px;font-weight:700;color:var(--teal);text-decoration:underline;text-underline-offset:2px}\n.qz-skip:hover{color:var(--ink)}\n.qz-two{display:grid;grid-template-columns:1fr 1fr;gap:8px}\n@media (max-width:380px){.qz-two{grid-template-columns:1fr}}\n.qz-q.qz-miss[data-q=\"contact\"] .qz-q-label::after{content:'Please add your name and postcode'}\n.qz-q.qz-miss[data-q=\"contact\"] .qz-input{border-color:#E8B4AC}";
  var FORM_HTML = "<div class=\"qz-overlay\" id=\"qzOverlay\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"qzTitle\">\n  <div class=\"qz-modal\">\n    <div class=\"qz-header\">\n      <button class=\"qz-close\" id=\"qzClose\" aria-label=\"Close\">&times;</button>\n      <div class=\"qz-eyebrow\">Takes about 30 seconds</div>\n      <h3 class=\"qz-title\" id=\"qzTitle\">Tell us what you need</h3>\n      <p class=\"qz-sub\">Tap your answers and WhatsApp opens with everything ready. No payment now.</p>\n      <a href=\"#\" class=\"qz-skip\" id=\"qzSkip\">Just a quick question? Skip this and chat on WhatsApp &rarr;</a>\n    </div>\n    <div class=\"qz-body\">\n      <div class=\"qz-q qz-req\" data-q=\"sofa\">\n        <span class=\"qz-q-label\"><span class=\"qz-num\">1</span>Which piece are you interested in?</span>\n        <div class=\"qz-opts\">\n          <div class=\"qz-opt\" id=\"qzSameOpt\" data-val=\"same\"><span class=\"qz-dot\"></span><span>Yes — <b id=\"qzSofaName\">this sofa</b></span></div>\n          <div class=\"qz-opt\" data-val=\"other\"><span class=\"qz-dot\"></span><span>Something different</span></div>\n        </div>\n        <div class=\"qz-reveal\" id=\"qzSofaReveal\">\n          <select class=\"qz-select\" id=\"qzSofaSelect\" aria-label=\"Which piece are you interested in?\">\n            <option value=\"\">Choose what you'd like...</option>\n            <option>U-Shape Sofa</option>\n            <option>Bishop Mini U-Shape Sofa</option>\n            <option>Lilly Corner Sofa</option>\n            <option>Ashton Corner Sofa</option>\n            <option>Lilly 2+3 Seater Sofa</option>\n            <option>Lilly U-Shape Sofa</option>\n            <option>Lilly L-Shape Sofa</option>\n            <option>Chesterfield 3+2 Sofa</option>\n            <option>Chesterfield 4+3+2 Sofa Set</option>\n            <option>Ashton Sofa</option>\n            <option>Harrison Corner Sofa</option>\n            <option>Harrison 2+3 Seater Sofa</option>\n            <option>Olympia Corner Sofa</option>\n            <option>Verona Corner Sofa</option>\n            <option>Olympia 2+3 Seater Sofa</option>\n            <option>Lilly Fixed Seat Sofa</option>\n            <option>Lilly Chaise</option>\n            <option>Borius Sofa</option>\n            <option>Madrid Sofa</option>\n            <option>Ashton Scatter Back Sofa</option>\n            <option>Lilly Alaska Sofa</option>\n            <option>Aurelia Chesterfield Sofa</option>\n            <option>Lilly 3 Seater on its own</option>\n            <option>Borius 2 Seater with Footstool</option>\n            <option>Chesterfield Corner Sofa Bed</option>\n            <option>Chesterfield Chaise Sofa Bed</option>\n            <option>Chesterfield 3+2 Sofa Bed Set</option>\n            <option>Chesterfield 3 Seater Pull-Out Sofa Bed</option>\n            <option>Chesterfield Sofa Bed</option>\n            \n            \n            \n            <option>Ashwin Armchair</option>\n            <option>Lilly Armchair</option>\n            <option>Verona Armchair</option>\n            <option>Madrid Armchair</option>\n            <option>Olympia Chesterfield Armchair</option>\n            <option>Ashton Armchair</option>\n            <option>Lilly Fluted Bed</option>\n            <option>Lilly Arched Bed</option>\n            <option>Chesterfield Bed</option>\n            <option>Ashton Bed</option>\n            <option>Sunburst Bed</option>\n            <option>Aurelia Bed</option>\n            <option>Ambassador Bed</option>\n            <option>Not sure — need a recommendation</option>\n          </select>\n        </div>\n      </div>\n      <div class=\"qz-q qz-req\" data-q=\"size\">\n        <span class=\"qz-q-label\"><span class=\"qz-num\">2</span>Which measurements do you need?</span>\n        <div class=\"qz-opts\">\n          <div class=\"qz-opt\" data-val=\"standard\"><span class=\"qz-dot\"></span><span>Your standard sizes (please share them)</span></div>\n          <div class=\"qz-opt\" data-val=\"custom\"><span class=\"qz-dot\"></span><span>Custom sizes to fit my room</span></div>\n        </div>\n        <div class=\"qz-reveal\" id=\"qzSizeReveal\">\n          <input class=\"qz-input\" id=\"qzSizeInput\" type=\"text\" aria-label=\"Your room space or the size you need (optional)\" placeholder=\"Optional: your room space or required size...\">\n        </div>\n      </div>\n      <div class=\"qz-q\" data-q=\"colour\">\n        <button type=\"button\" class=\"qz-more\" id=\"qzFabToggle\" aria-expanded=\"false\"><span class=\"qz-num\">3</span>Choose fabric &amp; colour <span class=\"qz-opt-tag\">optional</span><em>+</em></button>\n        <div class=\"qz-fabwrap\" id=\"qzFabWrap\" hidden>\n        <div class=\"qz-opts\">\n          <div class=\"qz-opt\" data-val=\"pick\"><span class=\"qz-dot\"></span><span>Choose from our fabrics &amp; colours</span></div>\n          <div class=\"qz-opt\" data-val=\"have\"><span class=\"qz-dot\"></span><span>I'll type my own colour or fabric</span></div>\n          <div class=\"qz-opt\" data-val=\"show\"><span class=\"qz-dot\"></span><span>Not sure yet — show me the options</span></div>\n        </div>\n        <div class=\"qz-reveal\" id=\"qzPickReveal\">\n          <div class=\"qz-mini\">1. Tap a fabric</div>\n          <div class=\"qz-fabs\" id=\"qzFabs\"></div>\n          <div class=\"qz-mini\" id=\"qzChipsLabel\" hidden>2. Tap a colour <span id=\"qzChipsName\"></span></div>\n          <div class=\"qz-chips\" id=\"qzChips\"></div>\n          <a class=\"qz-all\" href=\"fabrics-and-colours.html\" target=\"_blank\" rel=\"noopener\">See all fabrics &amp; colours in full ↗</a>\n        </div>\n        <div class=\"qz-reveal\" id=\"qzColourReveal\">\n          <input class=\"qz-input\" id=\"qzColourInput\" type=\"text\" aria-label=\"Fabric and colour you would like (optional)\" placeholder=\"e.g. grey plush velvet, beige chenille...\">\n        </div>\n        </div>\n      </div>\n      <div class=\"qz-q\" data-q=\"extras\">\n        <span class=\"qz-q-label\"><span class=\"qz-num\">4</span>Add matching extras? <span class=\"qz-opt-tag\">optional</span></span>\n        <div class=\"qz-xtras\" id=\"qzXtras\"></div>\n      </div>\n      <div class=\"qz-q\" data-q=\"bedsize\" id=\"qzBedQ\" hidden>\n        <span class=\"qz-q-label\"><span class=\"qz-num\">5</span>Which bed size?</span>\n        <div class=\"qz-opts\" id=\"qzBedOpts\"></div>\n      </div>\n      <div class=\"qz-q\" data-q=\"assembly\" hidden>\n        <span class=\"qz-q-label\"><span class=\"qz-num\" id=\"qzAsmNum\">5</span>Want it assembled? <span class=\"qz-opt-tag\">optional</span></span>\n        <div class=\"qz-xtras\" id=\"qzAsm\"></div>\n      </div>\n      <div class=\"qz-q\" data-q=\"contact\">\n        <span class=\"qz-q-label\">Your name &amp; postcode <span class=\"qz-opt-tag\">optional</span></span>\n        <div class=\"qz-two\">\n          <input class=\"qz-input\" id=\"qzName\" type=\"text\" autocomplete=\"name\" aria-label=\"Your name\" placeholder=\"Your name\">\n          <input class=\"qz-input\" id=\"qzPostcode\" type=\"text\" autocomplete=\"postal-code\" aria-label=\"Your postcode\" placeholder=\"Postcode\" style=\"text-transform:uppercase\">\n        </div>\n      </div>\n    </div>\n    <div class=\"qz-footer\">\n      <div class=\"qz-total\" id=\"qzTotal\" hidden></div>\n      <button class=\"qz-submit\" id=\"qzSubmit\">\n        <svg viewBox=\"0 0 24 24\" fill=\"currentColor\"><path d=\"M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z\"/><path d=\"M12 0C5.373 0 0 5.373 0 12c0 2.125.556 4.118 1.528 5.845L.057 23.25a.75.75 0 00.927.928l5.432-1.465A11.946 11.946 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.925 0-3.734-.504-5.303-1.385l-.38-.221-3.924 1.059 1.078-3.817-.247-.396A9.955 9.955 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z\"/></svg>\n        Continue to WhatsApp\n      </button>\n      <p class=\"qz-hint\" id=\"qzHint\">Free delivery &amp; assembly · Pay when you're happy</p>\n    </div>\n  </div>\n</div>";

  /* Fabrics & colours (same list as fabrics-and-colours.html). Swatch strips: images/fabrics/<s>.jpg */
  var FABRICS = [{"s":"naple","n":"Naples","c":[["NP-01","Cream"],["NP-02","Mink"],["NP-03","Brown"],["NP-04","Seal Silver"],["NP-05","Silver"],["NP-06","Charcoal"],["NP-07","Teal"],["NP-08","Blue"],["NP-09","Purple"],["NP-10","Black"]]},{"s":"jumbo-cord","n":"Jumbo Cord","c":[["JC-01","Chocolate"],["JC-02","Seal"],["JC-03","Mink"],["JC-04","Black"],["JC-05","Camel"],["JC-06","Beige"],["JC-07","Cream"],["JC-08","Grey"]]},{"s":"chenille","n":"Chenille","c":[["CH-01","Cream"],["CH-02","Mink"],["CH-03","Chocolate"],["CH-04","Silver"],["CH-05","Charcoal"],["CH-06","Duck Egg"],["CH-07","Teal"],["CH-08","Purple"],["CH-09","Burgundy"],["CH-10","Red"]]},{"s":"crush-velvet","n":"Crush Velvet","c":[["CV-01","White"],["CV-02","Silver"],["CV-03","Grey"],["CV-04","Cream"],["CV-05","Champagne"],["CV-06","Gold"],["CV-07","Mink"],["CV-08","Brown"],["CV-09","Teal"],["CV-10","Denim Blue"],["CV-11","Red"],["CV-12","Black"],["CV-13","Burgundy"]]},{"s":"kensington","n":"Kensington","c":[["KN-01","Champagne"],["KN-02","Beige"],["KN-03","Taupe"],["KN-04","Brown"],["KN-05","Chocolate"],["KN-06","Oatmeal"],["KN-07","Silver"],["KN-08","Charcoal"],["KN-09","Black"],["KN-10","Blush"],["KN-11","Wine"],["KN-12","Duck Egg"],["KN-13","Blue"],["KN-14","Mustard"],["KN-15","Teal"]]},{"s":"plush","n":"Plush","c":[["PL-01","Steel"],["PL-02","Silver"],["PL-03","Charcoal"],["PL-04","Black"],["PL-05","Mustard"],["PL-06","Sky Blue"],["PL-07","Sand"],["PL-08","Teal"],["PL-09","Royal Blue"],["PL-10","Wine"],["PL-11","Ivory"],["PL-12","Blush"],["PL-13","Ice Grey"],["PL-14","Stone"],["PL-15","Mink"],["PL-16","Mocha"],["PL-17","Forest"]]},{"s":"velour","n":"Velour","c":[["VL-01","White"],["VL-02","Champagne"],["VL-03","Taupe"],["VL-04","Camel"],["VL-05","Silver"],["VL-06","Sage"],["VL-07","Mocha"],["VL-08","Black"],["VL-09","Teal"],["VL-10","Aubergine"],["VL-11","Charcoal"]]},{"s":"boucle","n":"Bouclé","c":[["BC-01","Charcoal"],["BC-02","Sky Grey"],["BC-03","Ivory"],["BC-04","Oatmeal"],["BC-05","Mushroom"],["BC-06","Mocha"],["BC-07","Ochre"],["BC-08","Blush"],["BC-09","Denim"]]}];
  var FAB_BY = {}; FABRICS.forEach(function (f) { FAB_BY[f.s] = f; });
  function swStyle(f, i) {
    var n = f.c.length, pos = n > 1 ? (i / (n - 1) * 100) : 0;
    return 'background-image:url(images/fabrics/' + f.s + '.jpg);background-size:' + (n * 100) + '% 100%;background-position:' + pos + '% 0';
  }

  /* Sofa prices for the order form total (same as the website). Footstool and coffee table prices can differ per sofa. */
  var SOFA_PRICES = {"Chesterfield 3 Seater Pull-Out Sofa Bed":{"p":1049},"Chesterfield 3+2 Sofa Bed Set":{"p":1049},"Chesterfield Corner Sofa Bed":{"p":1049},"Chesterfield Chaise Sofa Bed":{"p":1049},"Chesterfield Sofa Bed":{"p":1049},"U-Shape Sofa":{"p":649},"Bishop Mini U-Shape Sofa":{"p":649},"Lilly Corner Sofa":{"p":699},"Ashton Corner Sofa":{"p":749},"Lilly 2+3 Seater Sofa":{"p":799},"Lilly U-Shape Sofa":{"p":849},"Lilly L-Shape Sofa":{"p":649},"Chesterfield 3+2 Sofa":{"p":999},"Chesterfield 4+3+2 Sofa Set":{"p":1749},"Ashton Sofa":{"p":799},"Harrison Corner Sofa":{"p":699},"Harrison 2+3 Seater Sofa":{"p":699},"Olympia Corner Sofa":{"p":699},"Verona Corner Sofa":{"p":699},"Olympia 2+3 Seater Sofa":{"p":699},"Lilly Fixed Seat Sofa":{"p":999},"Lilly Chaise":{"p":729},"Borius Sofa":{"p":949},"Borius Corner Sofa":{"p":949},"Square Glass-Top Coffee Table":{"p":199},"Chesterfield Glass-Top Coffee Table":{"p":249},"Round Ottoman Coffee Table":{"p":299},"Footstool":{"p":119},"Fixed Seat Stool":{"p":99},"Madrid Sofa":{"p":999},"Ashton Scatter Back Sofa":{"p":749},"Lilly Alaska Sofa":{"p":699},"Aurelia Chesterfield Sofa":{"p":899},"Lilly 3 Seater on its own":{"p":399},"Borius 2 Seater with Footstool":{"p":369},"Ashwin Armchair":{"p":300},"Lilly Armchair":{"p":350},"Verona Armchair":{"p":300},"Madrid Armchair":{"p":450},"Olympia Chesterfield Armchair":{"p":450},"Ashton Armchair":{"p":400}};
  /* Sofas sold in several versions: the form asks which one and shows its price. */
  var OPTION_PRICES = {"Chesterfield 3+2 Sofa Bed Set": [["3 seater sofa bed + 2 seater sofa, gold trim", 1049], ["3 seater sofa bed + 2 seater sofa, chrome trim", 1049]], "Chesterfield Chaise Sofa Bed": [["Chaise on the left (left-hand facing), gold trim", 1049], ["Chaise on the left (left-hand facing), chrome trim", 1049], ["Chaise on the right (right-hand facing), gold trim", 1049], ["Chaise on the right (right-hand facing), chrome trim", 1049]], "Chesterfield Corner Sofa Bed": [["5 seater corner, 260 \u00d7 260 cm, gold trim", 1049], ["5 seater corner, 260 \u00d7 260 cm, chrome trim", 1049]], "Chesterfield Sofa Bed": [["5 seater corner, 260 \u00d7 260 cm, gold trim", 1049], ["5 seater corner, 260 \u00d7 260 cm, chrome trim", 1049], ["Corner with chaise, 260 \u00d7 260 cm, gold trim", 1049], ["Corner with chaise, 260 \u00d7 260 cm, chrome trim", 1049], ["3 seater + 2 seater set, gold trim", 1049], ["3 seater + 2 seater set, chrome trim", 1049]], "Madrid Sofa": [["5 seater corner, 260 \u00d7 260 cm", 999], ["5 seater corner + coffee table", 1199], ["6 seater corner, 260 \u00d7 310 cm", 1000], ["7 seater corner, 310 \u00d7 310 cm", 1150], ["3 seater + 2 seater set", 999]], "Chesterfield 3+2 Sofa": [["3 seater + 2 seater set", 999], ["Full set 3+2+1 with coffee table", 1299]]};
  var BED_PRICES = {"Lilly Fluted Bed":[["3ft Single",349],["4ft Small Double",390],["4ft6 Double",390],["5ft King",420],["6ft Superking",490]],"Lilly Arched Bed":[["3ft Single",349],["4ft Small Double",390],["4ft6 Double",390],["5ft King",420],["6ft Superking",490]],"Chesterfield Bed":[["3ft Single",359],["4ft Small Double",370],["4ft6 Double",380],["5ft King",410],["6ft Superking",460]],"Ashton Bed":[["3ft Single",429],["4ft Small Double",480],["4ft6 Double",500],["5ft King",550],["6ft Superking",610]],"Sunburst Bed":[["3ft Single",479],["4ft Small Double",510],["4ft6 Double",510],["5ft King",550],["6ft Superking",590]],"Aurelia Bed":[["3ft Single",489],["4ft Small Double",530],["4ft6 Double",530],["5ft King",580],["6ft Superking",650]],"Ambassador Bed":[["3ft Single",579],["4ft Small Double",650],["4ft6 Double",670],["5ft King",730],["6ft Superking",780]]};
  var EXTRAS = [
    { k: 'coffee', n: 'Square Glass-Top Coffee Table', p: 199, img: 'images/addons/coffee-table-cream-glass-top.jpg' },
    { k: 'round-table', n: 'Round Ottoman Coffee Table', p: 299, img: 'images/addons/round-coffee-table-marble-top.jpg' },
    { k: 'lilly-stool', n: 'Footstool', p: 119, img: 'images/addons/footstool-black-gold-legs.jpg' },
    { k: 'fix-stool', n: 'Fixed Seat Stool', p: 99, img: 'images/addons/fix-seat-stool.jpg' },
    { k: 'ches-coffee', n: 'Chesterfield Glass-Top Coffee Table', p: 249, img: 'images/addons/coffee-table-black-tufted-glass-top.jpg' }
  ];

  /* Matching armchair offered as the first optional extra ("Complete the look") */
  var ARMCHAIRS = {
    lilly:   { n: 'Matching Lilly Armchair', p: 350, img: 'images/lilly-armchair/lilly-armchair-1-480.webp' },
    verona:  { n: 'Matching Verona Armchair', p: 300, img: 'images/verona-armchair/verona-armchair-1-480.webp' },
    madrid:  { n: 'Matching Madrid Armchair', p: 450, img: 'images/madrid-armchair/madrid-armchair-1-480.webp' },
    ashwin:  { n: 'Matching Ashwin Armchair', p: 300, img: 'images/olympia-arm/olympia-arm-1-480.webp' },
    ashton:  { n: 'Matching Ashton Armchair', p: 400, img: 'images/ashton-armchair/ashton-armchair-1-480.webp' },
    olychest:{ n: 'Matching Olympia Chesterfield Armchair', p: 450, img: 'images/olympia-chesterfield-armchair/olympia-chesterfield-armchair-1-480.webp' }
  };
  var ARM_FOR = {
    'Verona Corner Sofa': 'verona', 'U-Shape Sofa': 'verona', 'Bishop Mini U-Shape Sofa': 'verona', 'Borius Sofa': 'verona', 'Borius Corner Sofa': 'verona', 'Borius 2 Seater with Footstool': 'verona',
    'Lilly Corner Sofa': 'lilly', 'Lilly 2+3 Seater Sofa': 'lilly', 'Lilly U-Shape Sofa': 'lilly', 'Lilly L-Shape Sofa': 'lilly', 'Lilly Chaise': 'lilly',
    'Lilly Alaska Sofa': 'lilly', 'Lilly Fixed Seat Sofa': 'lilly', 'Lilly 3 Seater on its own': 'lilly',
    'Madrid Sofa': 'madrid', 'Chesterfield Sofa Bed': 'madrid', 'Chesterfield Corner Sofa Bed': 'madrid', 'Chesterfield Chaise Sofa Bed': 'madrid', 'Chesterfield 3+2 Sofa Bed Set': 'madrid', 'Chesterfield 3 Seater Pull-Out Sofa Bed': 'madrid',
    'Olympia Corner Sofa': 'ashwin', 'Olympia 2+3 Seater Sofa': 'ashwin', 'Harrison Corner Sofa': 'ashwin', 'Harrison 2+3 Seater Sofa': 'ashwin',
    'Ashton Sofa': 'ashton', 'Ashton Corner Sofa': 'ashton', 'Ashton Scatter Back Sofa': 'ashton',
    'Chesterfield 3+2 Sofa': 'olychest', 'Chesterfield 4+3+2 Sofa Set': 'olychest', 'Aurelia Chesterfield Sofa': 'olychest'
  };
  function extrasFor(sofaName) {
    var a = ARMCHAIRS[ARM_FOR[sofaName]];
    /* On a table or stool page, don't offer the same item again as an extra. */
    var list = EXTRAS.filter(function (x) { return x.n !== sofaName; });
    return a ? [{ k: 'arm', n: a.n, p: a.p, img: a.img, tag: 'Complete the look' }].concat(list) : list;
  }
  function gbp(n) { return '£' + Number(n).toLocaleString('en-GB'); }
  /* Christmas offer: £50 off every item (sofa, bed, armchair, footstool, table) until the end of 25 Dec 2026 UK time.
     barki-xmas.js shows it on the page; this part takes it off the order form total and the WhatsApp message. */
  var XMAS_OFF = 50, XMAS_END = Date.UTC(2026, 11, 26, 0, 0, 0);
  function xmasOn() { return Date.now() < XMAS_END; }
  function extraPrice(x, sofaName) {
    var s = SOFA_PRICES[sofaName] || {};
    if (x.k === 'lilly-stool' && s.stool) return s.stool;
    if (x.k === 'coffee' && s.coffee) return s.coffee;
    return x.p;
  }

  if (!document.getElementById('bsh-qz-css')) {
    var st = document.createElement('style');
    st.id = 'bsh-qz-css';
    st.textContent = FORM_CSS;
    document.head.appendChild(st);
  }
  if (!document.getElementById('qzOverlay')) {
    var holder = document.createElement('div');
    holder.innerHTML = FORM_HTML;
    document.body.appendChild(holder.firstElementChild);
  }

  var overlay = document.getElementById('qzOverlay');
  var sofaNameEl = document.getElementById('qzSofaName');
  var sameOpt = document.getElementById('qzSameOpt');
  var sofaReveal = document.getElementById('qzSofaReveal'), sofaSelect = document.getElementById('qzSofaSelect');
  var colourReveal = document.getElementById('qzColourReveal'), colourInput = document.getElementById('qzColourInput');
  var pickReveal = document.getElementById('qzPickReveal'), fabsEl = document.getElementById('qzFabs'), chipsEl = document.getElementById('qzChips');
  var chipsLabel = document.getElementById('qzChipsLabel'), chipsName = document.getElementById('qzChipsName');
  var sizeReveal = document.getElementById('qzSizeReveal'), sizeInput = document.getElementById('qzSizeInput');
  var stdLabel = document.querySelector('.qz-q[data-q="size"] .qz-opt[data-val="standard"] span:last-child');
  var submitBtn = document.getElementById('qzSubmit');
  var fabToggle = document.getElementById('qzFabToggle'), fabWrap = document.getElementById('qzFabWrap');
  function setFabOpen(open) { fabWrap.hidden = !open; fabToggle.setAttribute('aria-expanded', open ? 'true' : 'false'); }
  fabToggle.addEventListener('click', function () { setFabOpen(fabWrap.hidden); });
  var state = { sofa: null, colour: null, size: null, product: '', fabric: null, shade: null, extras: [], assembly: false, bed: null };
  var lastFocus = null, oldOverflow = '';

  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  fabsEl.innerHTML = FABRICS.map(function (f) {
    return '<button type="button" class="qz-fab" data-fab="' + f.s + '">' + esc(f.n) + '</button>';
  }).join('');
  function renderChips() {
    fabsEl.querySelectorAll('.qz-fab').forEach(function (b) { b.classList.toggle('selected', b.getAttribute('data-fab') === state.fabric); });
    var f = state.fabric && FAB_BY[state.fabric];
    if (!f) { chipsEl.innerHTML = ''; chipsLabel.hidden = true; return; }
    chipsLabel.hidden = false; chipsName.textContent = '(' + f.n + ', ' + f.c.length + ' colours)';
    chipsEl.innerHTML = f.c.map(function (c, i) {
      return '<button type="button" class="qz-chip' + (state.shade === c[0] ? ' selected' : '') + '" data-code="' + c[0] + '" aria-label="' + esc(f.n + ' ' + c[1] + ' ' + c[0]) + '">' +
        '<i style="' + swStyle(f, i) + '"></i><b>' + esc(c[1]) + '</b><small>' + c[0] + '</small></button>';
    }).join('');
  }
  fabsEl.addEventListener('click', function (e) {
    var b = e.target.closest('.qz-fab'); if (!b) return;
    state.fabric = b.getAttribute('data-fab'); state.shade = null; renderChips();
  });
  chipsEl.addEventListener('click', function (e) {
    var b = e.target.closest('.qz-chip'); if (!b) return;
    state.shade = b.getAttribute('data-code');
    chipsEl.querySelectorAll('.qz-chip').forEach(function (x) { x.classList.toggle('selected', x === b); });
  });
  function selectColourOpt(val) {
    var q = overlay.querySelector('.qz-q[data-q="colour"]');
    q.querySelectorAll('.qz-opt').forEach(function (o) { o.classList.toggle('selected', o.dataset.val === val); });
    state.colour = val;
    pickReveal.classList.toggle('show', val === 'pick');
    colourReveal.classList.toggle('show', val === 'have');
  }

  var xtrasEl = document.getElementById('qzXtras'), totalEl = document.getElementById('qzTotal');
  var asmEl = document.getElementById('qzAsm');
  var bedQ = document.getElementById('qzBedQ'), bedOpts = document.getElementById('qzBedOpts');

  /* Standard sizes, confirmed 1 Nov 2026. Every sofa is 85cm deep and 76cm high
     on short legs (81cm on tall legs), so only the widths change per model.
     This is the single source of truth for sizes shown in the form. */
  var SOFA_SIZES = {
    'U-Shape Sofa': '310 cm middle, 190 cm sides',
    'Lilly U-Shape Sofa': '290 cm middle, 160 cm sides',
    'Lilly Corner Sofa': '240 \u00d7 240 cm',
    'Lilly L-Shape Sofa': '240 \u00d7 240 cm',
    'Harrison Corner Sofa': '240 \u00d7 240 cm',
    'Olympia Corner Sofa': '240 \u00d7 240 cm',
    'Verona Corner Sofa': '240 \u00d7 240 cm',
    'Ashton Sofa': '240 \u00d7 240 cm',
    'Ashton Corner Sofa': '260 \u00d7 260 cm',
    'Borius Sofa': '260 \u00d7 260 cm',
    'Borius Corner Sofa': '260 \u00d7 260 cm',
    'Lilly 2+3 Seater Sofa': '3 seater 185 cm, 2 seater 157 cm',
    'Lilly Fixed Seat Sofa': '3 seater 185 cm, 2 seater 157 cm',
    'Lilly Alaska Sofa': '3 seater 185 cm, 2 seater 157 cm',
    'Lilly Chaise': '152 cm wide, 160 cm chaise',
    'Lilly 3 Seater on its own': '185 cm wide',
    'Harrison 2+3 Seater Sofa': '3 seater 195 cm, 2 seater 168 cm',
    'Olympia 2+3 Seater Sofa': '3 seater 195 cm, 2 seater 168 cm',
    'Chesterfield 3+2 Sofa': '3 seater 220 cm, 2 seater 187 cm; armchair 110 cm in the 3+2+1 set',
    'Ashton Scatter Back Sofa': '3 seater 220 cm, 2 seater 187 cm',
    'Aurelia Chesterfield Sofa': '3 seater 220 cm, 2 seater 187 cm',
    'Madrid Sofa': 'corner 260 \u00d7 260 cm (5 seater), 260 \u00d7 310 cm (6 seater) or 310 \u00d7 310 cm (7 seater); 3 seater 220 cm, 2 seater 187 cm',
    'Borius 2 Seater with Footstool': '185 cm wide',
    'Ashwin Armchair': '113 cm wide, 90 cm deep, 80 cm high',
    'Lilly Armchair': '113 cm wide, 90 cm deep, 80 cm high',
    'Madrid Armchair': '113 cm wide, 90 cm deep, 80 cm high',
    'Olympia Chesterfield Armchair': '113 cm wide, 90 cm deep, 80 cm high',
    'Ashton Armchair': '113 cm wide, 90 cm deep, 80 cm high',
    'Verona Armchair': '113 cm wide, 90 cm deep, 80 cm high',
    'Chesterfield 3 Seater Pull-Out Sofa Bed': '3 seater 220 cm, fold-out frame with mattress',
    'Chesterfield 3+2 Sofa Bed Set': '3 seater sofa bed 220 cm + 2 seater sofa 187 cm',
    'Chesterfield Chaise Sofa Bed': '260 \u00d7 260 cm chaise corner, left or right-hand facing',
    'Chesterfield Corner Sofa Bed': '260 \u00d7 260 cm, 5 seater corner (2 + corner + 2)',
    'Chesterfield Sofa Bed': '260 \u00d7 260 cm corner or chaise corner, or 3 seater 220 cm + 2 seater 187 cm'
  };
  var SIZE_SUFFIX = ', 85 cm deep, 76 cm high';
  function sizeFor(name) { return SOFA_SIZES[name] || ''; }

  function currentSofa() { return state.sofa === 'other' ? sofaSelect.value : (state.sofa === 'same' ? state.product : ''); }

  function refreshSizeLabel() {
    if (!stdLabel) return;
    /* Before they tap "Yes - this sofa", fall back to the product whose page they are on,
       so the size is visible the moment the form opens. */
    var name = currentSofa() || (state.sofa === null ? state.product : '');
    var s = sizeFor(name);
    stdLabel.textContent = s ? ('Standard size \u2014 ' + s) : 'Your standard sizes (please share them)';
  }

  /* Beds are priced by size, so the size question appears only for a bed. */
  function bedTiers(name) { return BED_PRICES[name] || OPTION_PRICES[name] || null; }
  function isOptionSofa(name) { return !BED_PRICES[name] && !!OPTION_PRICES[name]; }
  function bedPrice() {
    var ti = bedTiers(currentSofa());
    if (!ti) return null;
    for (var i = 0; i < ti.length; i++) if (ti[i][0] === state.bed) return ti[i][1];
    return null;
  }
  function renderBed() {
    var ti = bedTiers(currentSofa());
    var sizeQ = overlay.querySelector('.qz-q[data-q="size"]');
    var asmNum = document.getElementById('qzAsmNum');
    if (!ti) {
      bedQ.hidden = true; bedOpts.innerHTML = ''; state.bed = null;
      if (sizeQ) { sizeQ.hidden = false; sizeQ.classList.add('qz-req'); }
      if (asmNum) asmNum.textContent = '5';
      return;
    }
    /* A bed is picked by size below, so the sofa measurements question is
       not asked and is not required. */
    if (sizeQ) { sizeQ.hidden = true; sizeQ.classList.remove('qz-req'); sizeQ.classList.remove('qz-miss'); }
    if (asmNum) asmNum.textContent = '6';
    var bedLab = bedQ.querySelector('.qz-q-label');
    if (bedLab && bedLab.lastChild) bedLab.lastChild.textContent = isOptionSofa(currentSofa()) ? 'Which option?' : 'Which bed size?';
    bedQ.hidden = false;
    bedOpts.innerHTML = ti.map(function (r) {
      return '<div class="qz-opt' + (state.bed === r[0] ? ' selected' : '') + '" data-bed="' + r[0] +
        '"><span class="qz-dot"></span><span class="qz-bedrow">' + r[0] + '<b>' + gbp(r[1]) + '</b></span></div>';
    }).join('');
  }
  bedOpts.addEventListener('click', function (e) {
    var o = e.target.closest('.qz-opt'); if (!o) return;
    state.bed = o.getAttribute('data-bed');
    renderBed(); renderExtras();
  });

  /* Assembly is now free and included on every order (19 Nov 2026), so this question is hidden and never adds a charge. */
  var ASSEMBLY = { n: 'Assembly', p: 19, d: 'Carried into your room, put together, packaging taken away' };

  function renderAssembly() {
    asmEl.innerHTML = '<button type="button" class="qz-xtra qz-xtra--svc' + (state.assembly ? ' selected' : '') +
      '" aria-pressed="' + state.assembly + '"><span>' + ASSEMBLY.n +
      '<small>' + ASSEMBLY.d + '</small></span><b>+ ' + gbp(ASSEMBLY.p) + '</b><i></i></button>';
  }
  function renderExtras() {
    var sofa = currentSofa();
    xtrasEl.innerHTML = extrasFor(sofa).map(function (x) {
      var on = state.extras.indexOf(x.k) !== -1;
      return '<button type="button" class="qz-xtra' + (on ? ' selected' : '') + '" data-x="' + x.k + '" aria-pressed="' + on + '">' +
        '<img src="' + x.img + '" alt="" loading="lazy"><span>' + (x.tag ? '<em class="qz-tag">' + x.tag + '</em>' : '') + x.n + '</span><b>+ ' + gbp(extraPrice(x, sofa)) + '</b><i></i></button>';
    }).join('');
    var bp = bedPrice();
    var s = bp ? { p: bp } : SOFA_PRICES[sofa];
    if (s) {
      var total = s.p, parts = [sofa + (bp ? ' ' + state.bed : '') + ' ' + gbp(s.p)];
      extrasFor(sofa).forEach(function (x) { if (state.extras.indexOf(x.k) !== -1) { total += extraPrice(x, sofa); parts.push(x.n + ' ' + gbp(extraPrice(x, sofa))); } });
      if (state.assembly) { total += ASSEMBLY.p; parts.push(ASSEMBLY.n + ' ' + gbp(ASSEMBLY.p)); }
      var cust = state.size === 'custom' && !bp;
      var xItems = 1 + extrasFor(sofa).filter(function (x) { return state.extras.indexOf(x.k) !== -1; }).length;
      var xOff = xmasOn() ? XMAS_OFF * xItems : 0;
      totalEl.innerHTML = '<span>' + parts.join(' + ') + (xOff ? '<br><small style="color:#A3262A;font-weight:700">\ud83c\udf84 Christmas offer: ' + gbp(xOff) + ' off (' + gbp(XMAS_OFF) + ' per item)</small>' : '') + (cust ? '<br><small>Custom size \u2013 we\'ll confirm your exact price</small>' : '') + '</span><b>' + (xOff ? '<s style="opacity:.5;font-size:.8em;margin-right:6px">' + gbp(total) + '</s>' : '') + (cust ? 'from ' : '') + gbp(total - xOff) + '</b>';
      totalEl.hidden = false;
    } else { totalEl.hidden = true; totalEl.innerHTML = ''; }
  }
  asmEl.addEventListener('click', function (e) {
    if (!e.target.closest('.qz-xtra')) return;
    state.assembly = !state.assembly;
    renderAssembly(); renderExtras();
  });
  xtrasEl.addEventListener('click', function (e) {
    var b = e.target.closest('.qz-xtra'); if (!b) return;
    var k = b.getAttribute('data-x'), i = state.extras.indexOf(k);
    if (i === -1) state.extras.push(k); else state.extras.splice(i, 1);
    renderExtras();
  });

  function openForm(productName, preset) {
    state = { sofa: null, colour: null, size: null, product: productName || '', fabric: null, shade: null, extras: (preset && preset.extras) ? preset.extras.slice() : [], assembly: false, bed: null };
    overlay.querySelectorAll('.qz-opt').forEach(function (o) { o.classList.remove('selected'); });
    [sofaReveal, colourReveal, sizeReveal, pickReveal].forEach(function (r) { r.classList.remove('show'); });
    sofaSelect.value = ''; colourInput.value = ''; sizeInput.value = '';
    if (productName) {
      sameOpt.style.display = '';
      sofaNameEl.textContent = productName;
      sameOpt.classList.add('selected');
      state.sofa = 'same';
    } else {
      sameOpt.style.display = 'none';
      state.sofa = 'other';
      overlay.querySelector('.qz-q[data-q="sofa"] .qz-opt[data-val="other"]').classList.add('selected');
      sofaReveal.classList.add('show');
             // No sofa chosen yet: start on "Not sure" so the form can be sent in a couple of taps.
      for (var si = 0; si < sofaSelect.options.length; si++) {
        if (/^Not sure/i.test(sofaSelect.options[si].text)) { sofaSelect.selectedIndex = si; break; }
      }
    }
    setFabOpen(false);
    overlay.querySelectorAll('.qz-q').forEach(function (q) { q.classList.remove('qz-miss'); });
    if (preset && preset.fabric && FAB_BY[preset.fabric]) {
      setFabOpen(true);
      selectColourOpt('pick'); state.fabric = preset.fabric; state.shade = preset.colour || null;
    }
    renderChips();
    renderBed();
    renderExtras();
    renderAssembly();
    validate();
    lastFocus = document.activeElement;
    oldOverflow = document.body.style.overflow;
    overlay.classList.add('open');
    document.documentElement.classList.add('qz-is-open');
    document.body.style.overflow = 'hidden';
    var first = overlay.querySelector('.qz-close');
    if (first) { try { first.focus({ preventScroll: true }); } catch (e) {} }
    refreshSizeLabel();
    metaEvent('Contact', { content_name: productName || 'Order form' });
    gaEvent('order_form_open', { sofa_name: productName || '' });
  }
  window.openQualify = openForm;

  function closeForm() {
    overlay.classList.remove('open');
    document.documentElement.classList.remove('qz-is-open');
    document.body.style.overflow = oldOverflow;
    if (lastFocus && lastFocus.focus) { try { lastFocus.focus({ preventScroll: true }); } catch (e) {} }
  }

  overlay.querySelectorAll('.qz-q').forEach(function (q) {
    var key = q.dataset.q;
    q.querySelectorAll('.qz-opt').forEach(function (opt) {
      opt.setAttribute('role', 'button');
      opt.setAttribute('tabindex', '0');
      function pick() {
        q.querySelectorAll('.qz-opt').forEach(function (o) { o.classList.remove('selected'); });
        opt.classList.add('selected');
        var val = opt.dataset.val;
        if (key === 'sofa') { state.sofa = val; sofaReveal.classList.toggle('show', val === 'other'); renderBed(); renderExtras(); refreshSizeLabel(); }
        if (key === 'colour') { state.colour = val; colourReveal.classList.toggle('show', val === 'have'); pickReveal.classList.toggle('show', val === 'pick'); }
        if (key === 'size') { state.size = val; sizeReveal.classList.toggle('show', val === 'custom'); renderExtras(); }
        validate();
      }
      opt.addEventListener('click', pick);
      opt.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); } });
    });
  });
  sofaSelect.addEventListener('change', function () { state.bed = null; renderBed(); renderExtras(); });
  sofaSelect.addEventListener('change', refreshSizeLabel);
  [sofaSelect, colourInput, sizeInput, document.getElementById('qzName'), document.getElementById('qzPostcode')].forEach(function (el) {
    el.addEventListener('input', validate);
    el.addEventListener('change', validate);
  });

  function contactVal() { var n = document.getElementById('qzName'), p = document.getElementById('qzPostcode'); return { name: n ? n.value.trim() : '', postcode: p ? p.value.trim().toUpperCase() : '' }; }
  function validate() {
    var ok = true;
    if (!state.sofa) ok = false;
    if (state.sofa === 'other' && !sofaSelect.value) ok = false;
    if (bedTiers(currentSofa())) { if (!state.bed) ok = false; }
    else if (!state.size) ok = false;
    submitBtn.classList.toggle('qz-wait', !ok);
    overlay.querySelectorAll('.qz-q.qz-miss').forEach(function (q) { if (!missing(q.dataset.q)) q.classList.remove('qz-miss'); });
    return ok;
  }
  function missing(key) {
    if (key === 'contact') { var cv = contactVal(); return !cv.name || !cv.postcode; }
    if (key === 'sofa') return !state.sofa || (state.sofa === 'other' && !sofaSelect.value);
    if (key === 'size') return !state.size;
    return false;
  }

  submitBtn.addEventListener('click', function () {
    if (!validate()) {
      // Show which answers are still needed instead of a dead grey button.
      var first = null;
      overlay.querySelectorAll('.qz-q.qz-req').forEach(function (q) {
        var miss = missing(q.dataset.q); q.classList.toggle('qz-miss', miss); if (miss && !first) first = q;
      });
      if (first) { try { first.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) { first.scrollIntoView(); } }
      return;
    }
    var sofa = (state.sofa === 'other') ? sofaSelect.value : (state.product || 'a sofa');
    var colourText = colourInput.value.trim();
    var fabChoice = '';
    if (state.colour === 'pick' && state.fabric && FAB_BY[state.fabric]) {
      var fb = FAB_BY[state.fabric], sh = null;
      fb.c.forEach(function (c) { if (c[0] === state.shade) sh = c; });
      fabChoice = fb.n + (sh ? ' – ' + sh[1] + ' (' + sh[0] + ')' : ' – please show me the colours');
    } else if (state.colour === 'have' && colourText) {
      fabChoice = colourText;
    }
    var colourLine = '*Fabric/Colour:* ' + (fabChoice || 'Please show me the available options');
    var sizeType = (state.size === 'custom') ? 'Custom size' : 'Standard size';
    var sizeLine;
    if (state.size === 'custom') {
      var extra = sizeInput.value.trim();
      sizeLine = '*Measurements:* Custom sizes' + (extra ? (' — ' + extra) : '');
    } else {
      var std = sizeFor(sofa);
      sizeLine = std
        ? ('*Measurements:* Standard \u2014 ' + std + (/Armchair/.test(sofa) ? '' : SIZE_SUFFIX))
        : '*Measurements:* Your standard sizes \u2014 please share the measurements';
    }
    var extrasLine = '', chosenX = extrasFor(sofa).filter(function (x) { return state.extras.indexOf(x.k) !== -1; });
    if (chosenX.length) extrasLine = '\n*Extras:* ' + chosenX.map(function (x) { return x.n + ' (' + gbp(extraPrice(x, sofa)) + ')'; }).join(', ');
    var asmLine = state.assembly ? ('\n*Assembly:* Yes \u2014 ' + gbp(ASSEMBLY.p) + ' (carried in and put together)') : '';
    var bpv = bedPrice();
    var sp = bpv ? { p: bpv } : SOFA_PRICES[sofa], totalLine = '';
    if (sp) {
      var tot = sp.p; chosenX.forEach(function (x) { tot += extraPrice(x, sofa); });
      if (state.assembly) tot += ASSEMBLY.p;
      var xOffM = xmasOn() ? XMAS_OFF * (1 + chosenX.length) : 0;
      tot -= xOffM;
      totalLine = (state.size === 'custom' && !bpv) ? ('\n*Price:* from ' + gbp(tot) + ' (custom size \u2013 please confirm my exact price)') : ('\n*Total:* ' + gbp(tot) + ' (pay on delivery)');
      if (xOffM) totalLine += '\n*Christmas offer:* ' + gbp(xOffM) + ' off applied \u2705';
    }
    var cvm = contactVal();
    var msg = 'Hi Barki Sofa Hub, I\'d like to order — here are my details:\n\n' + (cvm.name ? '*Name:* ' + cvm.name + '\n' : '') + (cvm.postcode ? '*Postcode:* ' + cvm.postcode + '\n' : '') + '*' + (bpv && !isOptionSofa(sofa) ? 'Bed' : /Table|stool/i.test(sofa) && !/with Footstool/.test(sofa) ? 'Item' : 'Sofa') + ':* ' + sofa +
      '\n' + (bpv ? ('*' + (isOptionSofa(sofa) ? 'Option' : 'Size') + ':* ' + state.bed + '\n') : (sizeLine + '\n')) + colourLine + extrasLine + asmLine + totalLine +
      '\n\n_Sent via the website' + adTag() + '_';
    var url = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(msg);

    // Report the lead first, then open WhatsApp in a new tab (this page stays open, so the Pixel finishes sending).
    var eventId = 'lead-' + Date.now() + '-' + Math.random().toString(36).slice(2, 8);
    metaEvent('Lead', { content_name: sofa, content_category: sizeType }, { eventID: eventId });
    gaEvent('generate_lead', { method: 'whatsapp_form', sofa_name: sofa, size_type: sizeType, fabric_colour: fabChoice || 'not chosen' });

    gaEvent('whatsapp_click', { method: 'form', sofa_name: sofa });
    openWhatsApp(url);
    closeForm();
  });

  // Opens WhatsApp in a new tab (this page stays open, so tracking finishes sending).
  function openWhatsApp(url) {
    var win = null;
    try { win = window.open(url, '_blank'); } catch (e) {}
    if (win) {
      try { win.opener = null; } catch (e) {}
    } else {
      // New tab blocked (some in-app browsers): wait a moment so tracking can send, then go to WhatsApp here.
      setTimeout(function () { location.href = url; }, 400);
    }
  }

  // "Skip" link: straight to WhatsApp with a short message, for people who just have a quick question.
  document.getElementById('qzSkip').addEventListener('click', function (e) {
    e.preventDefault();
    var sofa = state.product || '';
    var msg = 'Hi Barki Sofa Hub, ' + (sofa ? ('I\'m interested in the ' + sofa + '. Can you help?') : 'I have a question about your sofas.') +
      '\n\n_Sent via the website' + adTag() + '_';
    metaEvent('Contact', { content_name: (sofa || 'Website') + ' (skipped form)' });
    gaEvent('whatsapp_click', { method: 'skip', sofa_name: sofa });
    openWhatsApp('https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(msg));
    closeForm();
  });

  document.getElementById('qzClose').addEventListener('click', closeForm);
  // Tapping outside the form no longer closes it (easy to do by accident on a phone) — use the × button.
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && overlay.classList.contains('open')) closeForm();
  });

  /* ---------- 3. Every WhatsApp tap opens the form ---------- */
  function textParam(href) {
    try { return new URL(href, location.href).searchParams.get('text') || ''; } catch (e) { return ''; }
  }
  function sofaInText(t) {
    var m = t.match(/interested in (?:the )?(.+?)(?: \(|\.|,|$)/i) || t.match(/like to order (?:the )?(.+?)(?: —| - |\.|,|$)/i);
    return m ? m[1].trim() : '';
  }
  // On a single-sofa page (every WhatsApp link names the same sofa), use that sofa for the generic buttons too.
  var pageSofa = (function () {
    var names = {};
    document.querySelectorAll('a[href*="wa.me"], a[href*="api.whatsapp.com"]').forEach(function (a) {
      var n = sofaInText(textParam(a.getAttribute('href')));
      if (n) names[n] = true;
    });
    var list = Object.keys(names);
    return list.length === 1 ? list[0] : '';
  })();

  function sofaForLink(a) {
    if (a.id === 'dOrder' && typeof window.__barkiCurrentDetailName === 'function') {
      var d = window.__barkiCurrentDetailName();
      if (d) return d;
    }
    var card = a.closest('.pcard');
    if (card) {
      var n = card.querySelector('.pcard__name');
      if (n && n.textContent.trim()) return n.textContent.trim();
    }
    return sofaInText(textParam(a.getAttribute('href'))) || pageSofa;
  }

  var skipFormHere = NO_FORM_PAGES.indexOf(pageName()) !== -1;
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (!/^https?:\/\/(wa\.me|api\.whatsapp\.com)\//i.test(href)) return;
    if (skipFormHere || a.hasAttribute('data-no-form')) {
      metaEvent('Contact', { content_name: 'WhatsApp (direct)' });
      gaEvent('whatsapp_click', { method: 'direct', link_text: (a.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 80) });
      return; // normal link: goes straight to WhatsApp
    }
    e.preventDefault();
    e.stopImmediatePropagation();
    var pre = null;
    if (a.id === 'dOrder' && typeof window.__barkiSelectedAddons === 'function') pre = { extras: window.__barkiSelectedAddons() };
    openForm(sofaForLink(a), pre);
  }, true);
})();

/* ============================================================
   Scroll reveal — each piece rises into place as it comes into view.
   Kept in its own block so a fault here can never affect the order
   form or the Lead tracking above. Works in every modern browser,
   including Safari on iPhone.
   ============================================================ */
(function () {
  try {
    if (!('IntersectionObserver' in window)) return;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduce && reduce.matches) return;

    /* The range tiles sit in a row that scrolls sideways, so tiles off to the right
   would never come into view and would stay invisible. Reveal the row as one piece. */
    var SEL = '.pcard, .card, .gsec, .rrow, .adpick, .trust li, .faq details';
    document.documentElement.classList.add('rv-on');

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        io.unobserve(el);
        el.style.transitionDelay = (el.getAttribute('data-rvd') || 0) + 'ms';
        el.classList.add('rv-in');
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.08 });

    /* Items side by side come in one after another, which reads better than all at once. */
    function watch(root) {
      var els = (root || document).querySelectorAll(SEL), i = 0;
      Array.prototype.forEach.call(els, function (el) {
        if (el.classList.contains('rv')) return;
        el.classList.add('rv');
        el.setAttribute('data-rvd', (i % 4) * 80);
        io.observe(el);
        i++;
      });
    }
    watch();

    /* The homepage rebuilds its grid when a filter or a range tile is tapped. */
    document.addEventListener('click', function (e) {
      if (e.target.closest && e.target.closest('.tab, .rtile')) setTimeout(watch, 60);
    });
  } catch (e) { /* never let the reveal break the page */ }
})();

/* The ?v=<today's date> below makes browsers fetch the newest search, helper and WhatsApp files at least once a day. */
/* Site search (the magnifying glass in the header) lives in barki-search.js. Loading it here puts it on every page. */
(function () {
  try {
    var s = document.createElement('script');
    s.src = 'barki-search.js?v=' + new Date().toISOString().slice(0, 10); s.async = true;
    document.head.appendChild(s);
  } catch (e) { /* search is optional - never break the page */ }
})();

/* Barki Sofa Helper (the "Ask us" chat button) lives in barki-helper.js. Loading it here puts it on every page. */
(function () {
  try {
    var s = document.createElement('script');
    s.src = 'barki-helper.js?v=' + new Date().toISOString().slice(0, 10); s.async = true;
    document.head.appendChild(s);
  } catch (e) { /* the helper is optional - never break the page */ }
})();

/* Green WhatsApp button (above the "Ask us" helper) lives in barki-wa.js. Loading it here puts it on every page. */
(function () {
  try {
    var s = document.createElement('script');
    s.src = 'barki-wa.js?v=' + new Date().toISOString().slice(0, 10); s.async = true;
    document.head.appendChild(s);
  } catch (e) { /* the WhatsApp button is optional - never break the page */ }
})();

/* Christmas offer (£50 off every item until 25 Dec 2026) lives in barki-xmas.js. Loading it here puts it on every page. */
(function () {
  try {
    if (Date.now() >= Date.UTC(2026, 11, 26, 0, 0, 0)) return;
    var s = document.createElement('script');
    s.src = 'barki-xmas.js'; s.async = true;
    document.head.appendChild(s);
  } catch (e) { /* the offer bar is optional - never break the page */ }
})();
