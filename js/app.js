// ============================================================================
// ROUTER UTAMA & INISIALISASI APLIKASI (js/app.js)
// ============================================================================
const MODULE_RENDERERS = {
  dashboard: renderDashboard,
  matters:   renderMatters,
  clients:   renderClients,
  digital_archive: renderDigitalArchive,
  legal_analysis: renderLegalAnalysis,
  legal_channel:  renderLegalChannel,
  sworn_translator: renderSwornTranslator,
  schedule:  renderSchedule,
  time:      renderTime,
  billing:   renderBilling,
  team:      renderTeam,
  accounts:  renderAccounts
};

function renderSidebarNav() {
  const nav = document.getElementById('navMenu');
  if (!nav || typeof APP_MENUS === 'undefined') return;
  nav.innerHTML = APP_MENUS.map(m => `
    <button type="button" data-tab="${m.id}" class="nav-btn ${m.id === currentTab ? 'tab-active' : 'tab-idle'} w-full flex items-center gap-3 px-5 py-2.5 text-sm font-medium text-left transition">
      <i data-lucide="${m.icon}" class="w-4 h-4 shrink-0"></i> <span class="leading-snug">${esc(m.label)}</span>
    </button>
  `).join('');
  nav.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });
}

function openModal(title, html) {
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalBody').innerHTML = html;
  document.getElementById('modalOverlay').classList.remove('hidden');
  if (typeof lucide !== "undefined") lucide.createIcons();
}

function closeModal() {
  document.getElementById('modalOverlay').classList.add('hidden');
}


let tabHistory = ['dashboard'];

function updateBackButtonUI() {
  const btn = document.getElementById('appBackBtn');
  if (!btn) return;
  const show = currentTab !== 'dashboard' || tabHistory.length > 1;
  btn.classList.toggle('hidden', !show);
}

function goBackTab() {
  const modal = document.getElementById('modalOverlay');
  if (modal && !modal.classList.contains('hidden')) {
    closeModal();
    return;
  }
  if (tabHistory.length > 1) {
    tabHistory.pop();
    const prev = tabHistory[tabHistory.length - 1] || 'dashboard';
    try { history.replaceState({ tab: prev }, '', '#' + prev); } catch (e) {}
    switchTab(prev, true);
  } else if (currentTab !== 'dashboard') {
    tabHistory = ['dashboard'];
    try { history.replaceState({ tab: 'dashboard' }, '', '#dashboard'); } catch (e) {}
    switchTab('dashboard', true);
  }
}

function switchTab(tab, fromHistory = false) {
  if (!fromHistory && tab !== currentTab) {
    tabHistory.push(tab);
    if (tabHistory.length > 20) tabHistory.shift();
    try { history.pushState({ tab }, '', '#' + tab); } catch (e) {}
  }
  currentTab = tab;
  document.querySelectorAll('.nav-btn').forEach(btn => {
    const active = btn.dataset.tab === tab;
    btn.classList.toggle('tab-active', active);
    btn.classList.toggle('tab-idle', !active);
  });
  const [t, sub] = TAB_META[tab] || ['ACK & Partners', ''];
  document.getElementById('pageTitle').textContent = t;
  document.getElementById('pageSubtitle').textContent = sub;
  document.getElementById('sidebar').classList.add('hidden');
  updateBackButtonUI();
  render();
}

try { history.replaceState({ tab: 'dashboard' }, '', '#dashboard'); } catch (e) {}
window.addEventListener('popstate', (e) => {
  const modal = document.getElementById('modalOverlay');
  if (modal && !modal.classList.contains('hidden')) {
    closeModal();
    try { history.pushState({ tab: currentTab }, '', '#' + currentTab); } catch (err) {}
    return;
  }
  if (e.state && e.state.tab) {
    if (tabHistory.length > 1) tabHistory.pop();
    switchTab(e.state.tab, true);
  } else if (currentTab !== 'dashboard') {
    tabHistory = ['dashboard'];
    switchTab('dashboard', true);
    try { history.pushState({ tab: 'dashboard' }, '', '#dashboard'); } catch (err) {}
  }
});


