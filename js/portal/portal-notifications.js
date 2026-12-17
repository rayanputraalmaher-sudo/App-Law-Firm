// ============================================================================
// ONESIGNAL & MODE STANDBY PORTAL KLIEN (js/portal/portal-notifications.js)
// ============================================================================
function showNotifPopup(title, message, type = 'info') {
  const container = document.getElementById('toastContainer');
  if (!container) return;
  const el = document.createElement('div');
  const borderCls = type === 'error' ? 'border-rose-300' : 'border-gold-500/50';
  const bgCls = type === 'error' ? 'bg-rose-700' : 'bg-navy-900';
  const titleCls = type === 'error' ? 'text-rose-100' : 'text-gold-500';
  el.className = `${bgCls} ${borderCls} border text-white px-3.5 py-3 rounded-xl shadow-2xl flex items-start gap-3 transition-all duration-300 max-w-sm`;
  el.innerHTML = `
    <img src="assets/logo.png" alt="ACK Law Firm Logo" class="w-9 h-9 rounded-full object-cover bg-white shadow-sm ring-2 ring-white/20 shrink-0 mt-0.5" />
    <div class="min-w-0 flex-1">
      <div class="text-[11px] font-bold uppercase tracking-wide ${titleCls} leading-tight">${esc(title)}</div>
      <div class="text-xs text-white/95 mt-0.5 leading-snug break-words">${esc(message)}</div>
    </div>
    <button type="button" aria-label="Tutup notifikasi" class="text-white/60 hover:text-white shrink-0 p-0.5 rounded" onclick="this.parentElement.remove()">
      <svg xmlns="http://www.w3.org/2000/svg" class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
    </button>
  `;
  container.appendChild(el);
  setTimeout(() => { el.style.opacity = '0'; el.style.transform = 'translateY(6px)'; setTimeout(() => el.remove(), 300); }, 4200);
}

function showToast(msg, type = 'success', silentNotif = false) {
  const title = type === 'error' ? 'Perhatian — Portal Klien ACK' : 'Portal Klien ACK';
  showNotifPopup(title, msg, type);
  const skipPrefixes = ['Selamat datang', 'Anda telah keluar', 'Mengunduh'];
  if (!silentNotif && type !== 'error' && !skipPrefixes.some(p => msg.startsWith(p))) {
    pushNotification('Info Portal Klien ACK', msg, 'update', false);
    if (isStandbyEnabled()) sendNativeNotification('Info Portal Klien ACK', msg);
  }
}


const PORTAL_STANDBY_KEY = 'ack_portal_standby_mode_v1';
const ONESIGNAL_APP_ID_KEY = 'ack_onesignal_app_id_v1';

function getOneSignalAppId() {
  try { return localStorage.getItem(ONESIGNAL_APP_ID_KEY) || ''; } catch (e) { return ''; }
}
function setOneSignalAppId(id) {
  try {
    if (id && id.trim()) localStorage.setItem(ONESIGNAL_APP_ID_KEY, id.trim());
    else localStorage.removeItem(ONESIGNAL_APP_ID_KEY);
  } catch (e) {}
}
function initOneSignal() {
  const appId = getOneSignalAppId();
  if (!appId || typeof window.OneSignalDeferred === 'undefined') return;
  window.OneSignalDeferred.push(async function(OneSignal) {
    try {
      if (!window._ackPortalOneSignalInited) {
        await OneSignal.init({
          appId: appId,
          serviceWorkerParam: { scope: './' },
          serviceWorkerPath: 'OneSignalSDKWorker.js',
          allowLocalhostAsSecureOrigin: true
        });
        window._ackPortalOneSignalInited = true;
      }
      const client = typeof getAuthClient === 'function' ? getAuthClient() : null;
      if (client && client.email) {
        await OneSignal.login(client.email.toLowerCase());
        await OneSignal.User.addTags({ role: 'client', client_name: client.name || '' });
      }
      if (isStandbyEnabled()) {
        await OneSignal.User.PushSubscription.optIn();
      }
      updateNotifUI();
    } catch (e) {}
  });
}
const PORTAL_NOTIF_LOG_KEY = 'ack_portal_notifications_v1';
let portalStandbyTimer = null;
let lastPortalSig = '';

