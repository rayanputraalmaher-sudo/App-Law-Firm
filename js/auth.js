// ============================================================================
// OTENTIKASI & HAK AKSES PERAN (js/auth.js)
// ============================================================================
const AUTH_KEY = 'ack_partners_auth_v2';

function getRoleMap() {
  if (typeof db === 'undefined' || !db || typeof db !== 'object') {
    return typeof DEFAULT_ROLE_PERMISSIONS !== 'undefined' ? DEFAULT_ROLE_PERMISSIONS : {};
  }
  if (!db.rolePermissions || typeof db.rolePermissions !== 'object') {
    if (typeof DEFAULT_ROLE_PERMISSIONS !== 'undefined') {
      db.rolePermissions = JSON.parse(JSON.stringify(DEFAULT_ROLE_PERMISSIONS));
    } else {
      db.rolePermissions = {};
    }
  }
  return db.rolePermissions;
}

function getCurrentRolePerm() {
  const u = getAuthUser();
  const map = getRoleMap();
  const fallback = typeof DEFAULT_ROLE_PERMISSIONS !== 'undefined'
    ? DEFAULT_ROLE_PERMISSIONS.managing_partner
    : { tabs: ['dashboard'] };
  return map[u?.role || 'managing_partner'] || map.managing_partner || fallback;
}

function canAccessTab(tab) {
  return (getCurrentRolePerm().tabs || []).includes(tab);
}

function getAuthUser() {
  try {
    const raw = localStorage.getItem(AUTH_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

function setAuthUser(user) {
  try {
    const { password, ...safeUser } = user || {};
    localStorage.setItem(AUTH_KEY, JSON.stringify(safeUser));
  } catch (e) { /* ignore storage quota errors */ }
}

function clearAuthUser() {
  try {
    localStorage.removeItem(AUTH_KEY);
  } catch (e) { /* ignore */ }
}

function showLoginError(msg) {
  const errEl = document.getElementById('loginError');
  if (!errEl) return;
  errEl.textContent = msg;
  errEl.classList.remove('hidden');
}

function clearLoginError() {
  const errEl = document.getElementById('loginError');
  if (!errEl) return;
  errEl.textContent = '';
  errEl.classList.add('hidden');
}

// Opsional: hash SHA-256 (tidak menyimpan password plaintext di kode)
async function sha256Hex(text) {
  if (!window.crypto || !window.crypto.subtle) return '';
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(String(text || '')));
  return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
}

// Kosongkan agar mode demo tidak memblokir login setelah password dihapus dari store.js.
const DEMO_PASS_HASH = '';

function getCombinedUsers() {
  const seedUsers = (typeof getSeedData === 'function' && Array.isArray(getSeedData().users))
    ? getSeedData().users
    : [];
  const dbUsers = (typeof db !== 'undefined' && Array.isArray(db.users))
    ? db.users
    : [];

  const merged = [];
  const seen = new Set();

  for (const u of dbUsers) {
    if (!u) continue;
    const key = String(u.email || u.username || u.id || '').toLowerCase();
    merged.push(u);
    if (key) seen.add(key);
  }
  for (const u of seedUsers) {
    if (!u) continue;
    const key = String(u.email || u.username || u.id || '').toLowerCase();
    if (!key || !seen.has(key)) {
      merged.push(u);
      if (key) seen.add(key);
    }
  }
  return merged;
}

async function authenticateAdvokat(identifier, passwordInput = '', options = {}) {
  const key = String(identifier || '').trim().toLowerCase();
  const userList = getCombinedUsers();

  let matched = userList.find(u =>
    u && u.isActive !== false &&
    (String(u.email || '').toLowerCase() === key || String(u.username || '').toLowerCase() === key)
  );

  if (!matched && key) {
    matched = userList.find(u =>
      u && u.isActive !== false &&
      String(u.name || '').toLowerCase() === key
    );
  }

  if (!matched) {
    return { ok: false, message: 'Akun advokat/staf tidak ditemukan atau nonaktif.' };
  }

  if (!options.skipPasswordCheck && DEMO_PASS_HASH) {
    const inputHash = await sha256Hex(passwordInput);
    if (inputHash !== DEMO_PASS_HASH) {
      return { ok: false, message: 'Kata sandi tidak sesuai.' };
    }
  }

  const { password, ...safeUser } = matched;
  const roleLabel = getRoleMap()[safeUser.role]?.label || safeUser.title || safeUser.role;
  const sessionUser = { ...safeUser, title: roleLabel };

  setAuthUser(sessionUser);
  clearLoginError();
  applyAuthUI();
  if (typeof render === 'function') render();
  if (typeof showToast === 'function') showToast(`Selamat datang, ${sessionUser.name} (${roleLabel})`);
  return { ok: true, user: sessionUser };
}

function fillRoleLogin(identifier) {
  const emailInput = document.getElementById('loginEmail');
  const passInput = document.getElementById('loginPassword');
  if (emailInput) emailInput.value = identifier || '';
  if (passInput) {
    passInput.required = false;
    passInput.value = '';
  }
  clearLoginError();
}

function logoutAdvokat() {
  clearAuthUser();
  applyAuthUI();
}

function applyAuthUI() {
  const user = getAuthUser();
  const overlay = document.getElementById('loginOverlay');
  if (user) {
    if (overlay) overlay.classList.add('hidden');
    const userEl = document.getElementById('currentUserLabel');
    const roleEl = document.getElementById('currentRoleLabel');
    if (userEl) userEl.textContent = user.name || '';
    const roleInfo = getRoleMap()[user.role];
    if (roleEl) roleEl.textContent = roleInfo ? roleInfo.label : (user.title || user.role || '');
    document.querySelectorAll('.nav-btn').forEach(btn => {
      btn.classList.toggle('hidden', !canAccessTab(btn.dataset.tab));
    });
    if (typeof currentTab !== 'undefined' && !canAccessTab(currentTab) && typeof switchTab === 'function') {
      switchTab('dashboard');
    }
  } else {
    if (overlay) overlay.classList.remove('hidden');
  }
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

function initAuthUI() {
  const form = document.getElementById('loginForm');
  const passInput = document.getElementById('loginPassword');
  const toggleBtn = document.getElementById('togglePasswordBtn');

  if (passInput && !DEMO_PASS_HASH) {
    passInput.required = false;
  }

  if (toggleBtn && passInput && !toggleBtn.dataset.authBound) {
    toggleBtn.dataset.authBound = '1';
    toggleBtn.addEventListener('click', () => {
      const isPwd = passInput.type === 'password';
      passInput.type = isPwd ? 'text' : 'password';
      const eyeIcon = document.getElementById('eyeIcon');
      if (eyeIcon) eyeIcon.setAttribute('data-lucide', isPwd ? 'eye-off' : 'eye');
      if (typeof lucide !== 'undefined') lucide.createIcons();
    });
  }

  if (form && !form.dataset.authBound) {
    form.dataset.authBound = '1';
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const emailVal = document.getElementById('loginEmail')?.value || '';
      const passVal = passInput?.value || '';
      const res = await authenticateAdvokat(emailVal, passVal);
      if (!res.ok) showLoginError(res.message);
    });
  }

  applyAuthUI();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initAuthUI);
} else {
  initAuthUI();
}
