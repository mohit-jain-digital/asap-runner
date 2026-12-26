var __name=function(f){return f};(function chatWidget() {
  const K = window.__rpChat, d = document, o = K.o;
  const ls = (k, v) => { try { return v === undefined ? localStorage.getItem(k) : localStorage.setItem(k, v) } catch (e) {} };
  const esc = x => String(x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const SW = new Set(['the', 'and', 'are', 'you', 'for', 'can', 'what', 'how', 'your', 'with', 'this', 'that', 'there', 'any', 'please', 'tell', 'about', 'have', 'does', 'was', 'not', 'but', 'from', 'our', 'who', 'when', 'where', 'which', 'will', 'would', 'could', 'should']);
  const tk = s => [...new Set(String(s || '').toLowerCase().split(/[^\u0900-\u097fa-z0-9]+/).filter(t => t.length > 2 && !SW.has(t)))];
  let sid = ls('rp_sid'); if (!sid) { sid = Math.random().toString(36).slice(2, 12) + Date.now().toString(36); ls('rp_sid', sid) }
  let ct = {}; try { ct = JSON.parse(ls('rp_ct') || '{}') } catch (e) {}
  const dl = (n, x) => (window.dataLayer = window.dataLayer || []).push(Object.assign({ event: n }, x)), EQ = []; let ET = 0, opened = 0;
  const evf = () => { if (!EQ.length) return; try { navigator.sendBeacon(o + 'ev', JSON.stringify({ site: K.site, h: location.hostname, list: EQ.splice(0, 30) })) } catch (e) {} };
  const ev = n => { EQ.push({ e: n, r: '' }); if (EQ.length >= 20) evf(); else if (!ET) ET = setTimeout(() => { ET = 0; evf() }, 15000) };
  addEventListener('pagehide', evf); addEventListener('visibilitychange', () => { if (document.hidden) evf() });
  const need = K.ask || 'both', LB = { email: 'email', sms: 'SMS', whatsapp: 'WhatsApp' }, oc = [].concat(K.otp || []).filter(Boolean);
  let FQ = [], t0 = Date.now(), started = false;
  const st = d.createElement('style');
  st.textContent = '#rpc{position:fixed;right:16px;bottom:16px;z-index:99998;font:16px/1.4 system-ui;color:#111;color-scheme:light}#rpc *{box-sizing:border-box}#rpc .b{width:56px;height:56px;border-radius:28px;border:2px solid #4f46e5;background:#fff;font-size:24px;cursor:pointer;box-shadow:0 2px 10px rgba(0,0,0,.3)}#rpc .p{position:absolute;right:0;bottom:68px;width:min(92vw,380px);height:min(72vh,540px);background:#fff;border:1px solid #d1d5db;box-shadow:0 12px 40px rgba(0,0,0,.2);border-radius:20px;display:flex;flex-direction:column;overflow:hidden}#rpc .p[hidden],#rpc [hidden]{display:none}#rpc .h{display:flex;justify-content:space-between;align-items:center;padding:8px 8px 8px 16px;background:#4f46e5;color:#fff;font-weight:700}#rpc .h button{background:none;border:0;color:#fff;font-size:24px;min-width:44px;min-height:44px;cursor:pointer}#rpc .t{display:flex;border-bottom:1px solid #ccc}#rpc .t button{flex:1;min-height:44px;background:none;border:0;border-bottom:3px solid transparent;font:inherit;font-weight:600;cursor:pointer;color:inherit}#rpc .t button[aria-selected=true]{border-bottom-color:#4f46e5}#rpc .m{flex:1;overflow:auto;padding:12px}#rpc .u,#rpc .a{max-width:85%;padding:8px 12px;border-radius:16px;margin:6px 0;white-space:pre-wrap;word-break:break-word}#rpc .u{margin-left:auto;background:#4f46e5;color:#fff}#rpc .a{background:#f1f2f6;color:#111}#rpc .c{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}#rpc .c button,#rpc .ask{min-height:40px;padding:0 12px;border-radius:20px;border:1px solid #4f46e5;background:#fff;color:#111;font:inherit;font-size:14px;cursor:pointer;text-align:left}#rpc form{display:flex;gap:8px;padding:10px;border-top:1px solid #ccc}#rpc input,#rpc select{flex:1;min-height:44px;border:1px solid #9ca3af;border-radius:22px;padding:0 14px;font:inherit;background:#fff;color:#111}#rpc form button,#rpc .wa{min-height:44px;padding:0 16px;border-radius:22px;border:0;background:#4f46e5;color:#fff;font:inherit;font-weight:700;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center}#rpc .pre,#rpc .fq{padding:16px;overflow:auto;flex:1}#rpc .pre form{display:block;padding:0;border:0}#rpc .pre input,#rpc .pre select,#rpc .fq input{width:100%;margin-bottom:10px}#rpc details{border-bottom:1px solid #ccc;padding:8px 0}#rpc summary{cursor:pointer;font-weight:600;min-height:32px}';
  d.head.appendChild(st);
  const root = d.createElement('div'), req = need == 'both' ? ' required' : ''; root.id = 'rpc'; st.textContent += '#rpc.l{right:auto;left:16px}#rpc.l .p{right:auto;left:0}@media(max-width:600px){#rpc.fs .p{position:fixed;top:0;right:0;bottom:0;left:0;width:100%;height:100%;border-radius:0;border:0;padding-top:env(safe-area-inset-top,0px)}}'; root.className = (K.fs ? 'fs ' : '') + (K.side == 'left' ? 'l' : '');
  const hx = v => /^#[0-9a-f]{6}$/i.test(v || '') ? v : '', A = hx(K.color), B = hx(K.color2), sh = ['soft', 'square'].includes(K.shape) ? K.shape : 'round', rgb = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), mid = A && B ? '#' + rgb(A).map((v, i) => ((v + rgb(B)[i]) >> 1).toString(16).padStart(2, '0')).join('') : A, tx = A ? ((0.299 * rgb(mid)[0] + 0.587 * rgb(mid)[1] + 0.114 * rgb(mid)[2]) / 255 > 0.6 ? '#000' : '#fff') : '', fill = A ? (B ? 'linear-gradient(135deg,' + A + ',' + B + ')' : A) : '', RR = { round: [28, 20, 16, 22], soft: [16, 14, 12, 14], square: [4, 4, 4, 4] }[sh];
  st.textContent += (A ? '#rpc .h,#rpc .u,#rpc form button,#rpc .wa,#rpc .b{background:' + fill + ';color:' + tx + '}#rpc .b{border-color:' + A + '}#rpc .h button{color:' + tx + '}#rpc .t button[aria-selected=true]{border-bottom-color:' + A + '}' : '') + '#rpc .b{border-radius:' + RR[0] + 'px}#rpc .p{border-radius:' + RR[1] + 'px}#rpc .u,#rpc .a{border-radius:' + RR[2] + 'px}#rpc input,#rpc select,#rpc form button,#rpc .wa,#rpc .c button,#rpc .ask{border-radius:' + RR[3] + 'px}';
  const SZ = { compact: [340, 64, 460], large: [440, 80, 640] }[K.size], FNT = { serif: 'Georgia,\'Times New Roman\',serif', rounded: 'ui-rounded,\'Hiragino Maru Gothic ProN\',\'Segoe UI\',system-ui,sans-serif', mono: 'ui-monospace,Menlo,Consolas,monospace' }[K.font], LBL = String(K.label || '').slice(0, 24), ICN = String(K.icon || '💬').slice(0, 4);
  if (SZ) st.textContent += '#rpc .p{width:min(92vw,' + SZ[0] + 'px);height:min(' + SZ[1] + 'vh,' + SZ[2] + 'px)}'; if (FNT) st.textContent += '#rpc{font-family:' + FNT + '}#rpc input,#rpc select,#rpc button{font-family:inherit}'; if (LBL) st.textContent += '#rpc .b{width:auto;padding:0 20px;font-size:16px;font-weight:700;white-space:nowrap}';
  root.innerHTML = '<button class=b aria-label="Open chat" aria-expanded=false>' + esc(ICN) + (LBL ? ' ' + esc(LBL) : '') + '</button><div class=p role=dialog aria-label="' + esc(K.name || 'Chat') + '" hidden><div class=h><span>' + esc(K.name || 'Chat with us') + '</span><button type=button data-c aria-label="Close chat">×</button></div><div class=t role=tablist hidden><button type=button role=tab data-t=chat aria-selected=true>Chat</button><button type=button role=tab data-t=faq aria-selected=false>FAQs</button></div><div class=pre hidden><p>Please share your details so we can follow up.</p><form data-pre><input name=website tabindex=-1 autocomplete=off aria-hidden=true style="position:absolute;left:-9999px;width:1px;height:1px;opacity:0"><input name=name placeholder="Your name" aria-label="Your name"><input name=email type=email placeholder="Email" aria-label="Email"' + req + '><input name=phone type=tel placeholder="Mobile number" aria-label="Mobile number"' + req + '>' + (oc.length > 1 ? '<select name=ch aria-label="Send the code by">' + oc.map(c => '<option value=' + c + '>Verify by ' + LB[c] + '</option>').join('') + '</select>' : '') + '<input name=code inputmode=numeric placeholder="6-digit code" aria-label="Verification code" hidden><div role=status data-m style="font-size:13px;margin-bottom:8px"></div><button style="width:100%">Start chat</button></form></div><div class=m role=log aria-live=polite hidden></div><form data-chat hidden><input name=q placeholder="Type your question" aria-label="Your question" maxlength=500 autocomplete=off><button>Send</button></form><div class=fq hidden><input type=search data-fs placeholder="Search FAQs" aria-label="Search FAQs"><div data-fl></div></div></div>';
  d.body.appendChild(root);
  { const IMG = /^https:\/\//.test(K.img || '') ? K.img : '', bt0 = root.querySelector('.b'), BR = K.brand;
    st.textContent += '#rpc .b.im{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:0}#rpc .b.im.lb{padding:0 20px}#rpc .b img{width:34px;height:34px;object-fit:contain;display:block;border-radius:0}#rpc .bd{flex:none;padding:4px 8px 6px;text-align:center;font-size:11px;line-height:1.3;color:#767676;background:#fff}#rpc .bd a{color:#767676;text-decoration:none}#rpc .bd a:hover,#rpc .bd a:focus{text-decoration:underline}';
    if (IMG) { const im = d.createElement('img'); im.alt = ''; im.src = IMG; im.onerror = () => { im.replaceWith(d.createTextNode(ICN)); bt0.classList.remove('im') }; bt0.textContent = ''; bt0.className = 'b im' + (LBL ? ' lb' : ''); bt0.appendChild(im); if (LBL) { const sp = d.createElement('span'); sp.textContent = LBL; bt0.appendChild(sp) } }
    if (BR && BR.t) { const bd = d.createElement('div'), tx = String(BR.t).slice(0, 40); bd.className = 'bd'; if (/^https:\/\//.test(BR.u || '')) { const a = d.createElement('a'); a.href = BR.u; a.target = '_blank'; a.rel = 'noopener nofollow'; a.textContent = tx; bd.appendChild(a) } else bd.textContent = tx; root.querySelector('.p').appendChild(bd) } }
  const $ = s => root.querySelector(s), btn = $('.b'), pan = $('.p'), msgs = $('.m'), pre = $('.pre'), cf = $('[data-chat]'), pf = $('[data-pre]'), fq = $('.fq'), tabs = $('.t'), fs = $('[data-fs]'), fl = $('[data-fl]');
  const add = (t, c) => { const x = d.createElement('div'); x.className = c; x.textContent = t; msgs.appendChild(x); msgs.scrollTop = msgs.scrollHeight; return x };
  const chips = () => { if (!FQ.length || msgs.querySelector('.c')) return; const c = d.createElement('div'); c.className = 'c'; FQ.slice(0, 4).forEach(f => { const b = d.createElement('button'); b.type = 'button'; b.textContent = f.q; b.onclick = () => { add(f.q, 'u'); add(f.a, 'a'); if (f.src && f.src.url) { const sa = d.createElement('a'); sa.className = 'wa'; sa.href = f.src.url.charAt(0) == '/' ? new URL(o).origin + f.src.url : f.src.url; sa.target = '_blank'; sa.rel = 'noopener'; sa.textContent = 'Read: ' + String(f.src.title || 'more').slice(0, 40); msgs.appendChild(sa) } c.remove() }; c.appendChild(b) }); msgs.appendChild(c) };
  const start = () => { pre.hidden = true; fq.hidden = true; msgs.hidden = false; cf.hidden = false; if (!started) { started = true; if (ct.email || ct.phone) { dl('rp_chat_lead'); ev('chat_lead'); evf() } add(K.welcome || 'Hi! How can I help you?', 'a'); chips() } cf.querySelector('input').focus() };
  const renderFq = q => {
    const t = tk(q); let l = FQ.map(f => ({ f, s: t.length ? tk(f.q + ' ' + f.a).filter(w => t.includes(w)).length : 0 }));
    if (t.length) l = l.filter(x => x.s > 0).sort((a, b) => b.s - a.s); l = l.slice(0, 8); fl.innerHTML = '';
    l.forEach(x => { const dd = d.createElement('details'); dd.innerHTML = '<summary></summary><p></p>'; dd.firstChild.textContent = x.f.q; dd.lastChild.textContent = x.f.a; if (x.f.src && x.f.src.url) { const sa = d.createElement('a'); sa.href = x.f.src.url.charAt(0) == '/' ? new URL(o).origin + x.f.src.url : x.f.src.url; sa.target = '_blank'; sa.rel = 'noopener'; sa.textContent = 'Read: ' + String(x.f.src.title || 'more').slice(0, 40); sa.style.cssText = 'display:inline-block;margin-top:4px;color:inherit'; dd.appendChild(sa) } fl.appendChild(dd) });
    if (!l.length) { const p = d.createElement('p'); p.textContent = t.length ? 'No quick answer found.' : 'No FAQs yet.'; fl.appendChild(p); if (t.length) { const b = d.createElement('button'); b.type = 'button'; b.className = 'ask'; b.textContent = 'Ask our assistant'; b.onclick = () => { setTab('chat'); cf.querySelector('input').value = q }; fl.appendChild(b) } }
  };
  const setTab = t => {
    tabs.querySelectorAll('button').forEach(b => b.setAttribute('aria-selected', b.dataset.t == t));
    if (t == 'faq') { pre.hidden = true; msgs.hidden = true; cf.hidden = true; fq.hidden = false; renderFq(fs.value); fs.focus() }
    else { fq.hidden = true; if (need != 'off' && !(ct.email || ct.phone) && !ls('rp_skip')) { pre.hidden = false; msgs.hidden = true; cf.hidden = true; t0 = Date.now() } else start() }
  };
  tabs.querySelectorAll('button').forEach(b => b.onclick = () => setTab(b.dataset.t)); fs.oninput = () => renderFq(fs.value);
  st.textContent += '#rpc .b{touch-action:none}#rpc.mv{right:auto;bottom:auto}#rpc.mv.drag .b{cursor:grabbing}#rpc.mv .p{transition:none}';
  const CM = 16, CK = 'rp_cpos', mini = () => matchMedia('(max-width:600px)').matches && root.classList.contains('fs');
  let cdrag = 0, cmoved = 0;
  const cbox = () => { const r = btn.getBoundingClientRect(); return { w: r.width, h: r.height } };
  const cput = (x, y) => { const b = cbox(), mx = Math.max(CM, innerWidth - b.w - CM), my = Math.max(CM, innerHeight - b.h - CM); root.classList.add('mv'); root.style.left = Math.min(Math.max(x, CM), mx) + 'px'; root.style.top = Math.min(Math.max(y, CM), my) + 'px'; place() };
  const csave = () => { const b = cbox(), r = btn.getBoundingClientRect(), rx = Math.max(1, innerWidth - b.w - 2 * CM), ry = Math.max(1, innerHeight - b.h - 2 * CM); ls(CK, JSON.stringify({ x: +((r.left - CM) / rx).toFixed(4), y: +((r.top - CM) / ry).toFixed(4) })) };
  const csnap = () => { const b = cbox(), r = btn.getBoundingClientRect(), dl = r.left, dr = innerWidth - r.right, dt = r.top, db = innerHeight - r.bottom, m = Math.min(dl, dr, dt, db); let x = r.left, y = r.top; if (m == dl) x = CM; else if (m == dr) x = innerWidth - b.w - CM; else if (m == dt) y = CM; else y = innerHeight - b.h - CM; cput(x, y); csave() };
  const place = () => {
    if (pan.hidden) return; if (!root.classList.contains('mv') || mini()) { ['position', 'left', 'top', 'right', 'bottom', 'maxHeight'].forEach(k => pan.style[k] = ''); return }
    const r = btn.getBoundingClientRect(), G = 12, up = r.top - G >= innerHeight - r.bottom - G, room = Math.max(200, Math.floor((up ? r.top : innerHeight - r.bottom) - G - 8));
    pan.style.position = 'fixed'; pan.style.right = 'auto'; pan.style.bottom = 'auto'; pan.style.maxHeight = room + 'px';
    const pw = pan.offsetWidth, ph = Math.min(pan.offsetHeight, room), cx = r.left + r.width / 2, left = cx > innerWidth / 2 ? r.right - pw : r.left;
    pan.style.left = Math.min(Math.max(left, 8), Math.max(8, innerWidth - pw - 8)) + 'px'; pan.style.top = Math.max(8, up ? r.top - G - ph : r.bottom + G) + 'px';
  };
  const capply = () => { let p = null; try { p = JSON.parse(ls(CK) || 'null') } catch (e) {} if (!p || typeof p.x != 'number' || typeof p.y != 'number') return; const b = cbox(); cput(CM + Math.min(1, Math.max(0, p.x)) * Math.max(1, innerWidth - b.w - 2 * CM), CM + Math.min(1, Math.max(0, p.y)) * Math.max(1, innerHeight - b.h - 2 * CM)) };
  btn.title = btn.title || 'Drag to move this chat button. Shift + arrow keys also move it.';
  btn.addEventListener('pointerdown', e => {
    if (e.button || !e.isPrimary) return; const r = btn.getBoundingClientRect(), sx = e.clientX, sy = e.clientY, ox = r.left, oy = r.top; cmoved = 0;
    const mv = ev2 => { const dx = ev2.clientX - sx, dy = ev2.clientY - sy; if (!cmoved && Math.abs(dx) + Math.abs(dy) < 7) return; if (!cmoved) { cmoved = 1; root.classList.add('drag'); try { btn.setPointerCapture(e.pointerId) } catch (x) {} } cput(ox + dx, oy + dy) };
    const up = () => { removeEventListener('pointermove', mv); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); root.classList.remove('drag'); if (cmoved) { cdrag = 1; setTimeout(() => { cdrag = 0 }, 60); csnap() } };
    addEventListener('pointermove', mv); addEventListener('pointerup', up); addEventListener('pointercancel', up);
  });
  btn.addEventListener('keydown', e => {
    if (!e.shiftKey) return; const r = btn.getBoundingClientRect(), S = 24;
    if (e.key == 'Home') { e.preventDefault(); root.classList.remove('mv'); root.style.left = root.style.top = ''; try { localStorage.removeItem(CK) } catch (x) {} place(); return }
    const d = { ArrowLeft: [-S, 0], ArrowRight: [S, 0], ArrowUp: [0, -S], ArrowDown: [0, S] }[e.key]; if (!d) return; e.preventDefault(); cput(r.left + d[0], r.top + d[1]); csave();
  });
  addEventListener('resize', () => { if (root.classList.contains('mv')) { capply(); place() } });
  capply();
  const toggle = open => { pan.hidden = !open; btn.setAttribute('aria-expanded', open); if (open) { place(); setTab('chat'); if (!opened) { opened = 1; dl('rp_chat_open'); ev('chat_open') } } };
  btn.onclick = () => { if (cdrag) return; toggle(pan.hidden) }; $('[data-c]').onclick = () => toggle(false);
  fetch(o + 'faqs?site=' + K.site).then(r => r.json()).then(j => { FQ = j.faqs || []; tabs.hidden = !FQ.length; if (started) chips() }).catch(() => {});
  const save = () => { ls('rp_ct', JSON.stringify({ name: ct.name, email: ct.email, phone: ct.phone })); ls('rp_skip', 1) };
  pf.onsubmit = async e => {
    e.preventDefault(); const g = n => (pf.querySelector('[name=' + n + ']') || {}).value.trim(); ct = { name: g('name'), email: g('email'), phone: g('phone'), hp: g('website'), ms: Date.now() - t0 };
    const chs = oc.filter(c => c == 'email' ? ct.email : ct.phone); if (!chs.length) { save(); return start() }
    const ch = chs.length > 1 ? (g('ch') || chs[0]) : chs[0], tg = ch == 'email' ? ct.email : ct.phone, m = pf.querySelector('[data-m]'), b = pf.querySelector('button');
    b.disabled = true; m.textContent = 'Sending your code…';
    const sr = await fetch(o + 'otp/send', { method: 'POST', body: JSON.stringify({ site: K.site, target: tg, channel: ch }) }).then(x => x.json()).catch(() => ({ skip: true }));
    b.disabled = false; if (sr.skip) { save(); return start() } if (!sr.ok) { m.textContent = sr.error || 'Could not send the code.'; return }
    pf.querySelector('[name=code]').hidden = false; m.textContent = 'Enter the code we sent you.'; b.textContent = 'Verify and start chat';
    pf.onsubmit = async e2 => { e2.preventDefault(); const vr = await fetch(o + 'otp/verify', { method: 'POST', body: JSON.stringify({ site: K.site, target: tg, code: g('code') }) }).then(x => x.json()).catch(() => ({})); if (vr.ok) { ct.vt = vr.vt; save(); start() } else m.textContent = 'That code is not right. Try again.' };
  };
  let lvOnF = 0, lvT = 0, lvLast = 0, lvWa = 0, lvDly = 4000, lvEnd = 0;
  const lvSched = () => { clearTimeout(lvT); lvT = setTimeout(lvPoll, lvDly) };
  const lvPoll = () => {
    lvT = 0; if (!lvOnF) return; if (Date.now() > lvEnd) { lvOnF = 0; return } if (pan.hidden || d.hidden) { lvSched(); return }
    fetch(o + 'chat/poll?site=' + encodeURIComponent(K.site) + '&sid=' + encodeURIComponent(sid) + '&since=' + lvLast).then(r => r.json()).then(j => {
      if (!j || j.stop || j.error) { lvOnF = 0; return }
      let got = 0; (j.rows || []).forEach(r => { add((r.by ? r.by + ': ' : '') + r.body, 'a'); lvLast = Math.max(lvLast, r.id); got = 1 });
      lvDly = got ? 4000 : Math.min(20000, Math.round(lvDly * 1.4));
      if (j.state == 'bot' && lvOnF) { lvOnF = 0; return }
      if (j.wa && !lvWa) { lvWa = 1; const a = d.createElement('a'); a.className = 'wa'; a.href = j.wa; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'Nobody is free yet. Chat with us on WhatsApp'; msgs.appendChild(a); msgs.scrollTop = msgs.scrollHeight }
      lvSched();
    }).catch(() => { lvDly = Math.min(30000, lvDly * 2); lvSched() })
  };
  const lvOn = () => { lvOnF = 1; lvDly = 4000; lvEnd = Date.now() + 15 * 6e4; if (!lvT) lvSched() };
  cf.onsubmit = async e => {
    e.preventDefault(); const i = cf.querySelector('input'), q = i.value.trim(); if (!q) return; i.value = ''; const cc = msgs.querySelector('.c'); if (cc) cc.remove(); add(q, 'u'); const w = add('…', 'a');
    try {
      dl('rp_chat_message'); ev('chat_message'); const r = await fetch(o + 'chat', { method: 'POST', body: JSON.stringify({ site: K.site, sid, message: q, page: location.href, contact: ct, hp: ct.hp || '', ms: ct.ms }) }), j = await r.json();
      if (j.human) { w.remove(); lvOn(); return } w.textContent = j.answer || j.error || 'Sorry, something went wrong.'; if (j.live) lvOn(); if (j.src && j.src.url) { const sa = d.createElement('a'); sa.className = 'wa'; sa.href = j.src.url.charAt(0) == '/' ? new URL(o).origin + j.src.url : j.src.url; sa.target = '_blank'; sa.rel = 'noopener'; sa.textContent = 'Read: ' + String(j.src.title || 'more').slice(0, 40); msgs.appendChild(sa) }
      if (j.handoff && j.wa && !j.live) { const a = d.createElement('a'); a.className = 'wa'; a.href = j.wa; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'Chat with a human on WhatsApp'; msgs.appendChild(a); msgs.scrollTop = msgs.scrollHeight }
      else if (j.handoff && !j.live) add('Our team will get back to you using the details you shared.', 'a');
    } catch (x) { w.textContent = 'Sorry, I could not connect. Please try again.' }
  };
})()