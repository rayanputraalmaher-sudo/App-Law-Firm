// Modul accounts.js
function renderAccounts() {
  ensureUsersAndRoles(db);
  if (!getCurrentRolePerm().canManageAccounts) {
    return `<div class="bg-white rounded-xl border border-rose-200 p-6 text-center text-sm text-rose-700">Anda tidak memiliki izin untuk mengelola akun &amp; peran. Hubungi Managing Partner atau Administrator.</div>`;
  }
  const roleMap = getRoleMap();
  const q = (searchQuery || '').toLowerCase();
  const filteredUsers = db.users.filter(u =>
    !q || u.name.toLowerCase().includes(q) || u.username.toLowerCase().includes(q) ||
    u.email.toLowerCase().includes(q) || (roleMap[u.role]?.label || u.role).toLowerCase().includes(q)
  );
  const activeCount = db.users.filter(u => u.isActive).length;
  const roleCounts = {};
  db.users.forEach(u => { roleCounts[u.role] = (roleCounts[u.role] || 0) + 1; });

  return `
    <div class="space-y-6">
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div class="bg-white rounded-xl border border-slate-200 p-4 shadow-xs">
          <div class="text-xs font-medium text-slate-500 uppercase">Total Akun Terdaftar</div>
          <div class="mt-1.5 text-2xl font-bold text-navy-900">${db.users.length} <span class="text-xs font-normal text-emerald-700">(${activeCount} aktif)</span></div>
        </div>
        <div class="bg-white rounded-xl border border-slate-200 p-4 shadow-xs">
          <div class="text-xs font-medium text-slate-500 uppercase">Jumlah Peran (RBAC)</div>
          <div class="mt-1.5 text-2xl font-bold text-navy-900">${Object.keys(roleMap).length} <span class="text-xs font-normal text-slate-500">level akses</span></div>
        </div>
        <div class="bg-white rounded-xl border border-slate-200 p-4 shadow-xs">
          <div class="text-xs font-medium text-slate-500 uppercase">Admin / Partner Penuh</div>
          <div class="mt-1.5 text-2xl font-bold text-navy-900">${(roleCounts.managing_partner || 0) + (roleCounts.admin || 0)} <span class="text-xs font-normal text-slate-500">pengelola</span></div>
        </div>
      </div>

      <div class="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div class="px-5 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 class="font-semibold text-navy-900">Daftar Akun Pengguna (${filteredUsers.length})</h3>
            <p class="text-xs text-slate-500">Kelola kredensial login, ubah peran langsung, kata sandi, dan status aktif pengguna</p>
          </div>
          <button type="button" onclick="openAddAccountModal()" class="inline-flex items-center gap-1.5 px-3.5 py-2 bg-navy-700 hover:bg-navy-800 text-white text-sm font-medium rounded-lg">
            <i data-lucide="user-plus" class="w-4 h-4"></i> Tambah Akun
          </button>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-sm text-left">
            <thead class="bg-slate-50 text-xs uppercase text-slate-500 border-b border-slate-200">
              <tr>
                <th class="px-4 py-3">Nama &amp; Username</th>
                <th class="px-4 py-3">Email Login</th>
                <th class="px-4 py-3">Peran (Role)</th>
                <th class="px-4 py-3">Kata Sandi</th>
                <th class="px-4 py-3">Status</th>
                <th class="px-4 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${filteredUsers.map(u => `
                <tr class="hover:bg-slate-50">
                  <td class="px-4 py-3">
                    <div class="font-medium text-slate-900">${esc(u.name)}</div>
                    <div class="text-xs font-mono text-slate-400">@${esc(u.username)}</div>
                  </td>
                  <td class="px-4 py-3 text-xs font-mono text-slate-700">${esc(u.email)}</td>
                  <td class="px-4 py-3">
                    <select onchange="quickChangeUserRole(${u.id}, this.value)" class="text-xs font-medium border border-slate-200 rounded-lg px-2 py-1 bg-white text-navy-900 focus:outline-none focus:ring-2 focus:ring-navy-600">
                      ${Object.entries(roleMap).map(([k, v]) => `<option value="${k}" ${u.role===k?'selected':''}>${esc(v.label)}</option>`).join('')}
                    </select>
                  </td>
                  <td class="px-4 py-3 text-xs">
                    <div class="inline-flex items-center gap-1.5 font-mono text-slate-600">
                      <span id="pwText-${u.id}" data-shown="0">•••••••</span>
                      <button type="button" onclick="toggleTablePass(${u.id}, '${esc(u.password)}', this)" class="p-1 rounded text-slate-400 hover:text-navy-700" title="Lihat/Sembunyikan Sandi"><i data-lucide="eye" class="w-3.5 h-3.5"></i></button>
                    </div>
                  </td>
                  <td class="px-4 py-3">
                    <button type="button" onclick="toggleUserActive(${u.id})" class="text-xs px-2.5 py-0.5 rounded-full border font-medium ${u.isActive ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-slate-100 text-slate-500 border-slate-200'}">${u.isActive ? 'Aktif' : 'Nonaktif'}</button>
                  </td>
                  <td class="px-4 py-3 text-right whitespace-nowrap">
                    <button type="button" onclick="openEditAccountModal(${u.id})" class="p-1.5 rounded text-navy-700 hover:bg-navy-50" title="Edit Akun &amp; Peran"><i data-lucide="pencil" class="w-3.5 h-3.5"></i></button>
                    <button type="button" onclick="deleteAccountSafe(${u.id}, '${esc(u.email)}')" class="p-1.5 rounded text-rose-600 hover:bg-rose-50" title="Hapus Akun"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
                  </td>
                </tr>
              `).join('') || '<tr><td colspan="6" class="px-4 py-6 text-center text-slate-400">Tidak ada akun yang cocok dengan pencarian.</td></tr>'}
            </tbody>
          </table>
        </div>
      </div>

      <div class="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div class="px-5 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 class="font-semibold text-navy-900">Matriks Pembagian Peran &amp; Hak Akses (RBAC)</h3>
            <p class="text-xs text-slate-500">Klik tombol Atur Izin pada peran tertentu untuk menyesuaikan modul dan kewenangannya</p>
          </div>
          <button type="button" onclick="resetRolePermissions()" class="text-xs px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-600 font-medium">Reset Default RBAC</button>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-xs text-left">
            <thead class="bg-slate-50 uppercase text-slate-500 border-b border-slate-200">
              <tr>
                <th class="px-4 py-3">Peran</th>
                <th class="px-4 py-3">Modul Dapat Diakses</th>
                <th class="px-4 py-3 text-center">Edit</th>
                <th class="px-4 py-3 text-center">Hapus</th>
                <th class="px-4 py-3 text-center">Keuangan</th>
                <th class="px-4 py-3 text-center">Kelola Akun</th>
                <th class="px-4 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${Object.entries(roleMap).map(([key, perm]) => `
                <tr class="hover:bg-slate-50">
                  <td class="px-4 py-2.5 font-semibold text-navy-900 whitespace-nowrap">${esc(perm.label)} <span class="text-[11px] font-normal text-slate-400">(${roleCounts[key] || 0})</span></td>
                  <td class="px-4 py-2.5 text-slate-600">${(perm.tabs || []).map(t => `<span class="inline-block bg-slate-100 text-slate-700 px-1.5 py-0.5 rounded mr-1 mb-0.5">${esc(t)}</span>`).join('')}</td>
                  <td class="px-4 py-2.5 text-center">${perm.canEdit ? '<span class="text-emerald-600 font-bold">Ya</span>' : '<span class="text-slate-300">—</span>'}</td>
                  <td class="px-4 py-2.5 text-center">${perm.canDelete ? '<span class="text-emerald-600 font-bold">Ya</span>' : '<span class="text-slate-300">—</span>'}</td>
                  <td class="px-4 py-2.5 text-center">${perm.canBilling ? '<span class="text-emerald-600 font-bold">Ya</span>' : '<span class="text-slate-300">—</span>'}</td>
                  <td class="px-4 py-2.5 text-center">${perm.canManageAccounts ? '<span class="text-emerald-600 font-bold">Ya</span>' : '<span class="text-slate-300">—</span>'}</td>
                  <td class="px-4 py-2.5 text-right whitespace-nowrap">
                    <button type="button" onclick="openEditRoleModal('${esc(key)}')" class="px-2.5 py-1 rounded border border-navy-200 text-navy-700 hover:bg-navy-50 font-medium">Atur Izin</button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

function toggleTablePass(id, pw, btn) {
  const el = document.getElementById('pwText-' + id);
  if (!el) return;
  const shown = el.getAttribute('data-shown') === '1';
  el.textContent = shown ? '•••••••' : pw;
  el.setAttribute('data-shown', shown ? '0' : '1');
  btn.innerHTML = `<i data-lucide="${shown ? 'eye' : 'eye-off'}" class="w-3.5 h-3.5"></i>`;
  if (typeof lucide !== "undefined") lucide.createIcons();
}

function quickChangeUserRole(id, newRole) {
  const u = db.users.find(x => x.id === id);
  if (!u) return;
  u.role = newRole;
  const cur = getAuthUser();
  if (cur && cur.id === u.id) {
    cur.role = newRole;
    cur.title = getRoleMap()[newRole]?.label || newRole;
    try { localStorage.setItem(AUTH_KEY, JSON.stringify(cur)); } catch (e) {}
    applyAuthUI();
  }
  saveState();
  render();
  showToast(`Peran ${u.name} diubah ke ${getRoleMap()[newRole]?.label || newRole}`);
}

function deleteAccountSafe(id, email) {
  const cur = getAuthUser();
  if (cur && cur.id === id) {
    showToast('Tidak dapat menghapus akun yang sedang aktif digunakan login.', 'error');
    return;
  }
  confirmDeleteRecord('users', id, email);
}

function openEditRoleModal(roleKey) {
  const roleMap = getRoleMap();
  const perm = roleMap[roleKey];
  if (!perm) return;
  openModal(`Atur Hak Akses Peran — ${perm.label}`, `
    <form id="editRoleForm" class="space-y-4">
      <div>
        <div class="text-xs font-semibold text-slate-700 mb-2">Modul yang Dapat Diakses:</div>
        <div class="grid grid-cols-2 gap-2">
          ${ALL_TABS_LIST.map(t => `
            <label class="flex items-center gap-2 p-2 rounded-lg border border-slate-200 cursor-pointer hover:bg-slate-50 text-xs">
              <input type="checkbox" name="tabs" value="${t.id}" ${(perm.tabs || []).includes(t.id) ? 'checked' : ''} class="rounded" />
              <span>${esc(t.label)}</span>
            </label>
          `).join('')}
        </div>
      </div>
      <div>
        <div class="text-xs font-semibold text-slate-700 mb-2">Kewenangan Aksi:</div>
        <div class="grid grid-cols-2 gap-2 text-xs">
          <label class="flex items-center gap-2 p-2 rounded-lg border border-slate-200"><input type="checkbox" name="canEdit" ${perm.canEdit?'checked':''} /> Boleh Edit Data</label>
          <label class="flex items-center gap-2 p-2 rounded-lg border border-slate-200"><input type="checkbox" name="canDelete" ${perm.canDelete?'checked':''} /> Boleh Hapus Data</label>
          <label class="flex items-center gap-2 p-2 rounded-lg border border-slate-200"><input type="checkbox" name="canBilling" ${perm.canBilling?'checked':''} /> Akses Keuangan / Invoice</label>
          <label class="flex items-center gap-2 p-2 rounded-lg border border-slate-200"><input type="checkbox" name="canManageAccounts" ${perm.canManageAccounts?'checked':''} /> Kelola Akun &amp; Peran</label>
        </div>
      </div>
      <div class="flex justify-end gap-2 pt-2">
        <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-lg border border-slate-300">Batal</button>
        <button type="submit" class="px-4 py-2 rounded-lg bg-navy-700 text-white font-medium">Simpan Hak Akses</button>
      </div>
    </form>
  `);
  document.getElementById('editRoleForm').addEventListener('submit', e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    perm.tabs = fd.getAll('tabs');
    perm.canEdit = fd.get('canEdit') === 'on';
    perm.canDelete = fd.get('canDelete') === 'on';
    perm.canBilling = fd.get('canBilling') === 'on';
    perm.canManageAccounts = fd.get('canManageAccounts') === 'on';
    saveState(); closeModal(); applyAuthUI(); render();
    showToast(`Hak akses peran ${perm.label} berhasil diperbarui`);
  });
}

