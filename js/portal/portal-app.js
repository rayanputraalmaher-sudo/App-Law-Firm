// ============================================================================
// LOGIN, LOGOUT & INISIALISASI PORTAL KLIEN (js/portal/portal-app.js)
// ============================================================================
function openModal(title, html) {
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalBody').innerHTML = html;
  document.getElementById('modalOverlay').classList.remove('hidden');
  if (typeof lucide !== "undefined") lucide.createIcons();
}

function closeModal() {
  document.getElementById('modalOverlay').classList.add('hidden');
}


document.getElementById('toggleClientEyeBtn').addEventListener('click', () => {
  const inp = document.getElementById('clientPass');
  const icon = document.getElementById('clientEyeIcon');
  const show = inp.type === 'password';
  inp.type = show ? 'text' : 'password';
  icon.setAttribute('data-lucide', show ? 'eye-off' : 'eye');
  if (typeof lucide !== "undefined") lucide.createIcons();
});

document.getElementById('clientLoginForm').addEventListener('submit', e => {
  e.preventDefault();
  const email = document.getElementById('clientEmail').value.trim().toLowerCase();
  const pass = document.getElementById('clientPass').value;
  const err = document.getElementById('clientLoginErr');
  syncFromInternalApp(portalDb);
  const found = portalDb.clients.find(c => String(c.email || '').trim().toLowerCase() === email);
  if (!found) {
    err.textContent = 'Email tidak terdaftar di sistem firma hukum.';
    err.classList.remove('hidden');
    return;
  }
  if (found.portalEnabled === false) {
    err.textContent = 'Akses Portal Klien untuk akun ini sedang dinonaktifkan oleh firma hukum.';
    err.classList.remove('hidden');
    return;
  }
  const expectedPass = (found.portalPassword && String(found.portalPassword).trim()) ? String(found.portalPassword).trim() : 'klien2026';
  if (pass !== expectedPass) {
    err.textContent = 'Kata sandi salah. Periksa kembali kata sandi akun Portal Klien Anda.';
    err.classList.remove('hidden');
    return;
  }
  err.classList.add('hidden');
  try { localStorage.setItem(PORTAL_AUTH_KEY, JSON.stringify({ id: found.id })); } catch (ex) {}
  renderPortal();
  initOneSignal();
  showToast(`Selamat datang, ${found.name}`);
});

document.getElementById('clientLogoutBtn').addEventListener('click', () => {
  try { localStorage.removeItem(PORTAL_AUTH_KEY); } catch (ex) {}
  document.getElementById('clientPass').value = '';
  renderPortal();
});


document.getElementById('closeModalBtn').addEventListener('click', closeModal);
document.getElementById('modalOverlay').addEventListener('click', e => {
  if (e.target.id === 'modalOverlay') closeModal();
});

window.addEventListener('DOMContentLoaded', renderPortal);

function manualSyncPortalDocs() {
  syncFromInternalApp(portalDb);
  savePortalState();
  renderPortal();
  showToast('Daftar dokumen berhasil disinkronkan');
}


document.getElementById('standbyToggle').addEventListener('change', e => {
  toggleStandbyMode(e.target.checked);
});

window.addEventListener('storage', (ev) => {
  if (ev.key === 'ack_partners_db_v2') {
    checkPortalUpdates(true);
  } else if (ev.key === PORTAL_NOTIF_LOG_KEY || ev.key === PORTAL_STANDBY_KEY) {
    updateNotifUI();
  }
});

lastPortalSig = computePortalSignature(portalDb);
updateNotifUI();
initOneSignal();
if (isStandbyEnabled()) startStandbyWatcher();
