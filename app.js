// ════════════════════════════════════════════════════════════
// FUENTE DE VERDAD ÚNICA — todos los asientos del bus
// type: 'available' | 'sold' | 'blocked'
// Los datos de pasajero vienen de PASSENGER_DB
// ════════════════════════════════════════════════════════════

// Base de datos de pasajeros vendidos (extraída del repo)
const PASSENGER_DB = {
  '01': { boleto:'B703-274',   nombre:'CARLOS ALBERTO MAYORGA ROMERO',    edad:35, doc:'46301614',  pnr:'10701',    destino:'CHEPÉN',   origen:'Marcopolo',   importe:90  },
  '02': { boleto:'B726-17566', nombre:'ELADIO JULCA CHUNQUE',              edad:78, doc:'16452380',  pnr:'11701',    destino:'CHICLAYO', origen:'28 De Julio', importe:90  },
  '03': { boleto:'B703-275',   nombre:'ANGEL SAUL CASTAÑEDA ESPINOZA',     edad:32, doc:'73444110',  pnr:'10704',    destino:'CHEPÉN',   origen:'Plaza Norte', importe:90  },
  '04': { boleto:'B703-273',   nombre:'JHONY PEDRO',                       edad:32, doc:'45788822',  pnr:'10700',    destino:'CHEPÉN',   origen:'Plaza Norte', importe:90  },
  '05': { boleto:'B710-18453', nombre:'RUDIL PANDO TORRES',                edad:26, doc:'71738919',  pnr:'13559',    destino:'CHEPÉN',   origen:'Marcopolo',   importe:120 },
  '06': { boleto:'B400-2607',  nombre:'JHONNY RUBEN GALINDO IBARRA',       edad:35, doc:'47144642',  pnr:'14127',    destino:'CHICLAYO', origen:'Plaza Norte', importe:120 },
  '07': { boleto:'B400-2509',  nombre:'VIVIANA LIZET BLANCO MENDOZA',      edad:22, doc:'74647461',  pnr:'13593',    destino:'CHICLAYO', origen:'Marcopolo',   importe:120 },
  '08': { boleto:'B400-2605',  nombre:'EDWIN SAMIR SANTOS DE LA CRUZ',     edad:23, doc:'74803394',  pnr:'14123',    destino:'CHICLAYO', origen:'28 De Julio', importe:120 },
  '09': { boleto:'B735-29376', nombre:'ANDREA MARILYN PRADO GONZALES',     edad:38, doc:'44120346',  pnr:'13021',    destino:'CHEPÉN',   origen:'Ventanilla',  importe:100 },
  '10': { boleto:'B735-29377', nombre:'NOELIA KARINA PRADO GONZALES',      edad:45, doc:'42363786',  pnr:'13021',    destino:'CHEPÉN',   origen:'Ventanilla',  importe:100 },
  '11': { boleto:'B703-272',   nombre:'BLANCA VICTORIA VALENCIA CHAMBA',   edad:81, doc:'16434988',  pnr:'10699',    destino:'CHICLAYO', origen:'Marcopolo',   importe:90  },
  '12': { boleto:'B400-4921',  nombre:'JUAN CARLOS ROMO',                  edad:34, doc:'25252525',  pnr:'PNP322-12',destino:'CHICLAYO', origen:'Lima Terminal',importe:70 },
  '14': { boleto:'B735-29379', nombre:'YURI KATHERINE PRADO GONZALES',     edad:41, doc:'42700259',  pnr:'13021',    destino:'CHEPÉN',   origen:'Ventanilla',  importe:100 },
  '15': { boleto:'KPB-136',    nombre:'NOEMI MARIA LOPEZ CHUMPITAZI',      edad:23, doc:'60855493',  pnr:'12396',    destino:'CHICLAYO', origen:'28 De Julio', importe:90  },
  '16': { boleto:'F400-315',   nombre:'JOSE LUIS OLIVA VASQUEZ',           edad:44, doc:'41139462',  pnr:'13247',    destino:'CHICLAYO', origen:'28 De Julio', importe:108 },
  '17': { boleto:'B703-267',   nombre:'JAVIER EDINSON VASQUEZ GAMARRA',    edad:55, doc:'43338195',  pnr:'10691',    destino:'CHICLAYO', origen:'Plaza Norte', importe:90  },
  '18': { boleto:'B703-268',   nombre:'ALESSANDRO EDINSON VASQUEZ GUEVARA',edad:32, doc:'75230376',  pnr:'10691',    destino:'CHICLAYO', origen:'Plaza Norte', importe:90  },
  '19': { boleto:'B703-269',   nombre:'EDWARD JOEL CHUNGA EGGART',         edad:32, doc:'75301755',  pnr:'10695',    destino:'CHEPÉN',   origen:'Plaza Norte', importe:90  },
  '22': { boleto:'B703-260',   nombre:'JENNY EGGART FERNANDEZ',            edad:46, doc:'40162812',  pnr:'10686',    destino:'CHEPÉN',   origen:'Plaza Norte', importe:90  },
  '24': { boleto:'B703-262',   nombre:'MARTHA SOLEDAD CHOLAN CALLIRGOS',   edad:59, doc:'07144924',  pnr:'10686',    destino:'CHEPÉN',   origen:'Plaza Norte', importe:90  },
  '25': { boleto:'B703-264',   nombre:'ROSA DEL CARMEN',                   edad:32, doc:'40752114',  pnr:'10686',    destino:'CHEPÉN',   origen:'Plaza Norte', importe:90  },
  '26': { boleto:'B703-263',   nombre:'ROMANI CHRISTE',                    edad:32, doc:'76973836',  pnr:'10686',    destino:'CHEPÉN',   origen:'Plaza Norte', importe:90  },
  '27': { boleto:'B400-2439',  nombre:'GRABIELA JULISSA CAJUSOL SANDOVAL', edad:32, doc:'47973094',  pnr:'13091',    destino:'CHICLAYO', origen:'28 De Julio', importe:90  },
  '28': { boleto:'B400-2438',  nombre:'JOSIAS JONATAN MENDOZA ORDOÑEZ',    edad:36, doc:'45817305',  pnr:'13091',    destino:'CHICLAYO', origen:'28 De Julio', importe:90  },
  '29': { boleto:'B703-265',   nombre:'LINDA SAYURI ARCOS CALLIRGOS',      edad:32, doc:'74182095',  pnr:'10686',    destino:'CHEPÉN',   origen:'Plaza Norte', importe:90  },
  '30': { boleto:'B703-266',   nombre:'LUZ MARIEL RAMOS CHOLAN',           edad:32, doc:'78464247',  pnr:'10686',    destino:'CHEPÉN',   origen:'Plaza Norte', importe:90  },
  '31': { boleto:'B737-18679', nombre:'JAQUELINE JANNET SAAVEDRA PURISACA',edad:35, doc:'16629039',  pnr:'TR16886',  destino:'CHICLAYO', origen:'Plaza Norte', importe:150 },
  '33': { boleto:'B400-2581',  nombre:'JESUS ADRIAN GONZALES FLORES',      edad:28, doc:'72032339',  pnr:'14052',    destino:'CHICLAYO', origen:'28 De Julio', importe:120 },
  '34': { boleto:'B738-13007', nombre:'AYMAR JUNIOR PEREZ VASQUEZ',        edad:21, doc:'73576164',  pnr:'14458',    destino:'CHICLAYO', origen:'Ventanilla',  importe:120 },
  '38': { boleto:'B737-18668', nombre:'JULIO EDGARDO LAMELA HERNANDEZ',    edad:51, doc:'19326816',  pnr:'TR16708',  destino:'CHEPÉN',   origen:'Plaza Norte', importe:150 },
  '3A': { boleto:'B703-275B',  nombre:'CARLOS MAMANI QUISPE',              edad:29, doc:'73211001',  pnr:'10705',    destino:'CHICLAYO', origen:'Plaza Norte', importe:90  },
  '6A': { boleto:'B726-17567', nombre:'ROSA FLORES MENDEZ',                edad:44, doc:'41234567',  pnr:'11702',    destino:'CHICLAYO', origen:'28 De Julio', importe:90  },
  '7A': { boleto:'B710-18454', nombre:'PEDRO CASTILLO VARGAS',             edad:38, doc:'48123456',  pnr:'13560',    destino:'CHEPÉN',   origen:'Marcopolo',   importe:120 },
};

