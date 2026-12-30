/* Platinum Motorcycles: language, bikes for sale, sell form, WhatsApp. The bikes come from data.js and /admin. */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var H = document.documentElement, R = H.dataset.r || '', RM = matchMedia('(prefers-reduced-motion: reduce)').matches, D = window.PLT;
  var ar = function () { return H.lang === 'ar'; }, tr = function (e, a) { return ar() ? a : e; }, tx = function (o) { return (o && (ar() ? o.ar || o.en : o.en || o.ar)) || ''; };
  var esc = function (v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var get = function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, put = function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} };
  var track = function (n, p) { if (window.va) window.va('event', { name: n, data: p }); };
  var url = function (i) { return /^(https?:|data:)/.test(i) ? i : R + i; }, L = function () { return D.menu.filter(function (b) { return !b.hidden; }).sort(function (a, b) { return !!a.sold - !!b.sold; }); };
  var nm = function (b) { return ar() && b.nameAr ? b.nameAr : b.name; }, full = function (b) { return (b.brand ? b.brand + ' ' : '') + nm(b); };
  var has = function (n) { return n != null && n !== '' && !isNaN(n); }, num = function (n) { return (+n).toLocaleString('en-US'); };
  var price = function (b) { return b.sold ? tr('Sold', 'انباعت') : has(b.price) ? '\u2066$' + num(b.price) + '\u2069' : tr('Ask for the price', 'اسأل عن السعر'); };
  var cond = function (b) { return !b.cond ? '' : b.cond === 'new' ? tr('New', 'جديد') : tr('Used', 'مستعمل'); };
  var wa = function (t, n) { return 'https://wa.me/' + (n === '' ? '' : String(D.info.wa).replace(/\D/g, '')) + '?text=' + encodeURIComponent(t); };
  var link = function (b) { return location.origin + '/showroom/#' + b.id; };
  var img = function (p, a, lazy) { return '<div class="im">' + (p ? '<img src="' + esc(url(p)) + '" alt="' + esc(a) + '"' + (lazy ? ' loading="lazy"' : '') + '>' : '') + '</div>'; };

  function home() {
    if (!$('#row')) return; var B = L().filter(function (b) { return !b.sold; }).slice(0, 6); $('.now').hidden = !B.length;
    $('#row').innerHTML = B.map(function (b) { return '<a class="pk" href="showroom/#' + esc(b.id) + '">' + img(b.photos[0], full(b), true).replace(/<\/div>$/, b.ex ? '<span class="sd ex">' + tr('Example', 'مثال') + '</span></div>' : '</div>') + '<div><h3>' + esc(nm(b)) + '<small>' + esc([b.brand, cond(b), b.year].filter(Boolean).join(tr(', ', '، '))) + '</small></h3><span class="pr">' + price(b) + '</span></div></a>'; }).join('');
  }

  var fc = 'all', fb = '';
  function list() {
    if (!$('#li')) return; var A = L(), BR = A.map(function (b) { return b.brand; }).filter(function (b, i, a) { return b && a.indexOf(b) === i; }).sort();
    $('#fc').innerHTML = [['all', tr('All', 'الكل')], ['new', tr('New', 'جديد')], ['used', tr('Used', 'مستعمل')]].map(function (c) { return '<button type="button" role="radio" data-c="' + c[0] + '" aria-checked="' + (c[0] === fc) + '">' + c[1] + '</button>'; }).join('');
    $('#fb').innerHTML = '<option value="">' + tr('All brands', 'كل الماركات') + '</option>' + BR.map(function (b) { return '<option' + (b === fb ? ' selected' : '') + '>' + esc(b) + '</option>'; }).join('');
    var X = A.filter(function (b) { return (fc === 'all' || b.cond === fc) && (!fb || b.brand === fb); });
    $('#li').innerHTML = X.map(function (b, i) {
      var P = b.photos.length ? b.photos : [''], S = [b.cond && [tr('Condition', 'الحالة'), cond(b)], b.year && [tr('Year', 'السنة'), b.year], has(b.km) && [tr('Kilometres', 'الكيلومتراج'), num(b.km)]].filter(Boolean);
      return '<article class="ca' + (b.sold ? ' so' : '') + '" id="' + esc(b.id) + '" style="--i:' + i + '"><div class="gl"><div class="tr">' + P.map(function (p, n) { return img(p, full(b) + (n ? ' ' + (n + 1) : ''), i > 1 || n); }).join('') + '</div>' + (P.length > 1 ? '<button type="button" class="ar" data-g="-1" aria-label="' + tr('Previous photo', 'الصورة يلي قبل') + '">‹</button><button type="button" class="ar" data-g="1" aria-label="' + tr('Next photo', 'الصورة يلي بعد') + '">›</button><span class="n">1 / ' + P.length + '</span>' : '') + (b.sold ? '<span class="sd">' + tr('Sold', 'انباعت') + '</span>' : b.ex ? '<span class="sd ex">' + tr('Example', 'مثال') + '</span>' : '') + '</div>' +
        '<div class="sx"><h2>' + esc(full(b)) + '</h2><span class="pr">' + price(b) + '</span>' + (tx(b.desc) ? '<p>' + esc(tx(b.desc)) + '</p>' : '') + '<dl>' + S.map(function (r) { return '<div><dt>' + r[0] + '</dt><dd>' + esc(r[1]) + '</dd></div>'; }).join('') + '</dl><div class="cta">' +
        (b.sold ? '' : '<a class="btn big" data-ask="' + esc(b.id) + '" target="_blank" rel="noopener" href="' + esc(wa(tr('Hi Platinum! Is this one still for sale? ', 'مرحبا Platinum! هيدي بعدها للبيع؟ ') + full(b) + (has(b.price) ? ' ($' + num(b.price) + ')' : '') + '\n' + link(b))) + '">' + tr('Ask about it', 'اسأل عنها') + '</a>') +
        '<a class="btn big line" data-send="' + esc(b.id) + '" target="_blank" rel="noopener" href="' + esc(wa(tr('Sheyfak 3laya 👀 ', 'شايفك عليها 👀 ') + full(b) + '\n' + link(b), '')) + '">' + tr('Send to a friend', 'ابعتها لرفيقك') + '</a>' + (/^https:\/\/([a-z]+\.)?tiktok\.com\//.test(b.tt || '') ? '<a class="btn big line" data-vid="' + esc(b.id) + '" target="_blank" rel="noopener" href="' + esc(b.tt) + '">' + tr('Watch the video', 'شوف الفيديو') + '</a>' : '') + '</div></div></article>';
    }).join('') || '<p class="none">' + tr('Nothing here right now. Try another filter, or ask us below.', 'ما في شي هون هلّق. جرّب غير فلتر، أو اسألنا تحت.') + '</p>';
    $$('.tr').forEach(function (t) { t.onscroll = function () { var n = $('.n', t.parentNode); if (n) n.textContent = Math.round(t.scrollLeft / t.clientWidth) + 1 + ' / ' + t.children.length; }; });
  }
  function jump() { var e = location.hash.length > 1 && $('#li') && document.getElementById(decodeURIComponent(location.hash.slice(1))); if (e) setTimeout(function () { e.scrollIntoView({ behavior: 'auto', block: 'start' }); }, 60); }
  document.addEventListener('click', function (e) {
    var c = e.target.closest('[data-c]'), g = e.target.closest('[data-g]'), a = e.target.closest('[data-ask]'), s = e.target.closest('[data-send]');
    if (c) { fc = c.dataset.c; list(); $('#fc [aria-checked=true]').focus(); track('filter', { condition: fc }); }
    if (g) { var t = $('.tr', g.parentNode), n = Math.round(t.scrollLeft / t.clientWidth), k = (n + +g.dataset.g + t.children.length) % t.children.length; t.scrollTo({ left: k * t.clientWidth, behavior: RM ? 'auto' : 'smooth' }); }
    if (a) track('ask_bike', { bike: a.dataset.ask }); if (s) track('send_to_friend', { bike: s.dataset.send });
  });
  if ($('#fb')) $('#fb').onchange = function () { fb = this.value; list(); track('filter', { brand: fb }); };

  /* sell your bike */
  var F = $('#sf');
  if (F) {
    F.bike.value = new URLSearchParams(location.search).get('bike') || ''; ['n', 'p'].forEach(function (k) { var v = get('plt-' + k); if (v) F[k].value = v; });
    F.oninput = function () { $('#er').textContent = ''; };
    F.onsubmit = function (e) {
      e.preventDefault(); var v = function (k) { return F[k].value.trim(); }, no = function (m, k) { var f = F[k].length ? F[k][0] : F[k]; f.focus(); $('#er').textContent = m; }, y = v('year').replace(/\D/g, ''), now = new Date().getFullYear();
      if (v('bike').length < 2) return no(tr('Write which bike you have.', 'اكتب أي موتوسيكل عندك.'), 'bike'); if (y && (y < 1950 || y > now + 1)) return no(tr('Check the year.', 'راجع السنة.'), 'year'); if (!F.state.value) return no(tr('Pick how the bike is.', 'نقّي كيف حالتها.'), 'state');
      if (v('n').length < 2) return no(tr('Write your name.', 'اكتب اسمك.'), 'n'); if (v('p').replace(/\D/g, '').length < 7) return no(tr('Write a phone number we can call.', 'اكتب رقم فينا ندقّلك عليه.'), 'p');
      put('plt-n', v('n')); put('plt-p', v('p')); var lab = function (k) { var i = $('[name=' + k + ']:checked', F); return i ? i.nextElementSibling.textContent : ''; }, d = function (k) { return v(k).replace(/[^\d]/g, ''); };
      var m = [tr('Hi Platinum! I want to sell my motorcycle:', 'مرحبا Platinum! بدّي بيع موتوسيكلي:'), '', tr('Bike: ', 'الموديل: ') + v('bike'), y && tr('Year: ', 'السنة: ') + y, d('km') && tr('Kilometres: ', 'الكيلومتراج: ') + num(d('km')), tr('Condition: ', 'الحالة: ') + lab('state'), lab('papers') && tr('Papers: ', 'الأوراق: ') + lab('papers'), d('price') && tr('Price I want: $', 'السعر يلي بدّي ياه: $') + num(d('price')), tr('Name: ', 'الاسم: ') + v('n'), tr('Phone: ', 'الرقم: ') + v('p'), '', tr('I will send the photos here.', 'رح ابعت الصور هون.')].filter(function (x) { return x !== false && x != null && (x !== '' || true) && x !== 0; }).filter(function (x, i, a) { return x !== '' || (i > 0 && a[i - 1] !== ''); }).join('\n');
      track('send_sell', { bike: v('bike') }); var U = wa(m), b = $('.btn span', F); b.textContent = tr('Opening WhatsApp...', 'عم يفتح الواتساب...'); window.open(U, '_blank') || (location.href = U); setTimeout(words, 3000);
    };
  }

  /* shop info, open or closed in Beirut time */
  function info() {
    var I = D.info, h = function (n) { var m = Math.round(n % 1 * 60), x = Math.floor(n); return (x % 12 || 12) + (m ? ':' + ('0' + m).slice(-2) : '') + (ar() ? (x < 12 ? ' الصبح' : ' المسا') : x < 12 ? ' AM' : ' PM'); }, O = I.open || [10, 18], F0 = I.off || [];
    var DN = ar() ? ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'] : ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    $$('[data-hrs]').forEach(function (e) { var ms = F0.length === 1 && F0[0] === 0; e.textContent = (ms ? tr('Monday to Saturday, ', 'من الاثنين للسبت، ') : tr('Every day, ', 'كل يوم، ')) + h(O[0]) + tr(' to ', ' لـ ') + h(O[1]) + (F0.length && !ms ? tr(', closed ', '، مسكّر ') + F0.map(function (d) { return DN[d]; }).join(tr(' and ', ' و')) : '') + '.'; });
    var p = {}; new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Beirut', weekday: 'long', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
    var t = +p.hour + p.minute / 60, d = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].indexOf(p.weekday), on = F0.indexOf(d) < 0 && t >= O[0] && t < O[1];
    $$('[data-st]').forEach(function (e) { e.textContent = on ? tr('Open now.', 'فاتحين هلّق.') : tr('Closed now.', 'مسكّرين هلّق.'); e.className = 'st ' + (on ? 'on' : 'off'); });
    $$('[data-wa]').forEach(function (a) { a.href = wa(tr('Hi Platinum! I have a question: ', 'مرحبا Platinum! عندي سؤال: ')); }); $$('[data-want]').forEach(function (a) { a.href = wa(tr('Hi Platinum! I am looking for a bike.\nModel: \nBudget: $', 'مرحبا Platinum! عم فتّش عموتوسيكل.\nالموديل: \nالميزانية: $')); });
    $$('[data-tel]').forEach(function (a) { a.href = 'tel:+' + String(I.wa).replace(/\D/g, ''); $('bdi', a).textContent = I.phone; }); $$('[data-map]').forEach(function (a) { a.href = I.map; }); $$('[data-tt]').forEach(function (a) { a.href = 'https://www.tiktok.com/@' + I.tiktok; }); $('#nt').textContent = tx(I.note); $('#nt').hidden = !tx(I.note);
  }
  document.addEventListener('click', function (e) { [['[data-wa],[data-want]', 'whatsapp_click'], ['[data-tel]', 'call_click'], ['[data-map]', 'map_click'], ['[data-tt]', 'tiktok_click']].forEach(function (x) { if (e.target.closest(x[0])) track(x[1]); }); });
  function words() { $$('[data-en]').forEach(function (e) { e.textContent = ar() ? e.dataset.ar : e.dataset.en; }); $$('[data-pen]').forEach(function (e) { e.placeholder = ar() ? e.dataset.par : e.dataset.pen; }); }
  function paint() { words(); home(); list(); info(); $('#lang').textContent = ar() ? 'EN' : 'عربي'; $('#lang').setAttribute('aria-label', ar() ? 'English' : 'العربية'); }
  $('#lang').onclick = function () { var a = !ar(), f = function () { H.lang = a ? 'ar' : 'en'; H.dir = a ? 'rtl' : 'ltr'; put('plt-lang', H.lang); paint(); }; if (document.startViewTransition && !RM) document.startViewTransition(f); else f(); track('language', { to: a ? 'ar' : 'en' }); };
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (E) { E.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }); }, { rootMargin: '0px 0px -8% 0px' }) : null; $$('.rv').forEach(function (x) { io ? io.observe(x) : x.classList.add('in'); });
  var hr = $('.hero'), W = $('#wa'); if (hr) { var fl = function () { W.classList.toggle('wait', scrollY < hr.offsetHeight * .5); }; fl(); addEventListener('scroll', fl, { passive: true }); }
  /* the shutter comes down, then the next page opens it */
  var leave = function (go) { if (RM) return go(); H.classList.remove('open'); var S = $('#shut'); S.offsetWidth; S.classList.add('go'); try { sessionStorage.setItem('plt-down', '1'); } catch (x) {} setTimeout(go, 400); };
  document.addEventListener('click', function (e) { var a = e.target.closest('a[href]'); if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.target || a.origin !== location.origin || a.pathname === location.pathname) return; e.preventDefault(); leave(function () { location.href = a.href; }); });
  if ($('#q')) $('#q').onsubmit = function (e) { e.preventDefault(); var v = $('#qm').value.trim(); leave(function () { location.href = 'sell/' + (v ? '?bike=' + encodeURIComponent(v) : ''); }); };
  addEventListener('pageshow', function (e) { if (e.persisted) { $('#shut').classList.remove('go'); try { sessionStorage.removeItem('plt-down'); } catch (x) {} } }); addEventListener('hashchange', jump);
  function use(d) { if (!d) return; if (Array.isArray(d.menu)) D.menu = d.menu; if (d.info) D.info = Object.assign({}, D.info, d.info); }
  try { use(JSON.parse(get('plt-live'))); } catch (e) {}
  paint(); jump();
  fetch('https://uzlgaitfdvprzfphberr.supabase.co/rest/v1/rpc/client_public', { method: 'POST', headers: { apikey: 'sb_publishable_BR8Z7UgQWWT9h4SrDeAiIw_vnrzltJC', 'Content-Type': 'application/json' }, body: '{"p_site":"platinummotors"}' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) { if (!d) return; var s = JSON.stringify(d); if (s === '{}' || s === get('plt-live')) return; put('plt-live', s); use(d); paint(); jump(); }).catch(function () {});
})();
