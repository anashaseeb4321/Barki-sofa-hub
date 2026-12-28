/* Barki Sofa Helper – instant answers + "Get my price" order form (uses barki-lead.js openQualify).
   Edit answers in the T = {...} list below. Prices must match the website. */
(function(){
  if(document.getElementById("bsh-btn"))return;
  var st=document.createElement("style");st.id="bsh-css";st.textContent="\n#bsh-btn{position:fixed;right:18px;bottom:18px;z-index:99999;width:66px;height:66px;border-radius:50%;border:3px solid #fff;padding:0;display:flex;align-items:center;justify-content:center;cursor:pointer;color:#fff;\nbackground:linear-gradient(135deg,#FF8A3D,#E8590C);box-shadow:0 8px 22px rgba(232,89,12,.45);animation:bshBoom 1.8s ease-in-out infinite}\n#bsh-btn svg{width:32px;height:32px}\n#bsh-btn::before,#bsh-btn::after{content:\"\";position:absolute;inset:-3px;border-radius:50%;border:3px solid #FF8A3D;animation:bshRing 1.8s ease-out infinite;pointer-events:none}\n#bsh-btn::after{animation-delay:.9s}\n#bsh-btn .bsh-lbl{position:absolute;bottom:-20px;left:50%;transform:translateX(-50%);background:#fff;color:#E8590C;font:800 11px Arial,sans-serif;padding:2px 8px;border-radius:10px;box-shadow:0 2px 6px rgba(0,0,0,.15);white-space:nowrap}\n#bsh-btn:hover{animation-play-state:paused;transform:scale(1.08)}\n@keyframes bshBoom{0%,100%{transform:scale(1)}50%{transform:scale(1.12)}}\n@keyframes bshRing{0%{transform:scale(1);opacity:.8}100%{transform:scale(1.8);opacity:0}}\n@media (prefers-reduced-motion:reduce){#bsh-btn,#bsh-btn::before,#bsh-btn::after{animation:none}}\n#bsh-nudge{position:fixed;right:18px;bottom:104px;z-index:99999;background:#fff;color:#144E4A;border-radius:14px;padding:12px 34px 12px 14px;font:14px Arial,sans-serif;box-shadow:0 6px 20px rgba(0,0,0,.15);max-width:240px;display:none}\n#bsh-nudge b{display:block;margin-bottom:2px}\n#bsh-nudge .bsh-x{position:absolute;right:8px;top:6px;border:0;background:none;font-size:18px;color:#888;cursor:pointer}\n#bsh-panel{position:fixed;right:18px;bottom:18px;z-index:100000;width:370px;max-width:calc(100vw - 24px);height:600px;max-height:calc(100vh - 36px);background:#F8F5EF;border-radius:18px;box-shadow:0 12px 40px rgba(0,0,0,.3);display:none;flex-direction:column;overflow:hidden;font-family:Arial,sans-serif}\n#bsh-panel.open{display:flex}\n.bsh-head{background:#144E4A;color:#fff;padding:14px 16px;display:flex;align-items:center;gap:10px}\n.bsh-head .bsh-dot{width:38px;height:38px;border-radius:50%;background:#BE9A5C;display:flex;align-items:center;justify-content:center;font-size:20px;flex:none}\n.bsh-head .bsh-t{flex:1}\n.bsh-head .bsh-t b{display:block;font:600 16px Georgia,serif}\n.bsh-head .bsh-t span{font-size:12px;opacity:.85}\n.bsh-head button{background:none;border:0;color:#fff;font-size:22px;cursor:pointer;padding:0 4px}\n.bsh-body{flex:1;overflow-y:auto;padding:14px}\n.bsh-msg{background:#fff;border-radius:4px 14px 14px 14px;padding:11px 13px;margin:0 30px 10px 0;font-size:14px;line-height:1.5;color:#22302a;box-shadow:0 1px 2px rgba(0,0,0,.06)}\n.bsh-msg.me{background:#144E4A;color:#fff;border-radius:14px 4px 14px 14px;margin:0 0 10px 40px}\n.bsh-msg ul{margin:6px 0 2px;padding-left:18px}\n.bsh-msg li{margin:2px 0}\n.bsh-msg .bsh-note{display:block;margin-top:6px;font-size:12px;color:#6b776f}\n.bsh-msg a{color:#144E4A;font-weight:600}\n.bsh-chips{display:flex;flex-wrap:wrap;gap:7px;margin:0 0 12px}\n.bsh-chip{border:1.5px solid #144E4A;background:#fff;color:#144E4A;border-radius:20px;padding:7px 12px;font:600 13px Arial,sans-serif;cursor:pointer}\n.bsh-chip:hover{background:#144E4A;color:#fff}\n.bsh-wa{display:flex;align-items:center;justify-content:center;gap:8px;background:#25d366;color:#fff!important;text-decoration:none;border-radius:22px;padding:10px 14px;font:700 14px Arial,sans-serif;margin:4px 30px 12px 0}\n.bsh-foot{display:flex;gap:8px;padding:10px;border-top:1px solid #ECE6DA;background:#fff}\n.bsh-foot input{flex:1;border:1.5px solid #E4DECF;border-radius:22px;padding:10px 14px;font:14px Arial,sans-serif;outline:none}\n.bsh-foot input:focus{border-color:#144E4A}\n.bsh-foot button{background:#144E4A;color:#fff;border:0;border-radius:50%;width:42px;height:42px;font-size:17px;cursor:pointer}\n@media (max-width:480px){#bsh-panel{right:0;bottom:0;width:100vw;max-width:100vw;height:100%;max-height:100%;border-radius:0}}\n\n.bsh-buy{display:flex;align-items:center;justify-content:center;gap:8px;background:#BE9A5C;color:#fff;border:0;border-radius:22px;padding:10px 14px;font:700 14px Arial,sans-serif;margin:0 30px 8px 0;width:calc(100% - 30px);cursor:pointer}\n.bsh-buy:hover{background:#a8864d}";document.head.appendChild(st);
  var wrap=document.createElement("div");wrap.id="bsh-root";wrap.innerHTML="<button id=\"bsh-btn\" aria-label=\"Ask us – open the Barki Sofa Helper\"><svg viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M12 3C6.5 3 2 6.9 2 11.7c0 2.4 1.1 4.6 3 6.2-.2 1.4-.9 2.7-2 3.6 2 .1 3.9-.6 5.3-1.8 1.2.4 2.4.6 3.7.6 5.5 0 10-3.9 10-8.6S17.5 3 12 3zm-4.5 9.9a1.3 1.3 0 110-2.6 1.3 1.3 0 010 2.6zm4.5 0a1.3 1.3 0 110-2.6 1.3 1.3 0 010 2.6zm4.5 0a1.3 1.3 0 110-2.6 1.3 1.3 0 010 2.6z\"/></svg><span class=\"bsh-lbl\">Ask us</span></button>\n<div id=\"bsh-nudge\"><button class=\"bsh-x\" aria-label=\"Close\">×</button><b>Need help choosing a sofa?</b>Prices, sizes, delivery – ask here 😊</div>\n<div id=\"bsh-panel\" role=\"dialog\" aria-label=\"Barki Sofa Helper\">\n  <div class=\"bsh-head\">\n    <span class=\"bsh-dot\">🛋️</span>\n    <div class=\"bsh-t\"><b>Barki Sofa Helper</b><span>Instant answers · Order on WhatsApp</span></div>\n    <button id=\"bsh-home\" aria-label=\"Back to start\" title=\"Start again\">⌂</button>\n    <button id=\"bsh-close\" aria-label=\"Close\">×</button>\n  </div>\n  <div class=\"bsh-body\" id=\"bsh-body\"></div>\n  <form class=\"bsh-foot\" id=\"bsh-form\">\n    <input id=\"bsh-input\" type=\"text\" placeholder=\"Type your question…\" autocomplete=\"off\">\n    <button type=\"submit\" aria-label=\"Send\">➤</button>\n  </form>\n</div>";document.body.appendChild(wrap);

  var WA = "447424333739";
  var MAPS = "https://www.google.com/maps/search/?api=1&query=Glenfield+Business+Park+Philips+Road+Blackburn+BB1+5PF";
  var NOTE = '<span class="bsh-note">Prices may change – we\'ll confirm yours on WhatsApp.</span>';

  // Every answer: label, keywords (for typed questions), html, follow-up topics, WhatsApp message
  var T = {
    prices:{label:"💷 Prices",kw:["all options","see all","options","range","catalogue","what do you have","price","prices","cost","how much","cheap","cheapest","budget","£","pound"],
      html:"Here are our prices. Which type of sofa are you looking for?",
      next:["p_corner","p_ushape","p_sets","p_sofabed","p_armchair","p_beds","p_extras"],wa:"Hi! I'd like a price for a sofa."},
    p_corner:{label:"Corner sofas",kw:["corner","l shape","l-shape","verona","harrison","olympia","lilly","alaska","ashton","borius","madrid"],
      html:"<b>Corner sofas</b> (240 × 240 cm unless shown):<ul><li>Verona, Harrison, Olympia, Lilly Alaska, Lilly Corner – <b>£699</b></li><li>Verona 7 Seater Corner – <b>£899</b></li><li>Lilly L-Shape – <b>£649</b></li><li>Lilly Chaise – <b>£729</b></li><li>Ashton Corner – <b>£749</b> · Ashton Sofa – <b>£799</b></li><li>Borius Corner (260 × 260) – <b>£949</b> · 6 seater <b>£1,069</b></li><li>Madrid Corner (260 × 260) – <b>£999</b></li><li>Lilly Fixed Seat 5 seater corner – <b>£999</b></li></ul>Footstools and coffee tables are not included."+NOTE,
      next:["sizes","colours","delivery"],wa:"Hi! I'm interested in a corner sofa."},
    p_ushape:{label:"U-shape sofas",kw:["u shape","u-shape","ushape","bishop","big family","large"],
      html:"<b>U-shape sofas</b>:<ul><li>U-Shape – <b>£649</b></li><li>Bishop Mini U-Shape – <b>£649</b> (330 cm middle, 194 cm sides)</li><li>Lilly U-Shape – <b>£849</b> (290 cm middle, 160 cm sides)</li></ul>Great for big families. Footstools are not included."+NOTE,
      next:["sizes","colours","delivery"],wa:"Hi! I'm interested in a U-shape sofa."},
    p_sets:{label:"3+2 sofa sets",kw:["for both","both sofas","3 and 2","3 & 2","3+2","2+3","3 + 2","set","three seater","two seater","3 seater","2 seater","chesterfield","aurelia"],
      html:"<b>3+2 sets</b> – <b>the price is for both sofas</b>, the 3 seater and the 2 seater together:<ul><li>Harrison, Lilly Alaska, Olympia – <b>£699</b></li><li>Ashton Scatter Back – <b>£749</b></li><li>Lilly 2+3 – <b>£799</b></li><li>Aurelia Chesterfield – <b>£899</b></li><li>Chesterfield, Madrid, Lilly Fixed Seat – <b>£999</b></li><li>Chesterfield 3+2+1 – <b>£1,299</b></li><li>Chesterfield 4+3+2 – <b>£1,749</b> fabric / <b>£1,849</b> leather</li></ul>Want just one sofa? The Lilly 3 Seater is <b>£399</b> and the Borius 2 Seater with footstool is <b>£369</b>."+NOTE,
      next:["sizes","colours","delivery"],wa:"Hi! I'm interested in a 3+2 sofa set."},
    p_sofabed:{label:"Sofa beds",kw:["sofa bed with storage","storage","sofa bed","sofabed","sofa-bed","pull out","pull-out","guest bed","sleep"],
      html:"<b>Chesterfield sofa beds</b> – gold or chrome trim, same price:<ul><li>Corner sofa bed (260 × 260) – <b>£1,049</b></li><li>Chaise sofa bed – <b>£1,049</b></li><li>3+2 sofa bed set – <b>£1,049</b> for both</li><li>3 Seater Pull-Out Sofa Bed – <b>£1,049</b></li><li>6 seater corner sofa bed (260 × 310) – <b>£1,149</b></li></ul>Our sofa beds don't come with storage."+NOTE,
      next:["colours","delivery","payment"],wa:"Hi! I'm interested in a sofa bed."},
    p_armchair:{label:"Armchairs",kw:["armchair","arm chair","chair","cuddle","single seat"],
      html:"<b>Armchairs</b> (113 cm wide, 90 cm deep, 80 cm high):<ul><li>Verona – <b>£300</b> · Ashwin – <b>£300</b></li><li>Lilly – <b>£350</b></li><li>Ashton (cushions included) – <b>£400</b></li><li>Madrid – <b>£450</b> · Olympia Chesterfield – <b>£450</b></li></ul>A matching armchair can be made for your sofa in the same fabric."+NOTE,
      next:["colours","delivery"],wa:"Hi! I'm interested in an armchair."},
    p_beds:{label:"Beds",kw:["bed","beds","mattress","single","double","king","super king","headboard"],
      html:"<b>Beds</b> – mattress included in every price, 7 designs:<ul><li>Lilly Fluted Bed – from <b>£349</b></li><li>Lilly Arched Bed – from <b>£349</b></li><li>Chesterfield Bed – from <b>£359</b></li><li>Ashton Bed – from <b>£429</b></li><li>Sunburst Bed – from <b>£479</b></li><li>Aurelia Bed – from <b>£489</b></li><li>Ambassador Bed – from <b>£579</b></li></ul>Prices start at 3ft single. Every bed also comes in 4ft, 4ft6, 5ft king and 6ft super king, and custom sizes are made at no extra charge."+NOTE,
      next:["delivery","payment"],wa:"Hi! I'm interested in a bed. Size needed: "},
    p_extras:{label:"Footstools & tables",kw:["footstool","foot stool","stool","coffee table","table","ottoman","pouffe"],
      html:"Footstools and coffee tables are <b>never included</b> in a sofa price, even when they're in the photo. You can add them:<ul><li>Fixed Seat Stool – <b>£99</b></li><li>Footstool – <b>£119</b> (chrome or gold legs)</li><li>Square Glass-Top Coffee Table – <b>£199</b></li><li>Black velvet crystal-button coffee table – <b>£199</b></li><li>Chesterfield Glass-Top Coffee Table – <b>£249</b></li><li>Round Ottoman Coffee Table – <b>£299</b></li></ul>",
      next:["prices","delivery"],wa:"Hi! I'd like to add a footstool or coffee table."},

    sizes:{label:"📏 Sizes",kw:["size","sizes","measurement","measurements","dimension","dimensions","how big","width","wide","depth","deep","height","tall","cm","fit"],
      html:"<b>Standard sizes</b>:<ul><li>Verona, Olympia, Harrison: 3 seater <b>195 cm</b>, 2 seater <b>168 cm</b></li><li>Lilly models: 3 seater <b>185 cm</b>, 2 seater <b>157 cm</b></li><li>Chesterfield, Aurelia, Ashton, Madrid: 3 seater <b>220 cm</b>, 2 seater <b>187 cm</b></li><li>Corners: <b>240 × 240 cm</b> (Verona, Olympia, Harrison, Lilly) or <b>260 × 260 cm</b> (Chesterfield family, Borius)</li><li>U-Shape: <b>310 cm</b> middle, <b>190 cm</b> sides</li><li>Lilly U-Shape: <b>290 cm</b> middle, <b>160 cm</b> sides</li><li>Every sofa is <b>85 cm deep</b></li><li>Height: 71 cm with no legs, 76 cm on short legs, 81 cm on tall legs</li></ul>",
      next:["custom","prices","colours"],wa:"Hi! I have a question about sofa sizes."},
    custom:{label:"✂️ Custom size",kw:["custom","own size","my size","bigger","smaller","longer","shorter","extra seat","made to measure","my measurements","resize"],
      html:"Yes – every sofa is <b>made to order</b>, so we can make it to your size.<ul><li><b>Small size changes are free</b></li><li>Bigger changes, like adding an extra seat (about 56 cm), cost a little extra</li></ul>Send us your measurements on WhatsApp and we'll give you an exact price.",
      next:["sizes","colours","delivery"],wa:"Hi! I'd like a sofa made to my own size. My measurements are: "},

    colours:{label:"🎨 Fabrics & colours",kw:["fabric","fabrics","colour","colours","color","colors","velvet","chenille","plush","material","grey","cream","beige","black","green","blue","pink","sample","samples","swatch"],
      html:"Every sofa is made in <b>any fabric and colour you like</b> – <b>8 fabrics and 93 colours</b>. The colours on our photos are just examples.<br><br>You can see them all on our <b>Fabrics & Colours</b> page, or in person at our showroom. You can also <b>mix colours</b> – for example a contrasting 2 seater costs the same.<br><br>We don't post fabric samples, but we're happy to send you close-up photos on WhatsApp.",
      next:["showroom","prices","delivery"],wa:"Hi! Can you send me fabric and colour options?"},

    delivery:{label:"🚚 Delivery",kw:["deliver","delivery","deliveries","when","how long","how fast","quick","days","christmas","area","postcode","post code","london","manchester","birmingham","where do you deliver","ship","shipping","assemble","assembly","carry","install"],
      html:"<ul><li>🚚 <b>Free delivery</b> – carried into your room and <b>assembled free</b></li><li>⏱ <b>2–3 working days</b> once your fabric and colour are confirmed</li><li>📍 We deliver up to about <b>300–350 km from Blackburn</b> – London included</li><li>No deliveries on Sundays or Mondays</li></ul>Send us your postcode on WhatsApp and we'll confirm your delivery date.",
      next:["payment","old","prices"],wa:"Hi! Do you deliver to my area? My postcode is: "},
    old:{label:"♻️ Old sofa removal",kw:["old sofa","remove","removal","take away","dispose","get rid"],
      html:"Yes, our delivery team can take your old sofa away. The driver sets the price on the day, depending on how many pieces there are.",
      next:["delivery","payment"],wa:"Hi! Can you take my old sofa away?"},

    payment:{label:"💳 Payment",kw:["pay","payment","paying","deposit","upfront","up front","card","cash","bank","transfer","finance","klarna","paypal","instalment","installment","monthly","credit"],
      html:"<ul><li>💷 <b>No deposit – nothing up front</b></li><li>You pay <b>on delivery</b>, once you've seen your sofa and you're happy</li><li>Pay by <b>cash or bank transfer</b></li></ul>We don't offer card payment, finance, Klarna or monthly payments – that's how we keep our prices low.",
      next:["delivery","guarantee","order"],wa:"Hi! I have a question about payment."},

    showroom:{label:"📍 Showroom",kw:["where are you based","where are u","where r u","based","showroom","visit","see it","shop","store","address","where are you","location","located","blackburn","open","opening","hours","times","come in","sit on"],
      html:"You're welcome to visit our showroom and see the sofas in person 😊<br><br><b>Unit BZ3, Glenfield Business Park<br>Philips Road, Blackburn BB1 5PF</b><br><br>🕙 <b>Monday – Saturday, 10am – 10pm</b><br>Closed on Sunday<br><br>Please <b>message us before you visit</b>, so we can be ready for you.<br><br><a href=\""+MAPS+"\" target=\"_blank\" rel=\"noopener\">Open in Google Maps →</a>",
      next:["colours","delivery"],wa:"Hi! I'd like to visit your showroom."},

    guarantee:{label:"🛡 Guarantee & cancelling",kw:["guarantee","warranty","quality","frame","last","return","returns","refund","cancel","cancellation","broken","damage","problem"],
      html:"<ul><li>🛡 <b>1-year frame guarantee</b></li><li>Solid frames, made to order</li><li><b>Free to cancel</b> before production starts</li><li>Because every sofa is made to order, we can't take change-of-mind returns once it's being made</li><li>If anything is <b>faulty, damaged or not as described</b>, we repair, replace or refund it – and we collect it at our cost</li></ul>And remember – you only pay on delivery, once you're happy.",
      next:["payment","order"],wa:"Hi! I have a question about the guarantee."},

    legs:{label:"🦵 Legs & style",kw:["leg","legs","chrome","gold","wooden","wood","feet","gold base","button","buttons","cushion","cushions","fixed back","scatter","zip","recliner","reclining"],
      html:"<ul><li><b>Chrome legs</b> as standard – short (2 inch) or tall (4 inch)</li><li><b>Gold legs</b> are available for a small extra charge</li><li>Back cushions can be <b>fixed or loose (scatter)</b> – your choice</li><li>Gold fabric-covered buttons are free</li><li>A 2 seater can be made the <b>same depth</b> as its matching 3 seater</li><li>The Lilly Corner comes with matching scatter and bolster cushions free</li><li>Recliner options can be made – price on request</li></ul>Send us a photo of the style you like and we'll check it for you.",
      next:["colours","prices"],wa:"Hi! I have a question about legs and style options."},

    order:{label:"🛒 How to order",kw:["order","buy","purchase","how do i","book","reserve","checkout"],
      html:"Ordering is easy:<ol style=\"margin:6px 0;padding-left:18px\"><li>Tell us the sofa, size, fabric and colour on WhatsApp</li><li>Send your name, address, postcode and phone number</li><li>We confirm your delivery date – <b>2–3 working days</b></li><li>We deliver, carry it in and assemble it – then you pay</li></ol>Nothing to pay up front.",
      next:["payment","delivery"],wa:"Hi! I'd like to order a sofa."},

    contact:{label:"💬 Talk to us",kw:["contact","phone","call","number","whatsapp","speak","talk","human","person","email","message"],
      html:"Message us on WhatsApp – it's the quickest way to get an answer 😊<br><br>📱 <b>+44 7424 333739</b> (WhatsApp or call)<br>✉️ barkisofahub739@gmail.com<br>We reply 9am – 8pm (Fridays until 10pm).",
      next:["showroom","order"],wa:"Hi! I have a question."}
  };

  // ---- Extra common questions ----
  T.best={label:"🏆 Best sellers",kw:["best seller","bestseller","best selling","popular","most popular","favourite","favorite","most loved","top","best sofa"],
    html:"Our customers' favourites:<ul><li><b>Harrison Corner</b> – £699 (best seller)</li><li><b>Verona Corner</b> – £699 (best seller)</li><li><b>Lilly Corner</b> – £699 (best seller)</li><li><b>Lilly Fixed Seat</b> – £999 (best seller)</li><li><b>Lilly Alaska</b> – £699 (most loved)</li><li><b>Ashton Sofa</b> – £799 (most loved)</li></ul>For big families, the <b>U-Shape</b> (£649) and <b>Lilly U-Shape</b> (£849) are the favourites.",
    next:["recommend","colours","delivery"],wa:"Hi! Can you send me photos of your best sellers?"};
  T.small={label:"🏠 Small room",kw:["small room","small space","small living","flat","apartment","tiny","narrow room","compact","small sofa"],
    html:"For a smaller room, these work well:<ul><li><b>Borius 2 Seater + footstool</b> – £369 (185 cm)</li><li><b>Lilly 3 Seater</b> – £399 (185 cm)</li><li><b>Lilly L-Shape</b> – £649</li><li><b>3+2 sets</b> from £699 – Lilly widths are the slimmest (185 + 157 cm)</li></ul>Every sofa can also be made <b>smaller to fit your room</b> – small size changes are free. Send us your wall measurements on WhatsApp.",
    next:["custom","recommend","sizes"],wa:"Hi! I need a sofa for a small room. My wall measurement is: "};
  T.family={label:"👨‍👩‍👧‍👦 Big family",kw:["big family","large family","family","lots of people","many people","seats","seater","guests","large room","big room","big sofa","7 seater","6 seater"],
    html:"For big families and large rooms:<ul><li><b>U-Shape</b> – £649</li><li><b>Bishop Mini U-Shape</b> – £649</li><li><b>Lilly U-Shape</b> – £849</li><li><b>Verona 7 Seater Corner</b> – £899</li><li><b>Madrid 6 seater corner</b> – £1,000 · 7 seater £1,150</li><li><b>Borius 6 seater corner</b> – £1,069</li></ul>Need even more seats? We can add an extra seat to most sofas.",
    next:["recommend","custom","delivery"],wa:"Hi! I need a big sofa for my family."};
  T.kids={label:"🐶 Kids & pets",kw:["kid","kids","children","child","pet","pets","dog","cat","stain","stains","spill","durable","hard wearing","hard-wearing","easy clean","wash","washable","clean","cleaning","zip","zips","removable cover","covers"],
    html:"Our fabrics are <b>washable</b>, and we can add <b>zips to the cushions</b> so the covers come off for cleaning.<br><br>Tell us about your home (kids, pets, how much use it gets) on WhatsApp and we'll suggest the best fabric for you.",
    next:["colours","recommend"],wa:"Hi! I have kids/pets – which fabric would you recommend?"};
  T.comfort={label:"😌 Comfort",kw:["comfort","comfortable","comfy","soft","firm","hard","sink","sag","filling","foam core","have foam","cushions have","foam","fibre","fiber","cushion filling","support"],
    html:"Seats are built from <b>foam with a fibre layer</b> on top, so they're supportive without feeling hard. If you prefer <b>softer or firmer</b> seats, tell us when you order and we'll adjust the fill.<br><br>The best way to choose is to <b>sit on them at our showroom</b> in Blackburn (Mon–Sat, 10am–10pm).",
    next:["showroom","recommend"],wa:"Hi! I'd like a comfortable sofa. I prefer seats that are: "};
  T.deals={label:"🏷 Offers",kw:["discount","offer","offers","deal","deals","sale","cheaper","black friday","promo","code","coupon","voucher","price match"],
    html:"Our prices are already low because there's no middleman markup and nothing to pay up front.<br><br>Message us on WhatsApp to ask about any current offers 😊",
    next:["prices","best"],wa:"Hi! Do you have any offers at the moment?"};
  T.xmas={label:"📅 Need it by a date?",kw:["christmas","xmas","before christmas","new year","holiday","festive","by a date","deadline","moving in"],
    html:"We deliver in <b>2–3 working days</b> once your fabric and colour are confirmed. If you need your sofa by a certain day, tell us on WhatsApp and we'll check it for you before you order.<br><br>Our Christmas offer has now ended, so our normal prices apply.",
    next:["delivery","order"],wa:"Hi! I need a sofa by this date: "};
  T.access={label:"🚪 Stairs & access",kw:["stairs","upstairs","floor","lift","narrow","doorway","door","hallway","fit through","access","flat on"],
    html:"Our team carries the sofa into your room and assembles it there, and corner sofas come in sections.<br><br>If you have narrow stairs or a tight doorway, send us the measurements on WhatsApp and we'll check it fits before we make it.",
    next:["delivery","sizes"],wa:"Hi! Will a sofa fit through my door/stairs? Measurements: "};
  T.armmatch={label:"🪑 Matching armchair",kw:["matching","match","set with chair","complete the look","3+2+1"],
    html:"Yes – we can make a <b>matching armchair</b> in the same fabric and colour as your sofa. Armchairs are from <b>£300</b>.",
    next:["p_armchair","prices"],wa:"Hi! I'd like a matching armchair with my sofa."};
  T.made={label:"🔨 Made to order",kw:["made to order","how is it made","where is it made","handmade","quality","solid","wood","frame made","built","make"],
    html:"Every Barki sofa is <b>made to order</b> for you once you choose the fabric and colour – that's why you can pick any size, fabric and colour.<ul><li>Solid hardwood frames</li><li>Foam and fibre seats, so they keep their shape</li><li>1-year frame guarantee</li><li>Ready in 2–3 working days</li></ul>",
    next:["guarantee","colours"],wa:"Hi! I have a question about how your sofas are made."};

  // ---- "Help me choose" recommender ----
  var P=[
    {n:"Borius 2 Seater + footstool",p:369,s:"small",c:0},
    {n:"Lilly 3 Seater",p:399,s:"small",c:0},
    {n:"Lilly L-Shape",p:649,s:"small medium",c:0},
    {n:"Harrison 2+3 set",p:699,s:"small",c:0,b:1},
    {n:"Olympia 2+3 set",p:699,s:"small",c:0},
    {n:"Lilly Alaska 2+3 set",p:699,s:"small",c:0,b:1},
    {n:"Harrison Corner (240 × 240)",p:699,s:"medium",c:0,b:2},
    {n:"Verona Corner (240 × 240)",p:699,s:"medium",c:0,b:2},
    {n:"Lilly Corner (240 × 240)",p:699,s:"medium",c:0,b:2},
    {n:"Lilly Alaska Corner (240 × 240)",p:699,s:"medium",c:0,b:1},
    {n:"Olympia Corner (240 × 240)",p:699,s:"medium",c:0},
    {n:"Lilly Chaise",p:729,s:"small medium",c:0},
    {n:"Ashton Corner",p:749,s:"medium",c:0},
    {n:"Ashton Sofa",p:799,s:"medium",c:0,b:1},
    {n:"Borius Corner (260 × 260)",p:949,s:"medium",c:0},
    {n:"Lilly Fixed Seat corner",p:999,s:"medium",c:0,b:2},
    {n:"U-Shape (310 cm)",p:649,s:"big",c:0,b:1},
    {n:"Bishop Mini U-Shape (330 cm)",p:649,s:"big",c:0},
    {n:"Lilly U-Shape (290 cm)",p:849,s:"big",c:0,b:1},
    {n:"Verona 7 Seater Corner",p:899,s:"big",c:0},
    {n:"Madrid 6 seater corner",p:1000,s:"big",c:1},
    {n:"Borius 6 seater corner",p:1069,s:"big",c:0},
    {n:"Madrid 7 seater corner",p:1150,s:"big",c:1},
    {n:"Aurelia Chesterfield 3+2",p:899,s:"small",c:1},
    {n:"Chesterfield 3+2",p:999,s:"small",c:1},
    {n:"Madrid 3+2",p:999,s:"small",c:1},
    {n:"Madrid Corner (260 × 260)",p:999,s:"medium",c:1},
    {n:"Chesterfield 3+2+1 set",p:1299,s:"big",c:1},
    {n:"Chesterfield 4+3+2 set",p:1749,s:"big",c:1},
    {n:"Chesterfield Corner Sofa Bed",p:1049,s:"bed",c:1},
    {n:"Chesterfield Chaise Sofa Bed",p:1049,s:"bed",c:1},
    {n:"Chesterfield 3+2 Sofa Bed",p:1049,s:"bed",c:1},
    {n:"Chesterfield 3 Seater Pull-Out Sofa Bed",p:1049,s:"bed",c:1},
    {n:"6 seater Corner Sofa Bed (260 × 310)",p:1149,s:"bed",c:1}
  ];
  var R={};
  T.recommend={label:"⭐ Help me choose",kw:["recommend","recommendation","which sofa","what sofa","suggest","suggestion","help me choose","help me pick","advice","advise","best for me","not sure","confused","which one","choose"],
    html:"",next:[],wa:""};
  function q(text,opts,cb){add(text);var w=document.createElement("div");w.className="bsh-chips";
    opts.forEach(function(o){var c=document.createElement("button");c.type="button";c.className="bsh-chip";c.textContent=o[0];
      c.onclick=function(){add(o[0],true);cb(o[1]);};w.appendChild(c);});body.appendChild(w);scroll();}
  function recommend(){R={};
    q("Happy to help you choose! 😊 First – what do you need it for?",
      [["Small room or flat","small"],["Average living room","medium"],["Big family / large room","big"],["A sofa bed for guests","bed"]],
      function(v){R.s=v;
        if(v==="bed"){askBudget();return;}
        q("Which style do you like?",[["Modern","m"],["Classic buttoned Chesterfield","c"],["Not sure – show me both","x"]],
          function(st){R.c=st;askBudget();});});}
  function askBudget(){q("And roughly what's your budget?",[["Up to £500",500],["Up to £750",750],["Up to £1,000",1000],["Any budget",99999]],
    function(b){R.b=b;result();});}
  function result(){
    var list=P.filter(function(x){return x.s.indexOf(R.s)>-1&&(R.s==="bed"||R.c==="x"||(R.c==="c")===!!x.c);});
    var fit=list.filter(function(x){return x.p<=R.b;});
    fit.sort(function(a,b){return (b.b||0)-(a.b||0)||a.p-b.p;});
    var txt;
    if(fit.length){var top=fit.slice(0,4);
      txt="Here's what I'd recommend for you:<ul>"+top.map(function(x){return "<li><b>"+x.n+"</b> – £"+x.p.toLocaleString("en-GB")+(x.b===2?" ⭐ best seller":x.b===1?" 💚 customer favourite":"")+"</li>";}).join("")+
        "</ul>All made to order in any fabric and colour, with free delivery and assembly in 2–3 working days. Nothing to pay up front."+NOTE;
      add(txt);buy();wa("Hi! I'm interested in: "+top.map(function(x){return x.n;}).join(", ")+". Can you send me photos?","Send me photos on WhatsApp");}
    else{list.sort(function(a,b){return a.p-b.p;});var c=list[0];
      add("Our most affordable option for that is the <b>"+c.n+"</b> at <b>£"+c.p.toLocaleString("en-GB")+"</b>.<br><br>Tell us your budget on WhatsApp – we'll do our best to find you something that fits."+NOTE);
      wa("Hi! I'm looking for a sofa. My budget is: ");}
    chips(["colours","delivery","payment"]);homeChip();scroll();}


  T.included={label:"✅ What's included",kw:["included","include","what do i get","what's in the price","whats in the price","more info","more information","info on this","details","tell me more"],
    html:"Every price includes:<ul><li>The sofa made to order in <b>your choice of fabric and colour</b></li><li><b>Free delivery</b>, carried into your room</li><li><b>Free assembly</b>, and we take the packaging away</li><li>1-year frame guarantee</li></ul><b>Not included:</b> footstools and coffee tables, even if they're in the photo.<br><br>The price we confirm on WhatsApp is the price you pay – nothing up front, you pay on delivery.",
    next:["prices","delivery","payment"],wa:"Hi! Can I get more info on this sofa?"};
  T.facing={label:"↔️ Left or right corner",kw:["left","right","left hand","right hand","other side","other way","which side","facing","chaise side","mirror"],
    html:"We can make any corner, chaise or L-shape <b>left or right-hand</b> – no extra charge.<br><br>Stand facing the sofa: if the long side or chaise is on your <b>right</b>, it's right-hand; on your <b>left</b>, it's left-hand. Not sure? Send us a photo of your room and we'll help.",
    next:["sizes","custom"],wa:"Hi! I need a corner sofa facing this way: "};
  T.leather={label:"Leather",kw:["leather","faux leather","pu"],
    html:"Our sofas are made in <b>fabric</b> – 8 fabrics and 93 colours. The <b>Chesterfield 4+3+2 set</b> is also available in leather for <b>£1,849</b>.",
    next:["colours","p_sets"],wa:"Hi! I'm interested in a leather sofa."};
  T.trust={label:"🤝 Can I trust you?",kw:["trustpilot","trust pilot","safe to pay","is it safe","trust","legit","genuine","scam","real company","safe to buy","reviews","review","reliable"],
    html:"Totally fair question 😊<ul><li>You pay <b>nothing up front</b> – only on delivery, after you've seen your sofa and you're happy</li><li>Our showroom is at <b>Unit BZ3, Glenfield Business Park, Blackburn BB1 5PF</b> – you can visit, just message us first</li><li>Your legal rights under the Consumer Rights Act apply in full</li></ul>Our reviews are on our <b>Google</b> profile – we don't have a Trustpilot page, so reviews there are about a different company.",
    next:["payment","showroom","guarantee"],wa:"Hi! I'd like to know more before I order."};
  T.photo={label:"📷 Copy a sofa from a photo",kw:["photo","picture","pic","this one","like this","same as","similar","copy","another shop","seen somewhere","instagram","tiktok","pinterest"],
    html:"Send us the photo on WhatsApp! We'll tell you honestly whether we can make it, or which of our sofas is the closest match, with a price.",
    next:["prices","custom"],wa:"Hi! Can you make a sofa like this photo? "};
  T.later={label:"📅 Delivery on a later date",kw:["later","next month","next week","moving","move house","new house","new home","specific date","particular date","date","hold","reserve","january"],
    html:"No problem! Tell us the date you need it and the address, and we'll deliver it then – even to your <b>new home</b> if you're moving. Nothing to pay until it arrives.",
    next:["delivery","order"],wa:"Hi! I'd like a sofa delivered on this date: "};
  T.pieces={label:"🧩 Buy one piece only",kw:["just buy the","just want the","just the","only the","on its own","separately","single sofa","one sofa","3 seater only","2 seater only","add later","buy later"],
    html:"Yes, you can buy pieces separately. For example the <b>Lilly 3 Seater</b> is <b>£399</b> on its own. Tell us which piece you want and we'll quote it.<br><br>Adding a piece later? Tell us – we'll note your exact fabric and colour (shades can vary slightly between fabric batches).",
    next:["p_sets","prices"],wa:"Hi! I'd like to buy just one piece: "};
  T.roomsize={label:"📐 Will it fit my room?",kw:["fit my room","fit in my room","fit","room size","how much space","space","measure","measuring","enough room","walkway","too big"],
    html:"A quick guide:<ul><li>A standard <b>240 × 240 cm corner</b> suits a room of about <b>3.5 × 3.5 m</b> or more</li><li>A <b>U-shape</b> needs about <b>4.5 × 4 m</b></li><li>Leave about <b>75 cm</b> to walk past, and 45 cm to a coffee table</li></ul>Send us your wall measurements on WhatsApp and we'll tell you honestly what fits – we can make it smaller for free.",
    next:["custom","access","sizes"],wa:"Hi! Will a sofa fit my room? My walls are: "};
  T.clean={label:"🧽 Cleaning & care",kw:["how do i clean","clean it","cleaning tips","care","look after","stain","spilt","spilled","marks","vacuum","flattened","pile"],
    html:"Easy care tips:<ul><li>Vacuum weekly with a soft brush</li><li>Blot spills straight away with a clean dry cloth</li><li>For marks, dab with a barely damp cloth and a drop of mild washing-up liquid</li><li>Flattened velvet? Steam lightly and brush the pile back up</li></ul>We can also add zips so cushion covers come off.",
    next:["kids","colours"],wa:"Hi! I have a question about caring for my sofa."};
  T.screen={label:"🎨 Colour on screen",kw:["look different","on screen","exact shade","true colour","real colour","darker","lighter","close up","close-up"],
    html:"Every screen shows colour a little differently. If the exact shade matters, ask us on WhatsApp – we'll send you <b>close-up photos</b> of the real fabric, or come and see the fabrics at our showroom.",
    next:["colours","showroom"],wa:"Hi! Can you send close-up photos of this colour: "};
  T.sleep={label:"😴 Sleeping on a sofa bed",kw:["every night","sleep on","comfortable to sleep","mattress in sofa bed","how does the bed","open","opened","storage"],
    html:"Our Chesterfield sofa beds are <b>real sofa beds</b> – the seat pulls out into a flat sleeping surface. The <b>3 Seater Pull-Out</b> has its own mattress on a metal frame.<br><br>They're perfect for guests and occasional nights. If someone will sleep on it every night, a proper bed will be more comfortable – we'd rather tell you now. Our sofa beds don't have storage.",
    next:["p_sofabed","p_beds"],wa:"Hi! I have a question about the sofa beds."};
  T.fire={label:"🔥 Fire safety",kw:["fire","fire safety","fire label","flame","regulations"],
    html:"Ask us on WhatsApp and we'll confirm the fire safety details for the exact sofa and fabric you choose.",
    next:["made","guarantee"],wa:"Hi! I have a question about fire safety for this sofa: "};


  T.see={label:"👀 See it before buying",kw:["see it before","before i buy","before buying","not able to see","can't see","cant see","video call","video","facetime","in person","come out","come to measure","measure for me","home visit"],
    html:"Here's how you can be sure before you buy:<ul><li>Visit our <b>showroom</b> in Blackburn (Mon–Sat, 10am–10pm)</li><li>Ask us on WhatsApp for <b>photos of finished sofas</b> and close-ups of the fabric</li><li>You only pay <b>on delivery</b>, after you've checked your sofa</li></ul>Want a video call, or help measuring? Ask us on WhatsApp and we'll see what we can arrange.",
    next:["showroom","roomsize","payment"],wa:"Hi! I'd like to see the sofa before I buy. Can we arrange "};

  var HOME = ["order_now","recommend","best","prices","sizes","custom","colours","delivery","payment","showroom","guarantee","order","contact","more"];
  T.order_now={label:"🛒 Get my price",kw:["get my price","order now","quote","place an order","i want to order","i would like to order","ready to order"],html:"",next:[],wa:""};
  T.more={label:"➕ More questions",kw:[],html:"Here are more things customers ask us:",next:["included","see","roomsize","facing","small","family","kids","comfort","clean","legs","p_extras","pieces","later","old","access","armmatch","photo","leather","screen","sleep","xmas","deals","trust","made","fire"],wa:"Hi! I have a question."};

  var body=document.getElementById("bsh-body"),panel=document.getElementById("bsh-panel"),
      btn=document.getElementById("bsh-btn"),nudge=document.getElementById("bsh-nudge"),
      form=document.getElementById("bsh-form"),input=document.getElementById("bsh-input");

  function waLink(t){return "https://wa.me/"+WA+"?text="+encodeURIComponent(t);}
  function add(html,me){var d=document.createElement("div");d.className="bsh-msg"+(me?" me":"");d.innerHTML=html;body.appendChild(d);return d;}
  function chips(ids){var w=document.createElement("div");w.className="bsh-chips";
    ids.forEach(function(id){var c=document.createElement("button");c.type="button";c.className="bsh-chip";c.textContent=T[id].label;
      c.onclick=function(){show(id,true);};w.appendChild(c);});body.appendChild(w);}
  function buy(product){var b=document.createElement("button");b.type="button";b.className="bsh-buy";b.innerHTML="🛒 Get my price &amp; order";
    b.onclick=function(){order(product);};body.appendChild(b);}
  function order(product){
    if(typeof window.openQualify==="function"){panel.classList.remove("open");btn.style.display="none";window.openQualify(product||"");
      var ov=document.getElementById("qzOverlay");
      if(ov&&window.MutationObserver){var mo=new MutationObserver(function(){if(!ov.classList.contains("open")){btn.style.display="flex";mo.disconnect();}});mo.observe(ov,{attributes:true,attributeFilter:["class"]});}
      else{btn.style.display="flex";}}
    else{window.open(waLink("Hi! I'd like to order"+(product?": "+product:"")+"."),"_blank","noopener");}}
  function wa(text,label){var a=document.createElement("a");a.className="bsh-wa";a.href=waLink(text);a.target="_blank";a.rel="noopener";
    a.innerHTML="💬 "+(label||"Chat with us on WhatsApp");body.appendChild(a);}
  function scroll(){body.scrollTop=body.scrollHeight;}
  function show(id,asked){var t=T[id];if(asked)add(t.label.replace(/^[^A-Za-z0-9£]+/,""),true);
    if(id==="recommend"){recommend();return;}
    if(id==="order_now"){add("Great! Fill in this short form – your price is worked out as you go, and it opens WhatsApp with everything ready 😊");buy();scroll();order();return;}
    add(t.html);if(id!=="more"){buy();wa(t.wa);}chips(t.next);homeChip();scroll();}
  function homeChip(){var w=body.lastChild;var c=document.createElement("button");c.type="button";c.className="bsh-chip";c.textContent="↩ Other questions";
    c.onclick=function(){add("Other questions",true);add("What else would you like to know?");chips(HOME);scroll();};w.appendChild(c);}
  function start(){body.innerHTML="";add("Hi! 👋 Welcome to <b>Barki Sofa Hub</b>.<br>Ask me anything about our sofas, or tap a topic below.");chips(HOME);}

  function match(q){q=" "+q.toLowerCase().replace(/[?!.,]/g," ")+" ";var best=null,score=0;
    Object.keys(T).forEach(function(id){var s=0;T[id].kw.forEach(function(k){if(q.indexOf(k)>-1)s+=k.length;});if(id==="prices")s=s/2;
      if(s>score){score=s;best=id;}});return best;}

  form.onsubmit=function(e){e.preventDefault();var q=input.value.trim();if(!q)return;input.value="";add(q.replace(/</g,"&lt;"),true);
    var id=match(q);
    if(id==="recommend"){recommend();return;}
    if(id==="order_now"){order();return;}
    if(id){add(T[id].html);buy();wa(T[id].wa);chips(T[id].next);homeChip();}
    else{add("Good question! I don't have that answer here, but our team will reply quickly on WhatsApp 😊");
      wa("Hi! "+q,"Ask this on WhatsApp");chips(HOME);}
    scroll();};

  function open(){panel.classList.add("open");btn.style.display="none";nudge.style.display="none";if(!body.children.length)start();}
  btn.onclick=open;nudge.onclick=function(e){if(e.target.className!=="bsh-x")open();};
  nudge.querySelector(".bsh-x").onclick=function(e){e.stopPropagation();nudge.style.display="none";};
  document.getElementById("bsh-close").onclick=function(){panel.classList.remove("open");btn.style.display="flex";};
  document.getElementById("bsh-home").onclick=start;
  setTimeout(function(){if(!panel.classList.contains("open"))nudge.style.display="block";},6000);
  // Sit above the site's sticky bottom bars (product "Enquire" bar, homepage bar, cookie bar) so nothing is covered.
  function lift(){var h=0;document.querySelectorAll(".pbar,.stickybar,.cookiebar").forEach(function(el){var cs=getComputedStyle(el);if(cs.display==="none"||cs.visibility==="hidden")return;
    var r=el.getBoundingClientRect();if(r.height>0&&r.top<window.innerHeight&&r.bottom>window.innerHeight-40)h=Math.max(h,window.innerHeight-r.top);});
    btn.style.bottom=(18+h)+"px";nudge.style.bottom=(104+h)+"px";}
  lift();window.addEventListener("scroll",lift,{passive:true});window.addEventListener("resize",lift);setInterval(lift,1500);

})();