// Estado inicial del bus — derivado directamente de PASSENGER_DB
// Asientos no listados = disponibles. PRE_BLOCKED = bloqueados.
const PRE_SOLD    = Object.keys(PASSENGER_DB);   // todos los que tienen datos = vendidos
const PRE_BLOCKED = ['13','21'];                   // bloqueados de antes sin datos de boleto
const PRE_BLOCKED_DATA = {
  '13': { boleto:'—', nombre:'[BLOQUEADO]', edad:'—', doc:'—', pnr:'—', destino:'CHICLAYO', origen:'Lima Terminal', importe:'—', blockCode:'BLQ-M8X3K2-A1B2' },
  '21': { boleto:'—', nombre:'[BLOQUEADO]', edad:'—', doc:'—', pnr:'—', destino:'CHICLAYO', origen:'Lima Terminal', importe:'—', blockCode:'BLQ-N9Y4L3-C3D4' },
};

// SEAT_STATE = fuente de verdad del mapa
const SEAT_STATE       = {};
// BLOCKED_REGISTRY = datos extra de los bloqueados (incluye preblocked + session)
const BLOCKED_REGISTRY = { ...PRE_BLOCKED_DATA };

const SEAT_LAYOUT = [
  ['3A','2A', null,'1A'],
  ['6A','5A', null,'4A'],
  ['9A','8A', null,'7A'],
  ['1',  '2', null, '3'],
  ['5',  '6', null, '7'],
  ['9', '10', null,'11'],
  ['13','14', null,'12'],
  ['17','18', null,'15'],
  ['21','22', null,'16'],
  ['25','26', null,'19'],
  ['29','30', null,'23'],
  ['33','34', null,'27'],
  ['37','38', null,'31'],
  ['41','42', null,'35'],
  ['45','46', null,'39'],
  ['49','50', null,'43'],
  ['53','54', null,'47'],
];

