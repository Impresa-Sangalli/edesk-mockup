// eDesk – mockup nuova gestione segnalazioni (dati di esempio, nessun collegamento a eDesk)
(function () {
  const page = document.body.dataset.page;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // ---------- RUOLI E VISTE
  const ROLES = {
    operatore: { label: 'Operatore', desc: 'Call center: riceve e assegna le segnalazioni ai coordinatori', pages: ['assegnare', 'chiuse'] },
    coordinatore: { label: 'Coordinatore', desc: 'Vede solo le attività assegnate a lui: le esegue e le chiude', pages: ['carico', 'chiudere', 'chiuse'] },
    responsabile: { label: 'Responsabile', desc: 'Vede tutto: tutte le fasi e tutti i coordinatori', pages: ['assegnare', 'carico', 'chiudere', 'chiuse'] }
  };
  const ME = '[Coordinatore 1]'; // coordinatore collegato nella vista Coordinatore
  const COORD = ['[Coordinatore 1]', '[Coordinatore 2]', '[Coordinatore 3]'];
  const PAGES = [
    { id: 'assegnare', href: 'index.html', label: 'Da assegnare', cls: 't1' },
    { id: 'carico', href: 'in-carico.html', label: 'In carico', cls: 't2' },
    { id: 'chiudere', href: 'da-chiudere.html', label: 'Da chiudere', cls: 't3' },
    { id: 'chiuse', href: 'chiuse.html', label: 'Chiuse / Annullate', cls: 't4' }
  ];
  const store = {
    get: () => { try { return localStorage.getItem('edesk-ruolo'); } catch (e) { return null; } },
    set: (v) => { try { localStorage.setItem('edesk-ruolo', v); } catch (e) { /* vista non ricordata */ } }
  };
  const urlRole = new URLSearchParams(location.search).get('ruolo');
  const role = ROLES[urlRole] ? urlRole : (ROLES[store.get()] ? store.get() : 'responsabile');
  store.set(role);
  const R = ROLES[role];
  const link = (href) => `${href}?ruolo=${role}`;
  if (!R.pages.includes(page)) { location.replace(link(PAGES.find((p) => p.id === R.pages[0]).href)); return; }
  const mine = (it) => role !== 'coordinatore' || it.coord === ME;

  // ---------- DATI DI ESEMPIO (Monza, 09/12/2026)
  const D = {
    assegnare: [
      { code: 'DISS_RAC_TAR_R_163590', tipo: 'Raccolta tardiva', via: 'Via Omero, Monza', ora: 'Oggi 16:46', eta: 'da 30 min', da: 'Operatore call center 2' },
      { code: 'SEGN_DISC_ABU_R_163587', tipo: 'Discarica abusiva', via: 'Via Raffaele Merelli 3, Monza', ora: 'Oggi 16:07', eta: 'da 1 h', da: 'Cittadino (web)', dup: '163566 · Via Merelli 4' },
      { code: 'SEGN_DISC_ABU_R_163576', tipo: 'Discarica abusiva', via: 'Via Lippi, Monza', ora: 'Oggi 14:52', eta: 'da 2 h', da: 'Operatore call center 2' },
      { code: 'SEGN_DISC_ABU_R_163566', tipo: 'Discarica abusiva', via: 'Via Raffaele Merelli 4, Monza', ora: 'Oggi 13:56', eta: 'da 3 h', da: 'Cittadino (web)' },
      { code: 'SEGN_DISC_ABU_R_163563', tipo: 'Discarica abusiva', via: 'Via F. D. Guerrazzi 55, Monza', ora: 'Oggi 12:56', eta: 'da 4 h', da: 'Cittadino (web)' },
      { code: 'SEGN_DISC_ABU_R_163561', tipo: 'Discarica abusiva', via: 'Via Monte Pasubio, Monza', ora: 'Oggi 12:26', eta: 'da 5 h', da: 'Operatore call center 1' },
      { code: 'SEGN_DISC_ABU_R_163548', tipo: 'Discarica abusiva', via: 'Via Luciano Manara, Monza', ora: 'Oggi 10:58', eta: 'da 6 h', da: 'Operatore call center 1' }
    ],
    carico: [
      { coord: '[Coordinatore 1]', tipo: 'Mancato spazzamento meccanizzato', code: 'DISS_MEC_MAC_A_163326', presa: '07/12', esec: '08/12', late: true },
      { coord: '[Coordinatore 1]', tipo: 'Raccolta tardiva', code: 'DISS_RAC_TAR_A_163327', presa: '07/12', esec: '08/12', late: true },
      { coord: '[Coordinatore 1]', tipo: 'Discarica abusiva', code: 'SEGN_DISC_ABU_A_163386', presa: '07/12', esec: '10/12' },
      { coord: '[Coordinatore 2]', tipo: 'Discarica abusiva – mancato conferimento', code: 'SEGN_DISC_ABU_MAN_A_163341', presa: '07/12', esec: '08/12', late: true },
      { coord: '[Coordinatore 2]', tipo: 'Discarica abusiva', code: 'SEGN_DISC_ABU_A_163389', presa: '07/12', esec: '10/12' },
      { coord: '[Coordinatore 3]', tipo: 'Raccolta tardiva', code: 'DISS_RAC_TAR_A_163318', presa: '07/12', esec: '09/12', today: true },
      { coord: '[Coordinatore 3]', tipo: 'Discarica abusiva', code: 'SEGN_DISC_ABU_A_163359', presa: '07/12', esec: '10/12' }
    ],
    chiudere: [
      { coord: '[Coordinatore 1]', code: 'SEGN_DISC_ABU_R_160415', tipo: 'Discarica abusiva', data: '04/11/2026 15:59', age: 'da 35 giorni', nota: 'I rifiuti sono stati rimossi.' },
      { coord: '[Coordinatore 2]', code: 'SEGN_DISC_ABU_R_160434', tipo: 'Discarica abusiva', data: '04/11/2026 16:01', age: 'da 35 giorni', nota: 'I rifiuti sono stati rimossi.' },
      { coord: '[Coordinatore 1]', code: 'DISS_RAC_TAR_R_160514', tipo: 'Raccolta tardiva', data: '05/11/2026 12:22', age: 'da 34 giorni', nota: 'I rifiuti sono stati rimossi.' },
      { coord: '[Coordinatore 3]', code: 'DISS_RAC_MAN_CC_R_160587', tipo: 'Mancata raccolta "Carta congiunta"', data: '05/11/2026 15:46', age: 'da 34 giorni', nota: 'I rifiuti sono stati rimossi.' },
      { coord: '[Coordinatore 2]', code: 'SEGN_MAN_MCS_R_160600', tipo: 'Assenza cestino stradale', data: '05/11/2026 15:46', age: 'da 34 giorni', nota: 'Il cestino è stato segnalato.' },
      { coord: '[Coordinatore 1]', code: 'DISS_RAC_MAN_VE_R_160640', tipo: 'Mancata raccolta "Vetro"', data: '06/11/2026 09:09', age: 'da 33 giorni', nota: 'Presa in carico.', warn: 'Nota non coerente con "eseguita"' },
      { coord: '[Coordinatore 3]', code: 'SEGN_DISC_ABU_R_160649', tipo: 'Discarica abusiva', data: '06/11/2026 09:50', age: 'da 33 giorni', nota: 'ghkll', warn: 'Nota non valida: da correggere' },
      { coord: '[Coordinatore 2]', code: 'SEGN_DISC_ABU_R_160661', tipo: 'Discarica abusiva', data: '06/11/2026 10:50', age: 'da 33 giorni', nota: 'Rimozione della bicicletta non di nostra competenza.' }
    ],
    chiuse: [
      { coord: '[Coordinatore 1]', code: 'DISS_RAC_MAN_R_724', tipo: 'Mancata raccolta', ric: '06/08/2022 09:38', chi: '06/08/2022 09:40', dur: '2 min' },
      { coord: '[Coordinatore 2]', code: 'DISS_RAC_MAN_R_723', tipo: 'Mancata raccolta', ric: '06/08/2022 09:34', chi: '06/08/2022 09:36', dur: '2 min' },
      { coord: '[Coordinatore 1]', code: 'DISS_DISC_ABU_R_713', tipo: 'Discarica abusiva', ric: '05/08/2022 17:00', chi: '06/08/2022 06:02', dur: '13 h' },
      { coord: '[Coordinatore 3]', code: 'DISS_MAN_MAC_R_705', tipo: 'Mancato spazzamento manuale', ric: '05/08/2022 12:01', chi: '05/08/2022 12:19', dur: '18 min' },
      { coord: '[Coordinatore 2]', code: 'DISS_MEC_MAC_R_673', tipo: 'Mancato spazzamento meccanizzato', ric: '04/08/2022 15:58', chi: '05/08/2022 06:46', dur: '15 h' },
      { coord: '[Coordinatore 1]', code: 'DISS_RAC_MAN_R_656', tipo: 'Mancata raccolta', ric: '04/08/2022 08:45', chi: '04/08/2022 08:46', dur: '1 min' },
      { coord: '[Coordinatore 3]', code: 'DISS_RAC_MAN_R_624', tipo: 'Mancata raccolta', ric: '02/08/2022 08:57', chi: '05/08/2022 09:02', dur: '3 gg' }
    ]
  };
  const counts = {
    assegnare: D.assegnare.length,
    carico: D.carico.filter(mine).length,
    chiudere: D.chiudere.filter(mine).length,
    chiuse: role === 'coordinatore' ? D.chiuse.filter(mine).length : '26.750'
  };

  // ---------- CHROME: menu, selettore vista, tab
  document.getElementById('side').innerHTML =
    '<div class="logo">eDesk</div>' +
    `<label class="rolepick"><span>Vista</span><select id="role" aria-label="Vista per ruolo">${Object.keys(ROLES).map((k) => `<option value="${k}" ${k === role ? 'selected' : ''}>${ROLES[k].label}</option>`).join('')}</select></label>` +
    `<p class="roledesc">${esc(R.desc)}${role === 'coordinatore' ? `<br><b>Collegato come ${ME}</b>` : ''}</p>` +
    '<div class="group">Segnalazioni</div>' +
    PAGES.filter((p) => R.pages.includes(p.id)).map((p) => `<a href="${link(p.href)}" class="${p.id === page ? 'on' : ''}">${p.label}</a>`).join('') +
    '<div class="banner">Mockup per eWeb · dati di esempio · nessun collegamento al sistema reale</div>';
  document.getElementById('role').addEventListener('change', (e) => { store.set(e.target.value); location.href = `${location.pathname}?ruolo=${e.target.value}`; });
  document.getElementById('tabs').innerHTML = PAGES.filter((p) => R.pages.includes(p.id)).map((p) =>
    `<a href="${link(p.href)}" role="tab" class="${p.cls} ${p.id === page ? 'on' : ''}" aria-selected="${p.id === page}">${p.label}<span class="count" data-count="${p.id}">${counts[p.id]}</span></a>`).join('');
  const rl = document.getElementById('crumb-role'); if (rl) rl.textContent = R.label;

  const toastEl = document.createElement('div');
  toastEl.className = 'toast'; toastEl.setAttribute('role', 'status');
  document.body.appendChild(toastEl);
  let tt;
  const toast = (m) => { toastEl.textContent = m; toastEl.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => toastEl.classList.remove('show'), 2400); };
  const bump = (id, d) => { const el = document.querySelector(`[data-count="${id}"]`); if (el && typeof counts[id] === 'number') { counts[id] += d; el.textContent = counts[id]; } };
  const coordOptions = COORD.map((r) => `<option>${r}</option>`).join('');

  // ---------- DA ASSEGNARE (operatore, responsabile)
  if (page === 'assegnare') {
    let rows = D.assegnare.slice();
    const load = {};
    COORD.forEach((c) => { load[c] = D.carico.filter((t) => t.coord === c).length; });
    const sel = new Set();
    let q = '', openMenu = null;
    const tbody = document.getElementById('rows');
    const renderLoad = () => {
      document.getElementById('load').innerHTML = COORD.map((r) => {
        const n = load[r], w = Math.min(100, n / 6 * 100), col = n <= 2 ? '#2E8B57' : n <= 4 ? '#D9822B' : '#A8262B';
        return `<div class="load"><div class="row"><span class="t">${r}</span><span>${n} in carico</span></div><div class="bar"><span style="width:${w}%;background:${col}"></span></div></div>`;
      }).join('');
    };
    const render = () => {
      const list = rows.filter((r) => !q || (r.code + r.via + r.tipo).toLowerCase().includes(q));
      tbody.innerHTML = list.length ? list.map((r) => `
        <tr class="${sel.has(r.code) ? 'sel' : ''}">
          <td><input type="checkbox" data-sel="${r.code}" ${sel.has(r.code) ? 'checked' : ''} aria-label="Seleziona ${r.code}"></td>
          <td><div class="t">${esc(r.tipo)}</div><div class="sub">${r.code}</div>${r.dup ? `<span class="badge">Possibile doppione: ${esc(r.dup)}</span>` : ''}</td>
          <td>${esc(r.via)}</td>
          <td style="white-space:nowrap">${r.ora}<div class="sub">${r.eta}</div></td>
          <td>${esc(r.da)}</td>
          <td class="act"><button class="btn outline sm" data-menu="${r.code}">Assegna ▾</button>${openMenu === r.code ? `
            <div class="menu"><label>Coordinatore<select id="m-coord">${coordOptions}</select></label>
            <label>Data di esecuzione<input id="m-date" type="date" value="2026-12-10"></label>
            <button class="btn primary sm" data-assign="${r.code}">Assegna e invia “Presa in carico”</button></div>` : ''}</td>
        </tr>`).join('') : '<tr><td colspan="6" class="empty">Nessuna segnalazione da assegnare</td></tr>';
      document.getElementById('bulk').classList.toggle('hidden', sel.size === 0);
      document.getElementById('bulk-n').textContent = `${sel.size} selezionat${sel.size === 1 ? 'a' : 'e'}`;
      document.getElementById('all').checked = sel.size > 0 && sel.size === rows.length;
    };
    const assign = (codes, c) => {
      rows = rows.filter((r) => !codes.includes(r.code));
      codes.forEach((x) => sel.delete(x));
      load[c] += codes.length; bump('assegnare', -codes.length); bump('carico', codes.length);
      openMenu = null; render(); renderLoad();
      toast(`${codes.length} assegnat${codes.length === 1 ? 'a' : 'e'} a ${c}: passano In carico`);
    };
    document.getElementById('bulk-coord').innerHTML = coordOptions;
    tbody.addEventListener('change', (e) => { const c = e.target.dataset.sel; if (c) { e.target.checked ? sel.add(c) : sel.delete(c); render(); } });
    tbody.addEventListener('click', (e) => {
      const m = e.target.dataset.menu, a = e.target.dataset.assign;
      if (m) { openMenu = openMenu === m ? null : m; render(); }
      if (a) assign([a], document.getElementById('m-coord').value);
    });
    document.getElementById('all').addEventListener('change', (e) => { rows.forEach((r) => e.target.checked ? sel.add(r.code) : sel.delete(r.code)); render(); });
    document.getElementById('bulk-go').addEventListener('click', () => assign([...sel], document.getElementById('bulk-coord').value));
    document.getElementById('q').addEventListener('input', (e) => { q = e.target.value.toLowerCase(); render(); });
    render(); renderLoad();
  }

  // ---------- IN CARICO (coordinatore: le sue; responsabile: tutte, per coordinatore)
  if (page === 'carico') {
    const data = D.carico.filter(mine);
    const grp = document.getElementById('grp'); if (grp && role === 'coordinatore') grp.remove();
    let onlyLate = false, cur = data[0] && data[0].code;
    const box = document.getElementById('groups');
    const detail = () => {
      const t = data.find((d) => d.code === cur);
      document.getElementById('detail').innerHTML = t ? `
        <div class="note">Dettaglio (pannello laterale, come oggi)</div>
        <h2 style="font-size:18px">${esc(t.tipo)}</h2><div class="sub">${t.code} · Monza · ${t.coord}</div>
        <div class="map">Mappa</div>
        <div class="msg">Cittadino · testo della segnalazione…</div>
        <div class="msg me">Presa in carico · ${t.presa}</div>
        <label style="font-size:13px;font-weight:700">Nota per il cittadino<textarea rows="2">Interventi eseguiti correttamente.</textarea></label>
        <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn ok" style="flex:1" data-done="${t.code}">Segna eseguita</button>${role === 'responsabile' ? `<button class="btn plain" style="flex:1" data-re="${t.code}">Riassegna</button>` : ''}</div>` : '<p class="note">Nessuna segnalazione selezionata</p>';
    };
    const item = (t) => `<div class="item ${t.code === cur ? 'on' : ''}" ${t.late ? 'style="background:#FFF8EE"' : ''} data-open="${t.code}">
      <div class="main"><div class="t">${esc(t.tipo)}</div><div class="sub">${t.code} · presa in carico ${t.presa}</div></div>
      <div class="when">Esecuzione<br><strong class="${t.late ? 'late' : ''}">${t.esec}${t.late ? ' · in ritardo' : t.today ? ' · oggi' : ''}</strong></div>
      <button class="btn ok-outline sm" data-done="${t.code}">Segna eseguita</button></div>`;
    const render = () => {
      document.getElementById('late-n').textContent = data.filter((d) => d.late).length;
      document.getElementById('late').classList.toggle('active', onlyLate);
      const groups = role === 'coordinatore' ? [ME] : COORD;
      box.innerHTML = groups.map((c) => {
        const all = data.filter((d) => d.coord === c), items = all.filter((d) => !onlyLate || d.late);
        if (!items.length) return '';
        const l = all.filter((d) => d.late).length;
        const title = role === 'coordinatore' ? 'Le mie attività' : c;
        return `<div class="panel"><div class="group-h"><h2>${title}</h2><span class="sub">${all.length} attività${l ? ` · <span class="late">${l} in ritardo</span>` : ''}</span></div>${items.map(item).join('')}</div>`;
      }).join('') || '<div class="panel empty">Nessuna segnalazione in carico</div>';
      detail();
    };
    document.querySelector('main').addEventListener('click', (e) => {
      const d = e.target.dataset.done, o = e.target.closest('[data-open]');
      if (d) {
        e.stopPropagation();
        const i = data.findIndex((x) => x.code === d); if (i < 0) return;
        data.splice(i, 1); bump('carico', -1); bump('chiudere', 1);
        if (cur === d) cur = data[0] && data[0].code;
        render(); toast('Segnata eseguita: passa in Da chiudere'); return;
      }
      if (e.target.dataset.re) { toast('Riassegna a un altro coordinatore (solo responsabile)'); return; }
      if (o) { cur = o.dataset.open; render(); }
    });
    document.getElementById('late').addEventListener('click', () => { onlyLate = !onlyLate; render(); });
    render();
  }

  // ---------- DA CHIUDERE (coordinatore: le sue; responsabile: tutte)
  if (page === 'chiudere') {
    let rows = D.chiudere.filter(mine);
    const sel = new Set();
    let onlyWarn = false;
    const showCoord = role === 'responsabile';
    document.querySelectorAll('.col-coord').forEach((el) => { if (!showCoord) el.remove(); });
    const tbody = document.getElementById('rows');
    const render = () => {
      document.getElementById('warn-n').textContent = rows.filter((r) => r.warn).length;
      document.getElementById('warn').classList.toggle('active', onlyWarn);
      const list = rows.filter((r) => !onlyWarn || r.warn);
      tbody.innerHTML = list.length ? list.map((r) => `
        <tr class="${r.warn ? 'flag' : sel.has(r.code) ? 'sel' : ''}">
          <td><input type="checkbox" data-sel="${r.code}" ${sel.has(r.code) ? 'checked' : ''} aria-label="Seleziona ${r.code}"></td>
          <td><div class="t">${esc(r.tipo)}</div><div class="sub">${r.code}</div></td>
          ${showCoord ? `<td>${r.coord}</td>` : ''}
          <td style="white-space:nowrap">${r.data}<div class="sub late">${r.age}</div></td>
          <td>${esc(r.nota)}${r.warn ? `<br><span class="badge">${esc(r.warn)}</span>` : ''}</td>
          <td class="act"><button class="btn ok-outline sm" data-close="${r.code}">Chiudi</button></td>
        </tr>`).join('') : `<tr><td colspan="${showCoord ? 6 : 5}" class="empty">Niente da chiudere</td></tr>`;
      document.getElementById('bulk').classList.toggle('hidden', sel.size === 0);
      document.getElementById('bulk-n').textContent = `${sel.size} selezionat${sel.size === 1 ? 'a' : 'e'}`;
    };
    const close = (codes) => {
      const blocked = rows.filter((r) => codes.includes(r.code) && r.warn);
      if (blocked.length) toast(`${blocked.length} con nota da correggere: non chiuse`);
      const ok = codes.filter((c) => !blocked.find((b) => b.code === c));
      rows = rows.filter((r) => !ok.includes(r.code)); ok.forEach((c) => sel.delete(c));
      bump('chiudere', -ok.length); render();
      if (ok.length) setTimeout(() => toast(`${ok.length} chius${ok.length === 1 ? 'a' : 'e'}: risposta inviata al cittadino`), blocked.length ? 2500 : 0);
    };
    tbody.addEventListener('change', (e) => { const c = e.target.dataset.sel; if (c) { e.target.checked ? sel.add(c) : sel.delete(c); render(); } });
    tbody.addEventListener('click', (e) => { const c = e.target.dataset.close; if (c) close([c]); });
    document.getElementById('all').addEventListener('change', (e) => { rows.forEach((r) => e.target.checked ? sel.add(r.code) : sel.delete(r.code)); render(); });
    document.getElementById('bulk-go').addEventListener('click', () => close([...sel]));
    document.getElementById('warn').addEventListener('click', () => { onlyWarn = !onlyWarn; render(); });
    render();
  }

  // ---------- CHIUSE / ANNULLATE (tutti; il coordinatore vede le sue)
  if (page === 'chiuse') {
    const rows = D.chiuse.filter(mine);
    const showCoord = role !== 'coordinatore';
    document.querySelectorAll('.col-coord').forEach((el) => { if (!showCoord) el.remove(); });
    let q = '';
    const render = () => {
      const list = rows.filter((r) => !q || (r.code + r.tipo).toLowerCase().includes(q));
      document.getElementById('rows').innerHTML = list.map((r) => `
        <tr><td><div class="t">${esc(r.tipo)}</div><div class="sub">${r.code}</div></td>
        ${showCoord ? `<td>${r.coord}</td>` : ''}
        <td>${r.ric}</td><td>${r.chi}</td><td>${r.dur}</td><td><span class="pill">Chiusa</span></td>
        <td class="act"><button class="btn plain sm" data-open="${r.code}">Apri</button></td></tr>`).join('') || '<tr><td colspan="7" class="empty">Nessun risultato</td></tr>';
    };
    document.getElementById('q').addEventListener('input', (e) => { q = e.target.value.toLowerCase(); render(); });
    document.getElementById('rows').addEventListener('click', (e) => {
      if (e.target.dataset.open) toast(role === 'operatore' ? 'Dettaglio in sola lettura, per rispondere al cittadino' : 'Dettaglio in sola lettura, con “Riapri” e motivazione');
    });
    document.getElementById('export').addEventListener('click', () => toast('Esporta in Excel i risultati filtrati'));
    render();
  }
})();