function render() {
  const container = document.getElementById('appContent');
  try {
    const renderer = MODULE_RENDERERS[currentTab];
    if (typeof renderer === 'function') container.innerHTML = renderer();
  } catch (err) {
    console.error('Render error:', err);
    container.innerHTML = `<div class="bg-white rounded-xl border border-rose-200 p-6 text-sm text-rose-700">Terjadi kesalahan saat memuat modul <b>${esc(currentTab)}</b>: ${esc(err.message)}</div>`;
  }
  if (typeof lucide !== 'undefined') if (typeof lucide !== "undefined") lucide.createIcons();
  if (currentTab === 'dashboard') initDashboardCharts();
  if (currentTab === 'legal_channel') {
    if (typeof lcSubTab !== 'undefined' && lcSubTab === 'pleidoi' && typeof buildPleidoiDraft === 'function') buildPleidoiDraft();
    if (typeof lcSubTab !== 'undefined' && lcSubTab === 'waris' && typeof calculateWarisKhi === 'function') calculateWarisKhi();
    if (typeof lcSubTab !== 'undefined' && lcSubTab === 'severance' && typeof calculateSeverance === 'function') calculateSeverance();
  }
}

// --- Interactive Actions & Modals ---

const DELETED_RECORDS_KEY = 'ack_deleted_records_v1';