function resetRolePermissions() {
  db.rolePermissions = JSON.parse(JSON.stringify(DEFAULT_ROLE_PERMISSIONS));
  saveState(); applyAuthUI(); render();
  showToast('Hak akses peran dikembalikan ke pengaturan awal');
}

function toggleUserActive(id) {
  const u = db.users.find(x => x.id === id);
  if (!u) return;
  u.isActive = !u.isActive;
  saveState(); render();
  showToast(`Akun ${u.email} ${u.isActive ? 'diaktifkan' : 'dinonaktifkan'}`);
}

function openAddAccountModal() {
  const roleMap = getRoleMap();
  openModal('Tambah Akun Pengguna Baru', `
    <form id="addAccountForm" class="space-y-3">
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div><label class="block text-xs font-medium mb-1">Nama Lengkap</label><input name="name" required class="w-full border border-slate-300 rounded-lg px-3 py-2" /></div>
        <div><label class="block text-xs font-medium mb-1">Username</label><input name="username" required class="w-full border border-slate-300 rounded-lg px-3 py-2" /></div>
        <div><label class="block text-xs font-medium mb-1">Email</label><input name="email" type="email" required class="w-full border border-slate-300 rounded-lg px-3 py-2" /></div>
        <div><label class="block text-xs font-medium mb-1">Peran</label>
          <select name="role" class="w-full border border-slate-300 rounded-lg px-3 py-2">
            ${Object.entries(roleMap).map(([k, v]) => `<option value="${k}">${esc(v.label)}</option>`).join('')}
          </select>
        </div>
      </div>
      <div>
        <label class="block text-xs font-medium mb-1">Kata Sandi</label>
        <div class="relative">
          <input id="newAccPass" name="password" type="password" required value="ack2026" class="w-full border border-slate-300 rounded-lg px-3 py-2 pr-10" />
          <button type="button" onclick="toggleInputEye('newAccPass', this)" class="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-navy-700"><i data-lucide="eye" class="w-4 h-4"></i></button>
        </div>
      </div>
      <div class="flex justify-end gap-2 pt-2">
        <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-lg border border-slate-300">Batal</button>
        <button type="submit" class="px-4 py-2 rounded-lg bg-navy-700 text-white font-medium">Simpan Akun</button>
      </div>
    </form>
  `);
  document.getElementById('addAccountForm').addEventListener('submit', e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const nextId = Math.max(0, ...db.users.map(u => u.id)) + 1;
    db.users.push({
      id: nextId, staffId: null, name: fd.get('name'), username: fd.get('username'),
      email: fd.get('email').trim().toLowerCase(), password: fd.get('password'),
      role: fd.get('role'), isActive: true
    });
    saveState(); closeModal(); render(); showToast('Akun pengguna baru ditambahkan');
  });
}

