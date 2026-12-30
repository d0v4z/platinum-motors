/* Platinum admin: add a bike, mark it sold, hide or remove it, and edit the shop info. Saves go live right away. */
(() => {
  const DB = { url: 'https://uzlgaitfdvprzfphberr.supabase.co', key: 'sb_publishable_BR8Z7UgQWWT9h4SrDeAiIw_vnrzltJC' }, SITE = 'platinummotors', PK = 'plt-admin', D0 = window.PLT;
  const $ = (s, r = document) => r.querySelector(s), app = $('#app'), esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const src = s => /^(https?:|data:)/.test(s) ? s : '../' + s, full = b => [b.brand, b.name || b.nameAr].filter(Boolean).join(' ');
  let pass = sessionStorage.getItem(PK) || localStorage.getItem(PK) || '', L = [], info = {}, sT;
  const say = t => { const e = $('#say'); e.textContent = t; e.classList.add('on'); clearTimeout(sT); sT = setTimeout(() => e.classList.remove('on'), 2400); };
  async function rpc(fn, a) { const r = await fetch(`${DB.url}/rest/v1/rpc/${fn}`, { method: 'POST', cache: 'no-store', headers: { apikey: DB.key, 'Content-Type': 'application/json' }, body: JSON.stringify(a) }), t = await r.text(); if (!r.ok) { let m = t; try { m = JSON.parse(t).message || t; } catch {} throw Error(m); } return t ? JSON.parse(t) : null; }
  const out = () => { sessionStorage.removeItem(PK); localStorage.removeItem(PK); pass = ''; lock(); };
  function lock(msg = '') {
    app.innerHTML = `<div class="lock"><form><h1>Platinum admin</h1><label>Password<input type="password" autocomplete="current-password" required></label><label class="c"><input type="checkbox"> Stay signed in on this phone</label><p class="e">${esc(msg)}</p><button class="b">Sign in</button></form></div>`;
    $('form').onsubmit = async e => { e.preventDefault(); const p = $('input').value, b = $('.b'); b.disabled = true; b.textContent = 'Checking...'; let ok, m = 'That password isn’t right.'; try { ok = await rpc('client_login', { p_site: SITE, pass: p }); } catch { m = 'Can’t connect. Check your internet and try again.'; } if (!ok) { $('.e').textContent = m; b.disabled = false; b.textContent = 'Sign in'; return; } pass = p; sessionStorage.setItem(PK, p); if ($('[type=checkbox]').checked) localStorage.setItem(PK, p); boot(); };
  }
  async function boot() {
    if (!pass) return lock(); app.innerHTML = '<div class="w" style="padding-top:80px">Loading...</div>';
    try { if (!await rpc('client_login', { p_site: SITE, pass })) return out(); const d = await rpc('client_public', { p_site: SITE }) || {}; L = d.menu || D0.menu; info = { ...D0.info, ...d.info }; list(); } catch { lock('Can’t connect. Check your internet and try again.'); }
  }
  async function save(k, v) { try { await rpc('client_admin_set', { p_site: SITE, pass, p_key: k, p_val: v }); say('Saved. It’s live on the site.'); return true; } catch (e) { if (/wrong password/i.test(e.message)) out(); else say('Not saved. Check your internet.'); return false; } }
  const top = `<header><div class="w"><b>Platinum admin</b><a href="../showroom/" target="_blank">See the showroom</a></div></header>`, DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const sure = (b, t, f) => { b.onclick = () => { if (b.dataset.s) return f(); b.dataset.s = 1; const o = b.textContent; b.textContent = t; setTimeout(() => { if (b.isConnected) { delete b.dataset.s; b.textContent = o; } }, 4000); }; };
  const t2 = n => ('0' + Math.floor(n)).slice(-2) + ':' + ('0' + Math.round(n % 1 * 60)).slice(-2), n2 = t => { const [h, m] = t.split(':'); return +h + m / 60; };
  function list() {
    const ex = L.filter(b => b.ex).length;
    app.innerHTML = `${top}<div class="w"><div class="h"><h1>Bikes for sale</h1><button class="b" id="add">Add a bike</button></div>
      ${ex ? `<div class="exb"><span>${ex === 1 ? '1 example is' : ex + ' examples are'} still on the site.</span><button class="b o d" id="rex">Remove the examples</button></div>` : ''}
      <div>${L.map((b, i) => `<div class="i">${b.photos[0] ? `<img src="${esc(src(b.photos[0]))}" alt="">` : '<span class="n"></span>'}<div><b>${esc(full(b))}</b><small>${esc([b.ex && 'Example', b.sold ? 'Sold' : b.price != null ? '$' + (+b.price).toLocaleString('en-US') : 'No price', b.year, b.hidden && 'Hidden'].filter(Boolean).join(', '))}</small></div><button class="b o" data-i="${i}">Edit</button></div>`).join('') || '<p class="m">No bikes yet. Tap “Add a bike”.</p>'}</div>
      <form class="f" id="inf" style="margin-top:48px"><h1 style="font-size:28px">Shop info</h1><div class="g"><label>Phone and WhatsApp<input name="phone" inputmode="tel" value="${esc(info.phone)}"></label><label>Google Maps link<input name="map" inputmode="url" value="${esc(info.map)}"></label><label>Opens at<input name="o" type="time" value="${t2(info.open[0])}"></label><label>Closes at<input name="c" type="time" value="${t2(info.open[1])}"></label><label>Message on top of the site<input name="te" value="${esc(info.note?.en)}" placeholder="Closed on Friday"></label><label>Message in Arabic<input name="ta" dir="rtl" value="${esc(info.note?.ar)}"></label></div>
      <fieldset><legend>Closed on</legend><div class="days">${DAY.map((d, i) => `<label class="c"><input type="checkbox" name="d" value="${i}"${info.off.includes(i) ? ' checked' : ''}> ${d}</label>`).join('')}</div></fieldset><p class="e" id="ie"></p><div class="x"><button class="b">Save</button><button type="button" class="b o" id="so">Sign out</button></div></form></div>`;
    app.querySelectorAll('[data-i]').forEach(b => b.onclick = () => edit(L[+b.dataset.i], +b.dataset.i)); $('#so').onclick = out; $('#add').onclick = () => edit({ id: 'b' + Date.now().toString(36), brand: '', name: '', cond: 'used', year: '', km: '', price: null, desc: { en: '', ar: '' }, photos: [], tt: '', sold: false, hidden: false }, -1);
    const rx = $('#rex'); if (rx) sure(rx, 'Tap again to remove them', async () => { const n = L.filter(b => !b.ex); if (await save('menu', n)) { L = n; list(); } });
    $('#inf').onsubmit = async e => {
      e.preventDefault(); const F = e.target, g = n => F.elements[n].value.trim(), d = g('phone').replace(/\D/g, '').replace(/^00/, ''), E = $('#ie'); E.textContent = '';
      if (d.length < 7) return E.textContent = 'Check the phone number.'; if (g('map') && !/^https:\/\//.test(g('map'))) return E.textContent = 'The map link must start with https://'; if (!g('o') || !g('c') || n2(g('c')) <= n2(g('o'))) return E.textContent = 'The closing time must be after the opening time.';
      const v = { ...info, phone: g('phone'), wa: /^961/.test(d) ? d : '961' + d.replace(/^0/, ''), map: g('map') || D0.info.map, open: [n2(g('o')), n2(g('c'))], off: [...F.querySelectorAll('[name=d]:checked')].map(x => +x.value), note: { en: g('te'), ar: g('ta') } }; if (await save('info', v)) info = v;
    };
  }
  function shrink(f) { return new Promise((ok, no) => { const i = new Image(), u = URL.createObjectURL(f); i.onload = () => { const s = Math.min(1, 1800 / Math.max(i.width, i.height)), c = document.createElement('canvas'); c.width = i.width * s; c.height = i.height * s; c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); URL.revokeObjectURL(u); let d = c.toDataURL('image/webp', .84), t = 'image/webp'; if (!d.startsWith('data:image/webp')) { d = c.toDataURL('image/jpeg', .85); t = 'image/jpeg'; } ok({ data: d.split(',')[1], type: t }); }; i.onerror = () => no(Error('That file isn’t a photo.')); i.src = u; }); }
  async function up(f) { const s = await shrink(f), r = await fetch(`${DB.url}/functions/v1/client-upload`, { method: 'POST', headers: { apikey: DB.key, 'Content-Type': 'application/json' }, body: JSON.stringify({ site: SITE, pass, ...s }) }), j = await r.json().catch(() => ({})); if (!r.ok || !j.url) throw Error(j.error || 'The photo didn’t upload. Try again.'); return j.url; }
  function edit(o, i) {
    const p = JSON.parse(JSON.stringify(o)), brands = [...new Set(['Yamaha', 'Honda', 'Suzuki', 'BMW', 'TVS', 'Kawasaki', 'Vespa', ...L.map(b => b.brand)].filter(Boolean))];
    app.innerHTML = `${top}<div class="w"><form class="f"><h1>${i < 0 ? 'Add a bike' : 'Edit this bike'}</h1><label>Photos</label><div class="p" id="ph"></div>
      <div class="g"><label>Brand<input name="brand" list="br" maxlength="30" value="${esc(p.brand)}" placeholder="Yamaha"><datalist id="br">${brands.map(b => `<option>${esc(b)}</option>`).join('')}</datalist></label><label>Model<input name="nm" maxlength="60" value="${esc(p.name)}" placeholder="NMAX 155"></label>
      <label>New or used<select name="cond"><option value="used"${p.cond === 'used' ? ' selected' : ''}>Used</option><option value="new"${p.cond === 'new' ? ' selected' : ''}>New</option></select></label><label>Price in $<input name="price" inputmode="numeric" value="${esc(p.price)}" placeholder="Empty shows “Ask for the price”"></label>
      <label>Year<input name="year" inputmode="numeric" maxlength="4" value="${esc(p.year)}"></label><label>Kilometres<input name="km" inputmode="numeric" value="${esc(p.km)}"></label></div>
      <label>About it<textarea name="de" rows="2" maxlength="300" placeholder="One owner, new tires, papers in order">${esc(p.desc.en)}</textarea></label><label>About it in Arabic<textarea name="da" rows="2" maxlength="300" dir="rtl">${esc(p.desc.ar)}</textarea></label>
      <label>TikTok video link (optional)<input name="tt" inputmode="url" value="${esc(p.tt)}" placeholder="https://vm.tiktok.com/..."></label>
      <label class="c"><input type="checkbox" name="sold"${p.sold ? ' checked' : ''}> Sold</label><label class="c"><input type="checkbox" name="hidden"${p.hidden ? ' checked' : ''}> Hide from the site</label><p class="e"></p>
      <div class="x"><button class="b">Save</button><button type="button" class="b o" id="no">Cancel</button>${i > 0 ? '<button type="button" class="b o" id="first">Show it first</button>' : ''}${i < 0 ? '' : '<button type="button" class="b o d" id="rm">Remove</button>'}</div></form></div>`;
    scrollTo(0, 0); let busy = 0; const F = $('form'), E = $('.e');
    const pics = () => {
      $('#ph').innerHTML = p.photos.map((s, n) => `<div><img src="${esc(src(s))}" alt=""><button type="button" data-n="${n}" aria-label="Remove photo">×</button>${n ? `<button type="button" class="mv" data-m="${n}" aria-label="Make this the main photo">★</button>` : ''}</div>`).join('') + '<label>Add photos<input type="file" accept="image/*" multiple></label>';
      $('#ph').querySelectorAll('[data-n]').forEach(b => b.onclick = () => { p.photos.splice(+b.dataset.n, 1); pics(); }); $('#ph').querySelectorAll('[data-m]').forEach(b => b.onclick = () => { p.photos.unshift(p.photos.splice(+b.dataset.m, 1)[0]); pics(); });
      $('#ph input').onchange = async e => { const Q = [...e.target.files]; if (!Q.length) return; e.target.parentNode.firstChild.textContent = 'Uploading...'; busy++; E.textContent = ''; for (const f of Q) try { p.photos.push(await up(f)); } catch (x) { E.textContent = x.message; } busy--; pics(); };
    }; pics();
    $('#no').onclick = list; const rm = $('#rm'), fi = $('#first'); if (rm) sure(rm, 'Tap again to remove', async () => { const n = L.filter((_, x) => x !== i); if (await save('menu', n)) { L = n; list(); } });
    if (fi) fi.onclick = async () => { const n = [L[i], ...L.filter((_, x) => x !== i)]; if (await save('menu', n)) { L = n; list(); } };
    F.onsubmit = async e => {
      e.preventDefault(); const g = n => F.elements[n].value.trim(), num = n => g(n).replace(/[^\d]/g, ''), bad = (m, n) => { E.textContent = m; if (n) F.elements[n].focus(); }, y = num('year');
      if (busy) return bad('Wait for the photos to finish.'); if (!p.photos.length) return bad('Add at least one photo.'); if (!g('nm')) return bad('Write the model.', 'nm'); if (y && (y < 1950 || y > new Date().getFullYear() + 1)) return bad('Check the year.', 'year'); const tt = (g('tt').match(/https:\/\/\S+/) || [''])[0]; if (g('tt') && !/^https:\/\/([a-z]+\.)?tiktok\.com\//.test(tt)) return bad('That isn’t a TikTok link.', 'tt');
      Object.assign(p, { brand: g('brand'), name: g('nm'), cond: g('cond'), price: num('price') ? +num('price') : null, year: y, km: num('km'), desc: { en: g('de'), ar: g('da') }, tt, sold: F.elements.sold.checked, hidden: F.elements.hidden.checked }); if (p.name !== o.name) delete p.nameAr; delete p.ex;
      const n = L.slice(); if (i < 0) n.unshift(p); else n[i] = p; const b = $('.x .b', F); b.disabled = true; b.textContent = 'Saving...'; if (await save('menu', n)) { L = n; list(); scrollTo(0, 0); } else if (b.isConnected) { b.disabled = false; b.textContent = 'Save'; }
    };
  }
  boot();
})();