const CAPACIDAD = SEAT_LAYOUT.flat().filter(Boolean).length; // real seat count

const MOCK_BOLETOS = {
  'PNP322-12': { boleta:'B400-4921', pnr:'PNP322-12', nombre:'Juan Carlos', apellido:'Romo',        doc:'25252525', edad:34, importe:70.00, asiento:'12', origen:'Lima Terminal', destino:'CHICLAYO' },
  'PNP001-45': { boleta:'B312-7733', pnr:'PNP001-45', nombre:'María Elena', apellido:'Vargas',       doc:'71234567', edad:28, importe:60.00, asiento:'5A', origen:'Plaza Norte',  destino:'CHICLAYO' },
  'PNP099-81': { boleta:'B519-2201', pnr:'PNP099-81', nombre:'Carlos',      apellido:'Mendoza Ríos', doc:'48901234', edad:52, importe:70.00, asiento:'3A', origen:'Marcopolo',    destino:'CHEPÉN'   },
  'PNP777-33': { boleta:'B888-1145', pnr:'PNP777-33', nombre:'Lucía',       apellido:'Huamán',       doc:'60345678', edad:19, importe:50.00, asiento:'22', origen:'28 De Julio',  destino:'CHICLAYO' },
};

let pendingAction = null;

// ── INIT ───────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initSeats();
  renderSeatGrid();
  setupTabs();
  setupTempTabs();
  setupBoletoSearch();
  setupBlockPanel();
  setupModal();
  setupPlanilla();
  setupVoucher();
  updateDateTime();
  setInterval(updateDateTime, 60000);
  const hint = document.getElementById('demo-hint');
  if (hint) hint.textContent = 'Boletos demo: ' + Object.keys(MOCK_BOLETOS).join(' · ');
});

