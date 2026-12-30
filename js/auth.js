// ============================================================================
// OTENTIKASI & HAK AKSES PERAN (js/auth.js)
// ============================================================================
const AUTH_KEY = 'ack_partners_auth_v2';

function getRoleMap() {
  if (typeof db === 'undefined' || !db || typeof db !== 'object') {
    return typeof DEFAULT_ROLE_PERMISSIONS !== 'undefined' ? DEFAULT_ROLE_PERMISSIONS : {};
  }
  if (!db.rolePermissions || typeof db.rolePermissions !== 'object') {
    db.rolePermissions = (typeof DEFAULT_ROLE_PERMISSIONS !== 'undefined')
      ? JSON.parse(JSON.stringify(DEFAULT_ROLE_PERMISSIONS))
      : {};
  }
  return db.rolePermissions;
}

function getCurrentRolePerm() {
  const u = getAuthUser();
  const map = getRoleMap();
  const fallback = (typeof DEFAULT_ROLE_PERMISSIONS !== 'undefined')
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
  } catch (e) {}
}

function clearAuthUser() {
  try {
    localStorage.removeItem(AUTH_KEY);
  } catch (e) {}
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
    const k = String(u.email || u.username || u.id || '').toLowerCase();
    merged.push(u);
    if (k) seen.add(k);
  }
  for (const u of seedUsers) {
    if (!u) continue;
    const k = String(u.email || u.username || u.id || '').toLowerCase();
    if (!k || !seen.has(k)) {
      merged.push(u);
      if (k) seen.add(k);
    }
  }
  return merged;
}

function authenticateAdvokat(identifier) {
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

function applyAuthUI() {
  const user = getAuthUser();
  const overlay = document.getElementById('loginOverlay');
  if (user) {
    if (overlay) {
      overlay.classList.add('hidden');
      overlay.style.display = 'none';
    }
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
    if (overlay) {
      overlay.classList.remove('hidden');
      overlay.style.display = '';
    }
  }
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

function initAuthUI() {
  const form = document.getElementById('loginForm');
  const passInput = document.getElementById('loginPassword');
  const toggleBtn = document.getElementById('togglePasswordBtn');
  const logoutBtn = document.getElementById('logoutBtn');

  if (passInput) passInput.required = false;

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
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      e.stopImmediatePropagation();
      const emailVal = document.getElementById('loginEmail')?.value || '';
      const res = authenticateAdvokat(emailVal);
      if (!res.ok) showLoginError(res.message);
    }, true);
  }

  if (logoutBtn && !logoutBtn.dataset.authBound) {
    logoutBtn.dataset.authBound = '1';
    logoutBtn.addEventListener('click', () => {
      clearAuthUser();
      if (passInput) passInput.value = '';
      applyAuthUI();
      if (typeof showToast === 'function') showToast('Anda telah keluar dari sistem');
    });
  }

  applyAuthUI();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initAuthUI);
} else {
  initAuthUI();
}