function getDeletedRecordsMap() {
  try {
    const raw = localStorage.getItem(DELETED_RECORDS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (e) { return {}; }
}

function markRecordDeleted(collection, id) {
  try {
    const map = getDeletedRecordsMap();
    if (!Array.isArray(map[collection])) map[collection] = [];
    if (!map[collection].some(x => String(x) === String(id))) {
      map[collection].push(String(id));
    }
    localStorage.setItem(DELETED_RECORDS_KEY, JSON.stringify(map));
  } catch (e) {}
}

function clearDeletedRecordsMap() {
  try { localStorage.removeItem(DELETED_RECORDS_KEY); } catch (e) {}
}

function confirmDeleteRecord(collection, id, label) {
  openModal('Konfirmasi Hapus Data', `
    <div class="space-y-4">
      <p class="text-slate-700">Apakah Anda yakin ingin menghapus data <b>${esc(label)}</b>? Tindakan ini tidak dapat dibatalkan.</p>
      <div class="flex justify-end gap-2">
        <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-lg border border-slate-300 text-slate-700">Batal</button>
        <button type="button" id="confirmDeleteBtn" class="px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-medium">Ya, Hapus</button>
      </div>
    </div>
  `);
  document.getElementById('confirmDeleteBtn').addEventListener('click', () => {
    db[collection] = db[collection].filter(item => String(item.id) !== String(id));
    markRecordDeleted(collection, id);
    if (typeof deleteFromSheet === 'function') deleteFromSheet(collection, id);
    saveState();
    closeModal();
    render();
    showToast(`Data "${label}" berhasil dihapus`);
  });
}


document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.addEventListener('click', () => switchTab(btn.dataset.tab));
});
document.getElementById('mobileMenuBtn').addEventListener('click', () => {
  document.getElementById('sidebar').classList.remove('hidden');
  document.getElementById('sidebar').classList.add('fixed', 'inset-y-0', 'left-0', 'flex', 'flex-col', 'w-64');
});
document.getElementById('closeMobileMenuBtn').addEventListener('click', () => {
  document.getElementById('sidebar').classList.add('hidden');
});
document.getElementById('closeModalBtn').addEventListener('click', closeModal);
document.getElementById('modalOverlay').addEventListener('click', e => {
  if (e.target.id === 'modalOverlay') closeModal();
});
document.getElementById('globalSearchInput').addEventListener('input', e => {
  searchQuery = e.target.value;
  render();
});
document.getElementById('quickAddTimeBtn').addEventListener('click', openAddTimeModal);
document.getElementById('exportJsonBtn').addEventListener('click', () => {
  const blob = new Blob([JSON.stringify(db, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'ack_partners_db_export.json'; a.click();
  URL.revokeObjectURL(url);
  showToast('Data JSON berhasil diekspor');
});
document.getElementById('resetDataBtn').addEventListener('click', () => {
  clearDeletedRecordsMap();
  try {
    localStorage.removeItem('ack_la_hidden_client_pills_v1');
    localStorage.removeItem('ack_la_hidden_opposing_pills_v1');
  } catch (e) {}
  db = getSeedData();
  saveState();
  render();
  showToast('Data demo dikembalikan ke awal');
});

document.getElementById('sheetConfigBtn').addEventListener('click', openSheetConfigModal);
document.getElementById('syncSheetBtn').addEventListener('click', () => syncFromSheet(false));
document.getElementById('togglePasswordBtn').addEventListener('click', () => {
  const inp = document.getElementById('loginPassword');
  const icon = document.getElementById('eyeIcon');
  const isHidden = inp.type === 'password';
  inp.type = isHidden ? 'text' : 'password';
  icon.setAttribute('data-lucide', isHidden ? 'eye-off' : 'eye');
  if (typeof lucide !== "undefined") lucide.createIcons();
});

function fillRoleLogin(email) {
  document.getElementById('loginEmail').value = email;
  document.getElementById('loginPassword').value = 'ack2026';
}

document.getElementById('loginForm').addEventListener('submit', e => {
  e.preventDefault();
  const loginId = document.getElementById('loginEmail').value.trim().toLowerCase();
  const pass = document.getElementById('loginPassword').value;
  const errEl = document.getElementById('loginError');
  const user = db.users.find(u => u.email.toLowerCase() === loginId || u.username.toLowerCase() === loginId);
  if (!user || user.password !== pass) {
    errEl.textContent = 'Email/username atau kata sandi salah.';
    errEl.classList.remove('hidden');
    return;
  }
  if (!user.isActive) {
    errEl.textContent = 'Akun ini sedang dinonaktifkan oleh Administrator.';
    errEl.classList.remove('hidden');
    return;
  }
  const userObj = { id: user.id, email: user.email, name: user.name, role: user.role, title: (getRoleMap()[user.role]?.label || user.role) };
  try { localStorage.setItem(AUTH_KEY, JSON.stringify(userObj)); } catch (err) {}
  errEl.classList.add('hidden');
  applyAuthUI();
  render();
  showToast(`Selamat datang, ${userObj.name} (${userObj.title})`);
});

document.getElementById('logoutBtn').addEventListener('click', () => {
  try { localStorage.removeItem(AUTH_KEY); } catch (err) {}
  document.getElementById('loginPassword').value = '';
  applyAuthUI();
  showToast('Anda telah keluar dari sistem');
});

document.getElementById('standbyToggle').addEventListener('change', e => {
  toggleStandbyMode(e.target.checked);
});

window.addEventListener('storage', e => {
  if (e.key === STORAGE_KEY && e.newValue) {
    try {
      db = JSON.parse(e.newValue);
      render();
      pushNotification('Pembaruan Data Aplikasi', 'Ada perubahan data dari tab lain atau Portal Klien.', 'portal', true);
    } catch (err) {}
  } else if (e.key === 'ack_client_portal_sync_v1') {
    pushNotification('Aktivitas Portal Klien', 'Klien baru saja memperbarui persetujuan biaya atau bukti transfer.', 'portal', true);
    if (getSheetUrl()) syncFromSheet(true);
  }
});

window.addEventListener('DOMContentLoaded', () => {
  renderSidebarNav();
  updateSyncBadge();
  updateNotifUI();
initOneSignal();
  applyAuthUI();
  render();
  if (isStandbyEnabled()) startStandbyWatcher();
  if (getSheetUrl()) syncFromSheet(true);
});