function updateDateTime() {
  const el = document.getElementById('topbar-date');
  if (!el) return;
  const now = new Date();
  el.textContent = now.toLocaleDateString('es-PE',{ weekday:'short', day:'2-digit', month:'short', year:'2-digit' })
    + ' · ' + now.toLocaleTimeString('es-PE',{ hour:'2-digit', minute:'2-digit' });
}

// ── SEATS ──────────────────────────────────────────────────────────────────
function initSeats() {
  SEAT_LAYOUT.flat().forEach(id => {
    if (!id) return;
    if (PRE_BLOCKED.includes(id))   SEAT_STATE[id] = 'blocked';
    else if (PRE_SOLD.includes(id)) SEAT_STATE[id] = 'sold';
    else                            SEAT_STATE[id] = 'available';
  });
}

function renderSeatGrid() {
  const grid = document.getElementById('seat-grid');
  if (!grid) return;
  grid.innerHTML = '';
  SEAT_LAYOUT.forEach(row => {
    row.forEach(id => {
      const div = document.createElement('div');
      if (!id) { div.className = 'seat aisle'; grid.appendChild(div); return; }
      const state = SEAT_STATE[id];
      div.className = `seat ${state}`;
      div.textContent = id;
      div.title = `Asiento ${id} — ${stateLabel(state)}`;
      if (state === 'available' || state === 'selected') {
        div.addEventListener('click', () => toggleSeat(id));
      }
      grid.appendChild(div);
    });
  });
  updateSeatCount();
}

function toggleSeat(id) {
  SEAT_STATE[id] = (SEAT_STATE[id] === 'available') ? 'selected' : 'available';
  renderSeatGrid();
}

function stateLabel(s) {
  return { available:'Disponible', selected:'Seleccionado', blocked:'Bloqueado', sold:'Vendido' }[s] || s;
}

function getSelectedSeats() {
  return Object.keys(SEAT_STATE).filter(id => SEAT_STATE[id] === 'selected');
}

function updateSeatCount() {
  const counts = {
    available: 0, selected: 0, blocked: 0, sold: 0,
  };
  Object.values(SEAT_STATE).forEach(s => { if (counts[s] !== undefined) counts[s]++; });
  const libres = counts.available + counts.selected;
  const el = document.getElementById('seat-count');
  // badge shows "N disponibles · M bloqueados"
  if (el) el.textContent = `${libres} libres · ${counts.sold} vendidos · ${counts.blocked} bloqueados`;
  // also update planilla header counts live
  document.querySelectorAll('.mf-total-cap').forEach(e     => e.textContent = CAPACIDAD);
  document.querySelectorAll('.mf-total-sold').forEach(e    => e.textContent = counts.sold);
  document.querySelectorAll('.mf-total-blocked').forEach(e => e.textContent = counts.blocked);
  document.querySelectorAll('.mf-total-libres').forEach(e  => e.textContent = libres);
}

// ── TABS ───────────────────────────────────────────────────────────────────
function setupTabs() {
  document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
      const content = document.getElementById('tab-' + tab.dataset.tab);
      if (content) content.classList.add('active');
      toggleLiberacion(tab.dataset.tab);
    });
  });
  // set initial state — Por Boleto is active by default
  toggleLiberacion('por-boleto');
}

function setupTempTabs() {
  document.querySelectorAll('.temp-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.temp-tab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const val = btn.dataset.temp;
      const timeRow = document.getElementById('time-row');
      const daysRow = document.getElementById('days-row');
      if (timeRow) timeRow.style.opacity = (val === 'ninguno' || val === 'permanente') ? '0.4' : '1';
      if (daysRow) daysRow.style.opacity = val === 'ninguno' ? '0.4' : '1';
    });
  });
}

// ── BOLETO SEARCH ──────────────────────────────────────────────────────────
function setupBoletoSearch() {
  const input     = document.getElementById('boleto-input');
  const btnBuscar = document.getElementById('btn-buscar');
  if (!input || !btnBuscar) return;
  input.addEventListener('keydown', e => { if (e.key === 'Enter') doSearch(); });
  btnBuscar.addEventListener('click', doSearch);
}

