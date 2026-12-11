/* KW Home Design – gemeinsames Mobile-Menü (design2, design4, design5, v3)
   Einbindung: <script src="../assets/mnav.js" defer
     data-links="#hdr nav a"          Links für das Menü (aus der Desktop-Navigation)
     data-burger=".burger"            vorhandener Menü-Button (optional)
     data-create="#hdr .wrap"         oder: hier einen Button anlegen (optional)
     data-cta="#kontakt"              Ziel des roten Buttons
     data-bp="1020"></script>         ab dieser Breite abwärts aktiv
*/
(function () {
  var S = document.currentScript, D = S.dataset, BP = +(D.bp || 1020);
  var LOGO = D.logo || '../design2/img/kw-logo-negativ.svg';
  var css = `
.kwm-btn{display:none;width:46px;height:46px;border-radius:50%;border:1px solid rgba(255,255,255,.28);background:rgba(255,255,255,.06);cursor:pointer;place-items:center;flex-shrink:0;padding:0}
.kwm-btn i{display:block;width:18px;height:2px;background:#fff;position:relative;border-radius:2px}
.kwm-btn i::before,.kwm-btn i::after{content:"";position:absolute;left:0;width:18px;height:2px;background:#fff;border-radius:2px}
.kwm-btn i::before{top:-6px}.kwm-btn i::after{top:6px}
@media(max-width:${BP}px){.kwm-btn{display:grid}}
.kwm{position:fixed;inset:0;z-index:100000;background:#0A0A0A;color:#fff;display:flex;flex-direction:column;padding:14px 22px calc(22px + env(safe-area-inset-bottom));overflow-y:auto;overscroll-behavior:contain;visibility:hidden;opacity:0;transition:opacity .35s ease,visibility .35s;font-family:Inter,system-ui,sans-serif}
.kwm.on{visibility:visible;opacity:1}
.kwm::before{content:"";position:absolute;right:-90px;top:118px;width:210px;height:2px;background:#DA1522;transform:rotate(-28deg);opacity:.55;pointer-events:none}
.kwm-top{display:flex;justify-content:space-between;align-items:center;min-height:84px;flex-shrink:0}
.kwm-top img{height:62px;width:auto;display:block}
.kwm-x{width:46px;height:46px;border-radius:50%;border:1px solid rgba(255,255,255,.28);background:none;cursor:pointer;display:grid;place-items:center;padding:0;transition:background .3s,border-color .3s}
.kwm-x:hover{background:#DA1522;border-color:#DA1522}
.kwm-x svg{width:18px;height:18px;stroke:#fff;stroke-width:2;fill:none;stroke-linecap:round}
.kwm-kick{margin:26px 0 6px;font-size:11px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:#8C8C8C;display:flex;align-items:center;gap:10px}
.kwm-kick::before{content:"";width:22px;height:2px;background:#DA1522}
.kwm-nav{display:flex;flex-direction:column}
.kwm-nav a{display:grid;grid-template-columns:34px 1fr 22px;align-items:center;padding:15px 0;border-bottom:1px solid rgba(255,255,255,.1);color:#fff;text-decoration:none;opacity:0;transform:translateY(16px);transition:opacity .45s ease,transform .5s cubic-bezier(.2,.7,.2,1),color .25s;transition-delay:0s}
.kwm.on .kwm-nav a{opacity:1;transform:none;transition-delay:calc(.08s + var(--i)*.05s)}
.kwm-nav a small{font-size:12px;font-weight:600;color:#DA1522;letter-spacing:.06em}
.kwm-nav a span{font-family:Outfit,Inter,sans-serif;font-weight:300;font-size:clamp(26px,8vw,34px);line-height:1.1;letter-spacing:-.01em}
.kwm-nav a svg{width:20px;height:20px;stroke:rgba(255,255,255,.45);stroke-width:1.8;fill:none;stroke-linecap:round;stroke-linejoin:round;transition:stroke .25s,transform .3s}
.kwm-nav a:hover svg,.kwm-nav a:active svg{stroke:#DA1522;transform:translateX(4px)}
.kwm-bot{margin-top:auto;padding-top:26px;display:flex;flex-direction:column;gap:12px;opacity:0;transform:translateY(16px);transition:opacity .45s ease .1s,transform .5s ease .1s}
.kwm.on .kwm-bot{opacity:1;transform:none;transition-delay:.35s}
.kwm-cta{display:flex;justify-content:center;align-items:center;gap:12px;background:#DA1522;color:#fff;text-decoration:none;border-radius:999px;padding:18px 24px;font-weight:600;font-size:14px;letter-spacing:.14em;text-transform:uppercase}
.kwm-cta svg{width:16px;height:16px;stroke:#fff;stroke-width:2.2;fill:none;stroke-linecap:round;stroke-linejoin:round}
.kwm-ct{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.kwm-ct a{display:flex;gap:9px;align-items:center;padding:11px 11px;border-radius:16px;background:#161616;border:1px solid rgba(255,255,255,.08);color:#fff;text-decoration:none;min-width:0}
.kwm-ct a.w{grid-column:1/-1}
.kwm-ct i{flex:none;width:30px;height:30px;border-radius:10px;background:rgba(218,21,34,.14);display:grid;place-items:center}
.kwm-ct i svg{width:16px;height:16px;stroke:#FF3B47;stroke-width:1.8;fill:none;stroke-linecap:round;stroke-linejoin:round}
.kwm-ct b{display:block;font-size:12.5px;font-weight:600;line-height:1.25}
.kwm-ct em{display:block;font-style:normal;font-size:12px;color:#A3A3A3;letter-spacing:0;overflow-wrap:anywhere}
.kwm-ct a>span{min-width:0}
@media(max-width:400px){.kwm-ct{grid-template-columns:1fr;gap:8px}.kwm-ct a{padding:10px 12px}.kwm-ct a>span{display:flex;justify-content:space-between;align-items:baseline;gap:10px;flex:1}}
html.kwm-lock,html.kwm-lock body{overflow:hidden!important}
@media(prefers-reduced-motion:reduce){.kwm,.kwm-nav a,.kwm-bot{transition:none!important}}
`;
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var ARR = '<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  var TEL = '<svg viewBox="0 0 24 24"><path d="M5 3.5h3.2l1.6 4.2-2.1 1.3a11 11 0 0 0 5.3 5.3l1.3-2.1 4.2 1.6V17a2.5 2.5 0 0 1-2.7 2.5A16 16 0 0 1 3.5 6.2 2.5 2.5 0 0 1 5 3.5z"/></svg>';
  var MAIL = '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>';

  function init() {
    var links = [].slice.call(document.querySelectorAll(D.links || 'header nav a'));
    var seen = {}, items = [];
    links.forEach(function (a) { var h = a.getAttribute('href'), t = (a.textContent || '').trim(); if (!h || !t || seen[h]) return; seen[h] = 1; items.push([h, t]); });
    var cta = D.cta || '#kontakt';
    if (!items.some(function (x) { return x[0] === cta; })) items.push([cta, 'Kontakt']);

    var m = document.createElement('div');
    m.className = 'kwm'; m.id = 'kwm'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-label', 'Menü'); m.setAttribute('aria-hidden', 'true');
    m.innerHTML =
      '<div class="kwm-top"><a href="#top" data-close aria-label="KW Home Design – nach oben"><img src="' + LOGO + '" alt="KW Home Design"></a>' +
      '<button class="kwm-x" type="button" data-close aria-label="Menü schließen"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>' +
      '<p class="kwm-kick">Menü</p>' +
      '<nav class="kwm-nav">' + items.map(function (x, i) { return '<a href="' + x[0] + '" data-close style="--i:' + i + '"><small>0' + (i + 1) + '</small><span>' + x[1] + '</span>' + ARR + '</a>'; }).join('') + '</nav>' +
      '<div class="kwm-bot"><a class="kwm-cta" href="' + cta + '" data-close>Kostenlos anfragen ' + ARR + '</a>' +
      '<div class="kwm-ct">' +
      '<a href="tel:+4974852830609"><i>' + TEL + '</i><span><b>Empfingen</b><em>07485 2830 609</em></span></a>' +
      '<a href="tel:+4971349069440"><i>' + TEL + '</i><span><b>Lehrensteinsfeld</b><em>07134 9069 440</em></span></a>' +
      '<a class="w" href="mailto:info@kw-homedesign.de"><i>' + MAIL + '</i><span><b>München · E-Mail</b><em>info@kw-homedesign.de</em></span></a>' +
      '</div></div>';
    document.body.appendChild(m);

    var btn;
    if (D.burger && document.querySelector(D.burger)) {
      var old = document.querySelector(D.burger); btn = old.cloneNode(true); old.parentNode.replaceChild(btn, old);
      btn.classList.remove('open', 'on');
    } else if (D.create && document.querySelector(D.create)) {
      btn = document.createElement('button'); btn.type = 'button'; btn.className = 'kwm-btn'; btn.innerHTML = '<i></i>';
      document.querySelector(D.create).appendChild(btn);
    }
    if (!btn) return;
    btn.setAttribute('aria-label', 'Menü öffnen'); btn.setAttribute('aria-controls', 'kwm'); btn.setAttribute('aria-expanded', 'false');

    var last = null;
    function open() { last = document.activeElement; m.classList.add('on'); m.setAttribute('aria-hidden', 'false'); btn.setAttribute('aria-expanded', 'true'); document.documentElement.classList.add('kwm-lock'); if (window.lenis && window.lenis.stop) window.lenis.stop(); setTimeout(function () { var x = m.querySelector('.kwm-x'); x && x.focus({ preventScroll: true }); }, 60); }
    function close() { m.classList.remove('on'); m.setAttribute('aria-hidden', 'true'); btn.setAttribute('aria-expanded', 'false'); document.documentElement.classList.remove('kwm-lock'); if (window.lenis && window.lenis.start) window.lenis.start(); if (last && last.focus) last.focus({ preventScroll: true }); }
    window.KWM = { open: open, close: close };
    btn.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); m.classList.contains('on') ? close() : open(); });
    m.addEventListener('click', function (e) {
      var c = e.target.closest('[data-close]'); if (!c) return;
      var h = c.getAttribute('href');
      close();
      if (h && h.charAt(0) === '#') {
        e.preventDefault();
        var t = h === '#top' ? document.body : document.querySelector(h);
        setTimeout(function () { if (!t) return; var y = h === '#top' ? 0 : t.getBoundingClientRect().top + scrollY - 70; window.scrollTo({ top: y, behavior: 'smooth' }); }, 120);
      }
    });
    addEventListener('keydown', function (e) { if (e.key === 'Escape' && m.classList.contains('on')) close(); });
    addEventListener('resize', function () { if (innerWidth > BP && m.classList.contains('on')) close(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