function openEditAccountModal(id) {
  const u = db.users.find(x => x.id === id);
  if (!u) return;
  const roleMap = getRoleMap();
  openModal(`Edit Akun — ${u.username}`, `
    <form id="editAccountForm" class="space-y-3">
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div><label class="block text-xs font-medium mb-1">Nama Lengkap</label><input name="name" value="${esc(u.name)}" required class="w-full border border-slate-300 rounded-lg px-3 py-2" /></div>
        <div><label class="block text-xs font-medium mb-1">Peran</label>
          <select name="role" class="w-full border border-slate-300 rounded-lg px-3 py-2">
            ${Object.entries(roleMap).map(([k, v]) => `<option value="${k}" ${u.role===k?'selected':''}>${esc(v.label)}</option>`).join('')}
          </select>
        </div>
      </div>
      <div><label class="block text-xs font-medium mb-1">Email</label><input name="email" type="email" value="${esc(u.email)}" required class="w-full border border-slate-300 rounded-lg px-3 py-2" /></div>
      <div>
        <label class="block text-xs font-medium mb-1">Kata Sandi Baru (biarkan jika tidak diubah)</label>
        <div class="relative">
          <input id="editAccPass" name="password" type="password" value="${esc(u.password)}" required class="w-full border border-slate-300 rounded-lg px-3 py-2 pr-10" />
          <button type="button" onclick="toggleInputEye('editAccPass', this)" class="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-navy-700"><i data-lucide="eye" class="w-4 h-4"></i></button>
        </div>
      </div>
      <div class="flex justify-end gap-2 pt-2">
        <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-lg border border-slate-300">Batal</button>
        <button type="submit" class="px-4 py-2 rounded-lg bg-navy-700 text-white font-medium">Simpan Perubahan</button>
      </div>
    </form>
  `);
  document.getElementById('editAccountForm').addEventListener('submit', e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    u.name = fd.get('name'); u.role = fd.get('role');
    u.email = fd.get('email').trim().toLowerCase(); u.password = fd.get('password');
    saveState(); closeModal(); render(); showToast('Akun & peran berhasil diperbarui');
  });
}

function toggleInputEye(inputId, btn) {
  const inp = document.getElementById(inputId);
  if (!inp) return;
  const show = inp.type === 'password';
  inp.type = show ? 'text' : 'password';
  btn.innerHTML = `<i data-lucide="${show ? 'eye-off' : 'eye'}" class="w-4 h-4"></i>`;
  if (typeof lucide !== "undefined") lucide.createIcons();
}