function doSearch() {
  const input          = document.getElementById('boleto-input');
  const btnBuscar      = document.getElementById('btn-buscar');
  const statusChip     = document.getElementById('status-chip');
  const fetchedSection = document.getElementById('fetched-section');
  const boletoTagWrap  = document.getElementById('boleta-tag-wrap');
  const boletoTag      = document.getElementById('boleta-tag');
  const val = input.value.trim().toUpperCase();
  if (!val) return;

  btnBuscar.innerHTML = '<span class="spinner"></span> Buscando...';
  btnBuscar.classList.add('loading');
  statusChip.className = 'status-chip searching';
  statusChip.innerHTML = '⏳ Consultando...';
  fetchedSection.style.display = 'none';

  setTimeout(() => {
    btnBuscar.innerHTML = '🔍 Buscar';
    btnBuscar.classList.remove('loading');
    const data = MOCK_BOLETOS[val];
    if (data) {
      statusChip.className = 'status-chip found';
      statusChip.innerHTML = '✓ Boleto encontrado';
      boletoTag.textContent = data.boleta;
      boletoTagWrap.style.display = 'block';
      setFetched('f-pnr',     data.pnr);
      setFetched('f-nombre',  data.nombre);
      setFetched('f-apellido',data.apellido);
      setFetched('f-doc',     data.doc);
      setFetched('f-edad',    data.edad + ' años');
      setFetched('f-importe', 'S/ ' + data.importe.toFixed(2));
      setFetched('f-asiento', 'Asiento ' + data.asiento);
      // pre-select embarque/desembarque from boleto original route
      const embEl = document.getElementById('f-embarque');
      const desEl = document.getElementById('f-desembarque');
      if (embEl && data.origen)  embEl.value = data.origen;
      if (desEl && data.destino) desEl.value = data.destino;
      fetchedSection.style.display = 'block';
      const obs = document.getElementById('obs-textarea');
      if (obs && !obs.value) obs.value = `Reasignación por boleto ${data.boleta} — ${data.nombre} ${data.apellido}`;
    } else {
      statusChip.className = 'status-chip error';
      statusChip.innerHTML = '✗ Boleto no encontrado';
      boletoTagWrap.style.display = 'none';
      fetchedSection.style.display = 'none';
      clearFetched();
    }
  }, 900);
}

function setFetched(id, val) { const el = document.getElementById(id); if (el) el.value = val; }
function clearFetched() {
  ['f-pnr','f-nombre','f-apellido','f-doc','f-edad','f-importe','f-asiento'].forEach(id => setFetched(id,''));
  // reset selects to defaults
  const emb = document.getElementById('f-embarque');
  const des = document.getElementById('f-desembarque');
  if (emb) emb.selectedIndex = 0;
  if (des) des.selectedIndex = 0;
}

// ── VOUCHER ────────────────────────────────────────────────────────────────
function setupVoucher() {
  // voucher is auto-generated — no manual button needed
}

function toggleLiberacion(activeTabId) {
  const wrap = document.getElementById('liberacion-wrap');
  if (!wrap) return;
  wrap.style.display = activeTabId === 'por-boleto' ? 'none' : 'block';
}

function openVoucher(data) {
  // If called from confirmAction, data is passed directly.
  // If called from button, read from form fields.
  const nombre   = data?.nombre   || ((document.getElementById('f-apellido')?.value || '') + ' ' + (document.getElementById('f-nombre')?.value || '')).trim().toUpperCase();
  const boleta   = data?.boleta   || document.getElementById('boleta-tag')?.textContent || '—';
  const pnr      = data?.pnr      || document.getElementById('f-pnr')?.value      || '—';
  const importe  = data?.importe  || document.getElementById('f-importe')?.value   || '—';
  const embarque = data?.embarque || document.getElementById('f-embarque')?.value  || '—';
  const desemb   = data?.desemb   || document.getElementById('f-desembarque')?.value || '—';
  const asiento  = data?.asiento  || (getSelectedSeats().join(', ') || '—');
  const code     = data?.blockCode || generateBlockCode();

  document.getElementById('v-asiento').textContent     = asiento;
  document.getElementById('v-nombre').textContent      = nombre || '—';
  document.getElementById('v-boleta').textContent      = boleta;
  document.getElementById('v-pnr').textContent         = pnr;
  document.getElementById('v-embarque').textContent    = embarque;
  document.getElementById('v-desembarque').textContent = desemb;
  document.getElementById('v-importe').textContent     = importe;
  document.getElementById('v-blockcode').textContent   = code;

  document.getElementById('voucher-overlay').classList.add('visible');
}