function isStandbyEnabled() {
  try { return localStorage.getItem(PORTAL_STANDBY_KEY) === '1'; } catch (e) { return false; }
}
function setStandbyEnabled(val) {
  try { localStorage.setItem(PORTAL_STANDBY_KEY, val ? '1' : '0'); } catch (e) {}
}
function getNotifLog() {
  try {
    const raw = localStorage.getItem(PORTAL_NOTIF_LOG_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) { return []; }
}
function saveNotifLog(list) {
  try { localStorage.setItem(PORTAL_NOTIF_LOG_KEY, JSON.stringify(list.slice(0, 50))); } catch (e) {}
}

function updateNotifUI() {
  const active = isStandbyEnabled();
  const log = getNotifLog();
  const unread = log.filter(n => !n.read).length;

  const toggle = document.getElementById('standbyToggle');
  if (toggle) toggle.checked = active;
  const dot = document.getElementById('standbyDot');
  if (dot) dot.className = `w-2 h-2 rounded-full shrink-0 ${active ? 'bg-emerald-500 animate-pulse' : 'bg-slate-300'}`;
  const st = document.getElementById('standbyStatusText');
  if (st) st.textContent = active
    ? 'Standby Aktif — Pantau pembaruan perkara & notifikasi otomatis aktif'
    : 'Nonaktif — Aktifkan agar tetap standby & terima notifikasi';

  const pill = document.getElementById('standbyHeaderPill');
  if (pill) {
    pill.textContent = active ? 'Standby Aktif' : 'Standby Off';
    pill.className = `hidden sm:inline text-[11px] font-semibold ${active ? 'text-emerald-300' : 'text-slate-300'}`;
  }
  document.querySelectorAll('.notif-badge').forEach(b => {
    b.textContent = unread > 99 ? '99+' : String(unread);
    b.classList.toggle('hidden', unread === 0);
  });
}

function sendNativeNotification(title, body) {
  if (!isStandbyEnabled() || !('Notification' in window) || Notification.permission !== 'granted') return;
  try {
    const opts = {
      body,
      tag: 'ack-portal-notif',
      renotify: true,
      icon: 'assets/icon-192.png',
      badge: 'assets/badge-96.png?v=2'
    };
    if (navigator.serviceWorker && navigator.serviceWorker.controller) {
      navigator.serviceWorker.ready.then(reg => {
        reg.showNotification(title, opts);
      }).catch(() => {});
    } else {
      new Notification(title, opts);
    }
  } catch (e) {}
}

function pushNotification(title, message, category = 'info', triggerNative = true) {
  const list = getNotifLog();
  const now = new Date();
  list.unshift({
    id: Date.now() + Math.floor(Math.random() * 1000),
    title,
    message,
    category,
    time: now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
    date: now.toLocaleDateString('id-ID'),
    read: false
  });
  saveNotifLog(list);
  updateNotifUI();
  if (triggerNative) { sendNativeNotification(title, message); showNotifPopup(title, message); }
}

function computePortalSignature(d) {
  if (!d) return '';
  return JSON.stringify({
    c: (d.clients || []).map(x => `${x.id}:${JSON.stringify(x.permissions || {})}`),
    m: (d.matters || []).map(x => `${x.id}:${x.status}:${x.progress}:${x.title}`),
    h: (d.hearings || []).map(x => `${x.id}:${x.status}:${x.datetime}`),
    doc: (d.documents || []).map(x => `${x.id}:${x.version}:${x.title}`),
    inv: (d.invoices || []).map(x => `${x.id}:${x.status}:${x.paidAmount}`)
  });
}

function checkPortalUpdates(notify = true) {
  const before = lastPortalSig || computePortalSignature(portalDb);
  syncFromInternalApp(portalDb);
  const after = computePortalSignature(portalDb);
  if (after !== before) {
    lastPortalSig = after;
    savePortalState();
    if (getAuthClient()) renderPortal();
    if (notify) {
      pushNotification('Pembaruan dari Firma Hukum', 'Terdapat pembaruan pada perkara, jadwal sidang, dokumen, atau tagihan Anda.', 'sync', true);
    }
  } else {
    lastPortalSig = after;
  }
}

function startStandbyWatcher() {
  stopStandbyWatcher();
  if (!isStandbyEnabled()) return;
  portalStandbyTimer = setInterval(() => {
    checkPortalUpdates(true);
  }, 20000);
}

function stopStandbyWatcher() {
  if (portalStandbyTimer) {
    clearInterval(portalStandbyTimer);
    portalStandbyTimer = null;
  }
}

async function toggleStandbyMode(enabled) {
  setStandbyEnabled(enabled);
  if (enabled) {
    if ('Notification' in window && Notification.permission === 'default') {
      try { await Notification.requestPermission(); } catch (e) {}
    }
    if (getOneSignalAppId() && typeof window.OneSignalDeferred !== 'undefined') {
      window.OneSignalDeferred.push(async function(OneSignal) {
        try {
          await OneSignal.Notifications.requestPermission();
          await OneSignal.User.PushSubscription.optIn();
        } catch (e) {}
      });
    }
    startStandbyWatcher();
    updateNotifUI();
    pushNotification('Mode Standby Diaktifkan', 'Portal Klien siap memantau pembaruan perkara, jadwal, dokumen & tagihan.', 'system', true);
    showToast('Mode Standby & Notifikasi diaktifkan', 'success', true);
  } else {
    stopStandbyWatcher();
    updateNotifUI();
    showToast('Mode Standby dinonaktifkan', 'success', true);
  }
}

function openNotificationCenter() {
  const log = getNotifLog();
  const perm = ('Notification' in window) ? Notification.permission : 'unsupported';
  const permLabel = perm === 'granted' ? 'Diizinkan' : perm === 'denied' ? 'Diblokir Browser' : perm === 'default' ? 'Belum Diizinkan' : 'Tidak Didukung';
  const permCls = perm === 'granted' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-amber-50 text-amber-700 border-amber-200';
  const active = isStandbyEnabled();
  openModal('Pusat Notifikasi & Mode Standby', `
    <div class="space-y-4">
      <div class="hidden p-3 bg-sky-50/70 border border-sky-200 rounded-lg space-y-2" style="display:none">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="font-semibold text-navy-900 text-xs">Push Notification HP (OneSignal — Aktif Saat Aplikasi Tertutup)</div>
          <span class="px-1.5 py-0.5 rounded text-[10px] font-semibold border ${getOneSignalAppId() ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-amber-50 text-amber-700 border-amber-200'}">${getOneSignalAppId() ? 'App ID Terpasang' : 'Belum Diatur'}</span>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <input id="oneSignalAppIdInput" type="text" value="${esc(getOneSignalAppId())}" placeholder="Tempel OneSignal App ID yang sama dengan Aplikasi Internal" class="flex-1 min-w-[200px] border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs font-mono bg-white" />
          <button type="button" onclick="setOneSignalAppId(document.getElementById('oneSignalAppIdInput').value); initOneSignal(); showToast('OneSignal App ID disimpan', 'success', true); openNotificationCenter();" class="px-3 py-1.5 rounded-lg bg-navy-700 hover:bg-navy-800 text-white text-xs font-semibold">Simpan App ID</button>
        </div>
        <p class="text-[11px] text-slate-600 leading-relaxed">Aktifkan <b>Mode Standby</b> dan simpan <b>OneSignal App ID</b> agar HP Anda menerima pop-up otomatis dari firma hukum meskipun Portal Klien sedang tertutup.</p>
      </div>
      <div class="p-3 bg-slate-50 border border-slate-200 rounded-lg flex flex-wrap items-center justify-between gap-3">
        <div>
          <div class="font-semibold text-navy-900 text-xs">Mode Standby &amp; Notifikasi Real-Time</div>
          <div class="text-[11px] text-slate-500">Izin Browser: <span class="px-1.5 py-0.5 rounded border ${permCls}">${permLabel}</span></div>
        </div>
        <div class="flex items-center gap-2">
          ${perm === 'default' ? `<button type="button" onclick="Notification.requestPermission().then(() => openNotificationCenter())" class="px-2.5 py-1 rounded bg-navy-700 text-white text-xs font-medium">Izinkan Browser</button>` : ''}
          <button type="button" onclick="toggleStandbyMode(${!active}).then(() => openNotificationCenter())" class="px-3 py-1 rounded text-xs font-semibold ${active ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-700'}">${active ? 'Standby: ON' : 'Standby: OFF'}</button>
        </div>
      </div>
      <div class="flex items-center justify-between gap-2">
        <span class="text-xs font-semibold text-slate-700">Riwayat Perubahan &amp; Informasi (${log.length})</span>
        <div class="flex items-center gap-1.5">
          <button type="button" onclick="pushNotification('Tes Notifikasi Portal Klien', 'Notifikasi perubahan & informasi Portal Klien berjalan normal.', 'info', true); openNotificationCenter();" class="px-2.5 py-1 rounded border border-slate-300 hover:bg-slate-50 text-xs font-medium">Tes Notifikasi</button>
          <button type="button" onclick="saveNotifLog(getNotifLog().map(n => ({...n, read:true}))); updateNotifUI(); openNotificationCenter();" class="px-2.5 py-1 rounded border border-slate-300 hover:bg-slate-50 text-xs font-medium">Tandai Dibaca</button>
          <button type="button" onclick="saveNotifLog([]); updateNotifUI(); openNotificationCenter();" class="px-2.5 py-1 rounded border border-rose-200 text-rose-600 hover:bg-rose-50 text-xs font-medium">Bersihkan</button>
        </div>
      </div>
      <div class="divide-y divide-slate-100 max-h-72 overflow-y-auto border border-slate-200 rounded-lg">
        ${log.length === 0
          ? `<div class="p-6 text-center text-xs text-slate-400">Belum ada notifikasi. Aktifkan Mode Standby untuk memantau pembaruan otomatis.</div>`
          : log.map(n => `
            <div class="p-3 ${n.read ? 'bg-white' : 'bg-blue-50/40'} flex items-start justify-between gap-3">
              <div class="flex items-start gap-2.5 min-w-0">
                <img src="assets/logo.png" alt="ACK Law Firm" class="w-8 h-8 rounded-full object-cover bg-white border border-slate-200 shadow-xs shrink-0" />
                <div class="min-w-0">
                  <div class="flex items-center gap-1.5">
                    ${!n.read ? '<span class="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0"></span>' : ''}
                    <span class="text-xs font-semibold text-navy-900">${esc(n.title)}</span>
                  </div>
                  <p class="text-xs text-slate-600 mt-0.5">${esc(n.message)}</p>
                </div>
              </div>
              <span class="text-[10px] text-slate-400 shrink-0 whitespace-nowrap">${esc(n.time)}</span>
            </div>
          `).join('')}
      </div>
    </div>
  `);
}

