// ============================================================================
// OTENTIKASI & HAK AKSES PERAN (js/auth.js)
// ============================================================================
function getRoleMap() {
  if (!db.rolePermissions || typeof db.rolePermissions !== 'object') {
    db.rolePermissions = JSON.parse(JSON.stringify(DEFAULT_ROLE_PERMISSIONS));
  }
  return db.rolePermissions;
}

function getCurrentRolePerm() {
  const u = getAuthUser();
  const map = getRoleMap();
  return map[u?.role || 'managing_partner'] || map.managing_partner || DEFAULT_ROLE_PERMISSIONS.managing_partner;
}

function canAccessTab(tab) {
  return (getCurrentRolePerm().tabs || []).includes(tab);
}


const AUTH_KEY = 'ack_partners_auth_v2';

function getAuthUser() {
  try {
    const raw = localStorage.getItem(AUTH_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) { return null; }
}

function applyAuthUI() {
  const user = getAuthUser();
  const overlay = document.getElementById('loginOverlay');
  if (user) {
    overlay.classList.add('hidden');
    document.getElementById('currentUserLabel').textContent = user.name;
    const roleInfo = getRoleMap()[user.role];
    document.getElementById('currentRoleLabel').textContent = roleInfo ? roleInfo.label : user.title;
    document.querySelectorAll('.nav-btn').forEach(btn => {
      btn.classList.toggle('hidden', !canAccessTab(btn.dataset.tab));
    });
    if (!canAccessTab(currentTab)) switchTab('dashboard');
  } else {
    overlay.classList.remove('hidden');
  }
  if (typeof lucide !== "undefined") lucide.createIcons();
}