// ── BLOCK PANEL ────────────────────────────────────────────────────────────
function setupBlockPanel() {
  const btnBloquear = document.getElementById('btn-bloquear-service');
  const panel       = document.getElementById('block-panel');
  const btnClose    = document.getElementById('btn-close-panel');
  if (btnBloquear) {
    btnBloquear.addEventListener('click', () => {
      const isOpen = panel.classList.contains('visible');
      panel.classList.toggle('visible');
      btnBloquear.classList.toggle('active', !isOpen);
      btnBloquear.textContent = isOpen ? 'Bloquear' : '✕ Cerrar';
    });
  }
  if (btnClose) {
    btnClose.addEventListener('click', () => {
      panel.classList.remove('visible');
      if (btnBloquear) { btnBloquear.classList.remove('active'); btnBloquear.textContent = 'Bloquear'; }
    });
  }
  document.getElementById('btn-do-block')?.addEventListener('click',   () => openModal('block'));
  document.getElementById('btn-do-unblock')?.addEventListener('click', () => openModal('unblock'));
}

function generateBlockCode() {
  const ts   = Date.now().toString(36).toUpperCase();
  const rand = Math.random().toString(36).substring(2,6).toUpperCase();
  return 'BLQ-' + ts + '-' + rand;
}

// ── MODAL ──────────────────────────────────────────────────────────────────
function setupModal() {
  document.getElementById('btn-cancel-modal')?.addEventListener('click', closeModal);
  document.getElementById('btn-confirm-modal')?.addEventListener('click', confirmAction);
  document.getElementById('modal-overlay')?.addEventListener('click', e => {
    if (e.target.id === 'modal-overlay') closeModal();
  });
}

function openModal(action) {
  const selected = getSelectedSeats();
  if (selected.length === 0) { showToast('⚠ Selecciona al menos un asiento en el mapa', false); return; }
  pendingAction = action;

  const activeTab = document.querySelector('.tab.active');
  const tipo = activeTab ? activeTab.textContent.replace('NUEVO','').trim() : 'Sucursal';
  const nombre   = document.getElementById('f-nombre')?.value  || '—';
  const apellido = document.getElementById('f-apellido')?.value || '—';
  const boleta   = document.getElementById('boleta-tag')?.textContent || '—';

  document.getElementById('modal-title').textContent         = action === 'block' ? 'Confirmar bloqueo' : 'Confirmar desbloqueo';
  document.getElementById('modal-desc').textContent          = action === 'block'
    ? 'Se bloquearán los asientos seleccionados para LIM-CHIC 22:00.'
    : 'Se liberarán los asientos bloqueados seleccionados.';
  document.getElementById('btn-confirm-modal').textContent   = action === 'block' ? 'Confirmar bloqueo' : 'Confirmar desbloqueo';
  document.getElementById('btn-confirm-modal').style.background = action === 'block' ? '#e74c3c' : '#e67e22';
  document.getElementById('modal-detail').innerHTML = `
    <div><span>Asientos</span><span>${selected.join(', ')}</span></div>
    <div><span>Tipo</span><span>${tipo}</span></div>
    <div><span>Servicio</span><span>LIM-CHIC 22:00 · Mar 12 May</span></div>
    ${nombre !== '—' ? `<div><span>Pasajero</span><span>${nombre} ${apellido}</span></div>` : ''}
    ${boleta !== '—' && boleta !== '' ? `<div><span>Boleta</span><span>${boleta}</span></div>` : ''}
  `;
  document.getElementById('modal-overlay').classList.add('visible');
}

function closeModal() {
  document.getElementById('modal-overlay').classList.remove('visible');
  pendingAction = null;
}

function confirmAction() {
  const selected = getSelectedSeats();
  if (pendingAction === 'block') {
    const activeTab   = document.querySelector('.tab.active');
    const isPorBoleto = activeTab && activeTab.dataset.tab === 'por-boleto';

    // Capture form data once before forEach
    const embarque = document.getElementById('f-embarque')?.value  || 'Lima Terminal';
    const desemb   = document.getElementById('f-desembarque')?.value || 'CHICLAYO';
    const nombre   = document.getElementById('f-nombre')?.value   || '';
    const apellido = document.getElementById('f-apellido')?.value  || '';
    const boleta   = document.getElementById('boleta-tag')?.textContent || '—';
    const pnr      = document.getElementById('f-pnr')?.value      || '—';
    const doc      = document.getElementById('f-doc')?.value      || '—';
    const importe  = document.getElementById('f-importe')?.value   || '—';

    // Use same block code for all seats in this operation
    const code = generateBlockCode();

    selected.forEach(id => {
      SEAT_STATE[id] = 'blocked';
      if (isPorBoleto) {
        BLOCKED_REGISTRY[id] = {
          boleto:    boleta,
          nombre:    (apellido + ' ' + nombre).trim().toUpperCase(),
          edad:      (document.getElementById('f-edad')?.value || '').replace(' años',''),
          doc,
          pnr,
          destino:   desemb,
          origen:    embarque,
          importe:   importe.replace('S/ ',''),
          blockCode: code,
        };
      } else {
        BLOCKED_REGISTRY[id] = {
          boleto:'—', nombre:'[BLOQUEADO]', edad:'—', doc:'—', pnr:'—',
          destino:'CHICLAYO', origen:'Lima Terminal', importe:'—',
          blockCode: generateBlockCode(),
        };
      }
    });

    closeModal();
    renderSeatGrid();
    showToast('✓ Bloqueados: ' + selected.join(', '), true);

    // Auto-open voucher only for Por Boleto blocks
    if (isPorBoleto) {
      openVoucher({
        asiento:   selected.join(', '),
        nombre:    (apellido + ' ' + nombre).trim().toUpperCase(),
        boleta,
        pnr,
        embarque,
        desemb,
        importe,
        blockCode: code,
      });
    }

  } else {
    Object.keys(SEAT_STATE).forEach(id => {
      if (SEAT_STATE[id] === 'blocked') { SEAT_STATE[id] = 'available'; delete BLOCKED_REGISTRY[id]; }
    });
    closeModal();
    renderSeatGrid();
    showToast('✓ Asientos desbloqueados', true);
  }

  const obs = document.getElementById('obs-textarea');
  if (obs) obs.value = '';
}

function showToast(msg, success = true) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.className   = 'toast visible' + (success ? ' success' : '');
  setTimeout(() => { t.className = 'toast'; }, 3500);
}

// ── PLANILLA ── reads directly from SEAT_STATE + PASSENGER_DB + BLOCKED_REGISTRY
function setupPlanilla() {
  document.getElementById('btn-open-planilla')?.addEventListener('click', () => {
    buildManifest();
    document.getElementById('planilla-overlay').classList.add('visible');
  });
  document.getElementById('btn-close-planilla')?.addEventListener('click', () => {
    document.getElementById('planilla-overlay').classList.remove('visible');
  });
  document.getElementById('planilla-overlay')?.addEventListener('click', e => {
    if (e.target.id === 'planilla-overlay') document.getElementById('planilla-overlay').classList.remove('visible');
  });
  document.getElementById('btn-print-planilla')?.addEventListener('click', () => window.print());

  document.querySelectorAll('.planilla-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.planilla-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      document.querySelectorAll('.planilla-sheet').forEach(s => s.style.display = 'none');
      const target = document.getElementById('sheet-' + tab.dataset.sheet);
      if (target) target.style.display = 'block';
    });
  });
}

function buildManifest() {
  // Build rows directly from SEAT_STATE — single source of truth
  const allSeats = SEAT_LAYOUT.flat().filter(Boolean);
  const rows = [];

  allSeats.forEach(id => {
    const state = SEAT_STATE[id];
    if (state === 'available' || state === 'selected') return;

    // Display ID: numeric IDs zero-pad to 2 digits, alpha IDs (3A, 6A) stay as-is
    const isAlpha = /[A-Za-z]/.test(id);
    const displayId = isAlpha ? id : id.padStart(2, '0');

    if (state === 'sold') {
      // Try original ID first, then zero-padded, then stripped leading zeros
      const p = PASSENGER_DB[id] || PASSENGER_DB[displayId] || PASSENGER_DB[String(parseInt(id))] || {};
      rows.push({ asiento: displayId, type: 'sold', ...p });
    } else if (state === 'blocked') {
      const b = BLOCKED_REGISTRY[id] || BLOCKED_REGISTRY[displayId] || {};
      rows.push({ asiento: displayId, type: 'blocked', ...b });
    }
  });

  // Sort numerically, then alpha suffixes
  rows.sort((a, b) => {
    const ai = parseInt(a.asiento) || 999;
    const bi = parseInt(b.asiento) || 999;
    return ai !== bi ? ai - bi : a.asiento.localeCompare(b.asiento);
  });

  // Pad to capacity with empty rows
  const padded = [...rows];
  while (padded.length < CAPACIDAD) padded.push({ type:'empty' });

  // Count for footer
  const totalSold    = Object.values(SEAT_STATE).filter(s => s === 'sold').length;
  const totalBlocked = Object.values(SEAT_STATE).filter(s => s === 'blocked').length;
  const totalLibres  = CAPACIDAD - totalSold - totalBlocked;

  renderSheetBody('mf-tbody-1', padded);
  renderSheetBody('mf-tbody-2', padded);
  renderSheetBody('mf-tbody-3', padded);
  updateSheetTotals(totalSold, totalBlocked, CAPACIDAD, totalLibres);
}

function renderSheetBody(tbodyId, rows) {
  const tbody = document.getElementById(tbodyId);
  if (!tbody) return;
  tbody.innerHTML = '';
  rows.forEach(p => {
    const tr = document.createElement('tr');
    if (p.type === 'blocked') tr.classList.add('row-blocked');

    const importeDisplay = (p.importe && !isNaN(p.importe))
      ? 'S/. ' + parseFloat(p.importe).toFixed(2) : (p.importe || '');
    const blockBadge    = p.type === 'blocked' ? `<span class="block-badge">BLOQ</span>` : '';
    const blockCodeLine = (p.type === 'blocked' && p.blockCode)
      ? `<small style="font-size:6.5pt;color:#e65100;display:block;letter-spacing:0.2px;">${p.blockCode}</small>` : '';

    tr.innerHTML = `
      <td>${p.asiento || '&nbsp;'}</td>
      <td>${p.nombre  || ''}${blockBadge}${blockCodeLine}</td>
      <td>${p.doc     || ''}</td>
      <td>${p.edad    || ''}</td>
      <td>${p.boleto  || ''}</td>
      <td>${p.pnr     || ''}</td>
      <td>${p.destino || ''}</td>
      <td>${(p.origen || '').replace('-LIMA','')}</td>
      <td>${importeDisplay}</td>
    `;
    tbody.appendChild(tr);
  });
}

function updateSheetTotals(sold, blocked, capacidad, libres) {
  document.querySelectorAll('.mf-total-cap').forEach(el     => el.textContent = capacidad);
  document.querySelectorAll('.mf-total-sold').forEach(el    => el.textContent = sold);
  document.querySelectorAll('.mf-total-blocked').forEach(el => el.textContent = blocked);
  document.querySelectorAll('.mf-total-libres').forEach(el  => el.textContent = libres < 0 ? 0 : libres);
}