// Modul clients.js
function renderClients() {
  const q = searchQuery.toLowerCase();
  const clients = db.clients.filter(c => !q || c.name.toLowerCase().includes(q) || c.code.toLowerCase().includes(q) || c.industry.toLowerCase().includes(q));
  return `
    <div class="grid grid-cols-1 gap-6">
      <div class="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div class="px-5 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <h3 class="font-semibold text-navy-900">Direktori Klien (${clients.length})</h3>
          <div class="flex items-center gap-2">
            <button type="button" onclick="openAddConflictModal()" class="inline-flex items-center gap-1.5 px-3 py-2 border border-slate-300 hover:bg-slate-50 text-slate-700 text-sm font-medium rounded-lg">
              <i data-lucide="shield-check" class="w-4 h-4"></i> Cek Konflik
            </button>
            <button type="button" onclick="openAddClientModal()" class="inline-flex items-center gap-1.5 px-3.5 py-2 bg-navy-700 hover:bg-navy-800 text-white text-sm font-medium rounded-lg">
              <i data-lucide="plus" class="w-4 h-4"></i> Tambah Klien
            </button>
          </div>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-sm text-left">
            <thead class="bg-slate-50 text-xs uppercase text-slate-500 border-b border-slate-200">
              <tr>
                <th class="px-4 py-3">Kode</th>
                <th class="px-4 py-3">Nama Klien</th>
                <th class="px-4 py-3">NPWP &amp; Industri</th>
                <th class="px-4 py-3">Kontak &amp; Kota</th>
                <th class="px-4 py-3 text-right">Retainer / Bln</th>
                <th class="px-4 py-3">Status</th>
                <th class="px-4 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${clients.map(c => `
                <tr class="hover:bg-slate-50">
                  <td class="px-4 py-3 font-mono text-xs text-navy-700 font-semibold">${esc(c.code)}</td>
                  <td class="px-4 py-3">
                    <div class="font-medium text-slate-900">${esc(c.name)}</div>
                    <div class="text-xs text-slate-500 uppercase">${esc(c.type)}</div>
                  </td>
                  <td class="px-4 py-3 text-xs">
                    <div class="font-mono text-slate-700">${esc(c.npwp)}</div>
                    <div class="text-slate-500">${esc(c.industry)}</div>
                  </td>
                  <td class="px-4 py-3 text-xs">
                    <div>${esc(c.email)}</div>
                    <div class="text-slate-500">${esc(c.phone)} · ${esc(c.city)}</div>
                  </td>
                  <td class="px-4 py-3 text-right font-medium">${c.isRetainer ? fmtIDR(c.retainerFee) : '-'}</td>
                  <td class="px-4 py-3">${statusBadge(c.status)}</td>
                  <td class="px-4 py-3 text-right whitespace-nowrap">
                    <button type="button" onclick="openEditClientModal(${c.id})" class="p-1.5 rounded text-navy-700 hover:bg-navy-50" title="Edit"><i data-lucide="pencil" class="w-3.5 h-3.5"></i></button>
                    <button type="button" onclick="confirmDeleteRecord('clients', ${c.id}, '${esc(c.name)}')" class="p-1.5 rounded text-rose-600 hover:bg-rose-50" title="Hapus"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div class="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div class="px-5 py-4 border-b border-slate-200">
          <h3 class="font-semibold text-navy-900">Riwayat Skrining Konflik Kepentingan (${db.conflicts.length})</h3>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-sm text-left">
            <thead class="bg-slate-50 text-xs uppercase text-slate-500 border-b border-slate-200">
              <tr>
                <th class="px-4 py-3">Tanggal</th>
                <th class="px-4 py-3">Klien</th>
                <th class="px-4 py-3">Pihak Lawan</th>
                <th class="px-4 py-3">Pemeriksa</th>
                <th class="px-4 py-3">Hasil</th>
                <th class="px-4 py-3">Catatan</th>
                <th class="px-4 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${db.conflicts.map(cf => `
                <tr class="hover:bg-slate-50">
                  <td class="px-4 py-3 text-xs whitespace-nowrap">${esc(cf.date)}</td>
                  <td class="px-4 py-3 font-medium">${esc(getClient(cf.clientId).name)}</td>
                  <td class="px-4 py-3 text-slate-700">${esc(cf.opposingParty)}</td>
                  <td class="px-4 py-3 text-xs text-slate-600">${esc(getLawyer(cf.checkedById).name.split(',')[0])}</td>
                  <td class="px-4 py-3">${statusBadge(cf.result)}</td>
                  <td class="px-4 py-3 text-xs text-slate-500">${esc(cf.notes)}</td>
                  <td class="px-4 py-3 text-right whitespace-nowrap">
                    <button type="button" onclick="openEditConflictModal(${cf.id})" class="p-1.5 rounded text-navy-700 hover:bg-navy-50" title="Edit"><i data-lucide="pencil" class="w-3.5 h-3.5"></i></button>
                    <button type="button" onclick="confirmDeleteRecord('conflicts', ${cf.id}, '${esc(getClient(cf.clientId).name + ' vs ' + cf.opposingParty)}')" class="p-1.5 rounded text-rose-600 hover:bg-rose-50" title="Hapus"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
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


function openAddClientModal() {
  openModal('Tambah Klien Baru', `
    <form id="addClientForm" class="space-y-3">
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div><label class="block text-xs font-medium mb-1">Nama Klien / Perusahaan</label><input name="name" required class="w-full border border-slate-300 rounded-lg px-3 py-2" placeholder="PT Contoh Sejahtera" /></div>
        <div><label class="block text-xs font-medium mb-1">Tipe</label><select name="type" class="w-full border border-slate-300 rounded-lg px-3 py-2"><option value="corporate">Corporate</option><option value="individual">Individual</option></select></div>
        <div><label class="block text-xs font-medium mb-1">NPWP</label><input name="npwp" required class="w-full border border-slate-300 rounded-lg px-3 py-2" placeholder="01.000.000.0-011.000" /></div>
        <div><label class="block text-xs font-medium mb-1">Industri</label><input name="industry" required class="w-full border border-slate-300 rounded-lg px-3 py-2" placeholder="Teknologi / Manufaktur" /></div>
        <div><label class="block text-xs font-medium mb-1">Email</label><input name="email" type="email" required class="w-full border border-slate-300 rounded-lg px-3 py-2" /></div>
        <div><label class="block text-xs font-medium mb-1">Telepon</label><input name="phone" required class="w-full border border-slate-300 rounded-lg px-3 py-2" placeholder="+62-21-..." /></div>
        <div><label class="block text-xs font-medium mb-1">Kota</label><input name="city" value="Jakarta" required class="w-full border border-slate-300 rounded-lg px-3 py-2" /></div>
        <div><label class="block text-xs font-medium mb-1">Nominal Retainer / Bln (Rp)</label><input name="retainerFee" type="number" min="0" step="100000" value="0" class="w-full border border-slate-300 rounded-lg px-3 py-2" placeholder="0 jika non-retainer" /></div>
      </div>
      <p class="text-[11px] text-slate-500">Isi <b>0</b> pada Nominal Retainer jika klien bukan klien retainer bulanan.</p>
      <div class="p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-2.5">
        <div class="text-xs font-semibold text-navy-900">Pengaturan Akun Login Portal Klien</div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-medium mb-1">Akses Portal Klien</label>
            <select name="portalEnabled" class="w-full border border-slate-300 rounded-lg px-3 py-2 bg-white text-xs">
              <option value="1" selected>Aktif (Bisa Login)</option>
              <option value="0">Nonaktif</option>
            </select>
          </div>
          <div>
            <label class="block text-xs font-medium mb-1">Kata Sandi Portal Klien</label>
            <input name="portalPassword" type="text" value="klien2026" required class="w-full border border-slate-300 rounded-lg px-3 py-2 bg-white text-xs font-mono" placeholder="Kata sandi login klien" />
          </div>
        </div>
        <div>
          <div class="text-xs font-medium text-slate-700 mb-1.5">Hak Akses Modul di Portal Klien</div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs">
            <label class="flex items-center gap-2 p-2 rounded border border-slate-200 bg-white cursor-pointer"><input type="checkbox" name="perm_progress" checked class="w-3.5 h-3.5" /> <span>Progres Kasus &amp; Milestone</span></label>
            <label class="flex items-center gap-2 p-2 rounded border border-slate-200 bg-white cursor-pointer"><input type="checkbox" name="perm_hearings" checked class="w-3.5 h-3.5" /> <span>Jadwal Sidang &amp; Agenda</span></label>
            <label class="flex items-center gap-2 p-2 rounded border border-slate-200 bg-white cursor-pointer"><input type="checkbox" name="perm_documents" checked class="w-3.5 h-3.5" /> <span>Dokumen Perkara</span></label>
            <label class="flex items-center gap-2 p-2 rounded border border-slate-200 bg-white cursor-pointer"><input type="checkbox" name="perm_expenses" checked class="w-3.5 h-3.5" /> <span>ACC Biaya Perkara</span></label>
            <label class="flex items-center gap-2 p-2 rounded border border-slate-200 bg-white cursor-pointer sm:col-span-2"><input type="checkbox" name="perm_billing" checked class="w-3.5 h-3.5" /> <span>Tagihan &amp; Lampirkan Bukti Transfer</span></label>
          </div>
        </div>
        <p class="text-[11px] text-slate-500">Klien login di <b>Portal Klien</b> menggunakan <b>Email</b> di atas dan <b>Kata Sandi Portal</b> ini.</p>
      </div>
      <div class="flex justify-end gap-2 pt-2">
        <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-lg border border-slate-300 text-slate-700">Batal</button>
        <button type="submit" class="px-4 py-2 rounded-lg bg-navy-700 text-white font-medium">Simpan Klien</button>
      </div>
    </form>
  `);
  document.getElementById('addClientForm').addEventListener('submit', e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const nextId = Math.max(0, ...db.clients.map(c => c.id)) + 1;
    const retainerFee = Math.max(0, Number(fd.get('retainerFee')) || 0);
    db.clients.push({
      id: nextId,
      code: `CL-2026-00${nextId}`,
      type: fd.get('type'),
      name: fd.get('name'),
      npwp: fd.get('npwp'),
      industry: fd.get('industry'),
      email: fd.get('email'),
      phone: fd.get('phone'),
      city: (fd.get('city') || 'Jakarta').trim(),
      isRetainer: retainerFee > 0,
      retainerFee: retainerFee,
      portalEnabled: fd.get('portalEnabled') !== '0',
      portalPassword: (fd.get('portalPassword') || 'klien2026').trim() || 'klien2026',
      portalPermissions: {
        progress: fd.get('perm_progress') === 'on',
        hearings: fd.get('perm_hearings') === 'on',
        documents: fd.get('perm_documents') === 'on',
        expenses: fd.get('perm_expenses') === 'on',
        billing: fd.get('perm_billing') === 'on'
      },
      status: 'active'
    });
    const newClient = db.clients[db.clients.length - 1];
    appendToSheet('clients', [newClient.id, newClient.code, newClient.type, newClient.name, newClient.npwp, '', newClient.industry, newClient.email, newClient.phone, '-', newClient.city, newClient.isRetainer ? 1 : 0, newClient.retainerFee, newClient.status]);
    saveState(); closeModal(); render(); showToast('Klien baru berhasil ditambahkan');
  });
}

function openAddConflictModal() {
  openModal('Skrining Konflik Kepentingan', `
    <form id="addConflictForm" class="space-y-3">
      <div><label class="block text-xs font-medium mb-1">Klien</label>
        <select name="clientId" class="w-full border border-slate-300 rounded-lg px-3 py-2">
          ${db.clients.map(c => `<option value="${c.id}">${esc(c.name)}</option>`).join('')}
        </select>
      </div>
      <div><label class="block text-xs font-medium mb-1">Pihak Lawan</label><input name="opposingParty" required class="w-full border border-slate-300 rounded-lg px-3 py-2" /></div>
      <div><label class="block text-xs font-medium mb-1">Hasil Pemeriksaan</label>
        <select name="result" class="w-full border border-slate-300 rounded-lg px-3 py-2">
          <option value="clear">Clear (Bebas Konflik)</option>
          <option value="potential_conflict">Potential Conflict</option>
          <option value="blocked">Blocked</option>
        </select>
      </div>
      <div><label class="block text-xs font-medium mb-1">Catatan</label><textarea name="notes" rows="2" class="w-full border border-slate-300 rounded-lg px-3 py-2"></textarea></div>
      <div class="flex justify-end gap-2 pt-2">
        <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-lg border border-slate-300">Batal</button>
        <button type="submit" class="px-4 py-2 rounded-lg bg-navy-700 text-white font-medium">Simpan Hasil Cek</button>
      </div>
    </form>
  `);
  document.getElementById('addConflictForm').addEventListener('submit', e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const nextId = Math.max(0, ...db.conflicts.map(c => c.id)) + 1;
    db.conflicts.push({
      id: nextId,
      clientId: Number(fd.get('clientId')),
      opposingParty: fd.get('opposingParty'),
      relatedParties: '-',
      checkedById: 1,
      date: '2026-12-10',
      result: fd.get('result'),
      notes: fd.get('notes') || 'Terverifikasi.'
    });
    const newCf = db.conflicts[db.conflicts.length - 1];
    appendToSheet('conflicts', [newCf.id, newCf.clientId, newCf.opposingParty, newCf.relatedParties, newCf.checkedById, newCf.date, newCf.result, newCf.notes]);
    saveState(); closeModal(); render(); showToast('Cek konflik kepentingan dicatat');
  });
}


function openEditClientModal(id) {
  const c = db.clients.find(x => x.id === id);
  if (!c) return;
  openModal(`Edit Klien — ${c.code}`, `
    <form id="editClientForm" class="space-y-3">
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div><label class="block text-xs font-medium mb-1">Nama Klien</label><input name="name" value="${esc(c.name)}" required class="w-full border border-slate-300 rounded-lg px-3 py-2" /></div>
        <div><label class="block text-xs font-medium mb-1">NPWP</label><input name="npwp" value="${esc(c.npwp)}" required class="w-full border border-slate-300 rounded-lg px-3 py-2" /></div>
        <div><label class="block text-xs font-medium mb-1">Email</label><input name="email" value="${esc(c.email)}" required class="w-full border border-slate-300 rounded-lg px-3 py-2" /></div>
        <div><label class="block text-xs font-medium mb-1">Telepon</label><input name="phone" value="${esc(c.phone)}" required class="w-full border border-slate-300 rounded-lg px-3 py-2" /></div>
        <div><label class="block text-xs font-medium mb-1">Kota</label><input name="city" value="${esc(c.city)}" required class="w-full border border-slate-300 rounded-lg px-3 py-2" /></div>
        <div><label class="block text-xs font-medium mb-1">Status</label>
          <select name="status" class="w-full border border-slate-300 rounded-lg px-3 py-2">
            ${['active','prospect','inactive'].map(st => `<option value="${st}" ${c.status===st?'selected':''}>${st}</option>`).join('')}
          </select>
        </div>
        <div class="sm:col-span-2">
          <label class="block text-xs font-medium mb-1">Nominal Retainer / Bln (Rp)</label>
          <input name="retainerFee" type="number" min="0" step="100000" value="${Number(c.retainerFee) || 0}" class="w-full border border-slate-300 rounded-lg px-3 py-2" placeholder="0 jika non-retainer" />
          <p class="text-[11px] text-slate-500 mt-1">Isi <b>0</b> jika klien bukan klien retainer bulanan.</p>
        </div>
      </div>
      <div class="p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-2.5">
        <div class="text-xs font-semibold text-navy-900">Pengaturan Akun Login Portal Klien</div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-medium mb-1">Akses Portal Klien</label>
            <select name="portalEnabled" class="w-full border border-slate-300 rounded-lg px-3 py-2 bg-white text-xs">
              <option value="1" ${c.portalEnabled !== false ? 'selected' : ''}>Aktif (Bisa Login)</option>
              <option value="0" ${c.portalEnabled === false ? 'selected' : ''}>Nonaktif</option>
            </select>
          </div>
          <div>
            <label class="block text-xs font-medium mb-1">Kata Sandi Portal Klien</label>
            <input name="portalPassword" type="text" value="${esc(c.portalPassword || 'klien2026')}" required class="w-full border border-slate-300 rounded-lg px-3 py-2 bg-white text-xs font-mono" placeholder="Kata sandi login klien" />
          </div>
        </div>
        <div>
          <div class="text-xs font-medium text-slate-700 mb-1.5">Hak Akses Modul di Portal Klien</div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs">
            <label class="flex items-center gap-2 p-2 rounded border border-slate-200 bg-white cursor-pointer"><input type="checkbox" name="perm_progress" ${(!c.portalPermissions || c.portalPermissions.progress !== false) ? 'checked' : ''} class="w-3.5 h-3.5" /> <span>Progres Kasus &amp; Milestone</span></label>
            <label class="flex items-center gap-2 p-2 rounded border border-slate-200 bg-white cursor-pointer"><input type="checkbox" name="perm_hearings" ${(!c.portalPermissions || c.portalPermissions.hearings !== false) ? 'checked' : ''} class="w-3.5 h-3.5" /> <span>Jadwal Sidang &amp; Agenda</span></label>
            <label class="flex items-center gap-2 p-2 rounded border border-slate-200 bg-white cursor-pointer"><input type="checkbox" name="perm_documents" ${(!c.portalPermissions || c.portalPermissions.documents !== false) ? 'checked' : ''} class="w-3.5 h-3.5" /> <span>Dokumen Perkara</span></label>
            <label class="flex items-center gap-2 p-2 rounded border border-slate-200 bg-white cursor-pointer"><input type="checkbox" name="perm_expenses" ${(!c.portalPermissions || c.portalPermissions.expenses !== false) ? 'checked' : ''} class="w-3.5 h-3.5" /> <span>ACC Biaya Perkara</span></label>
            <label class="flex items-center gap-2 p-2 rounded border border-slate-200 bg-white cursor-pointer sm:col-span-2"><input type="checkbox" name="perm_billing" ${(!c.portalPermissions || c.portalPermissions.billing !== false) ? 'checked' : ''} class="w-3.5 h-3.5" /> <span>Tagihan &amp; Lampirkan Bukti Transfer</span></label>
          </div>
        </div>
        <p class="text-[11px] text-slate-500">Klien login di <b>Portal Klien</b> memakai email <b>${esc(c.email)}</b> dan kata sandi di atas.</p>
      </div>
      <div class="flex justify-end gap-2 pt-2">
        <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-lg border border-slate-300">Batal</button>
        <button type="submit" class="px-4 py-2 rounded-lg bg-navy-700 text-white font-medium">Simpan Perubahan</button>
      </div>
    </form>
  `);
  document.getElementById('editClientForm').addEventListener('submit', e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const retainerFee = Math.max(0, Number(fd.get('retainerFee')) || 0);
    c.name = fd.get('name'); c.npwp = fd.get('npwp'); c.email = fd.get('email');
    c.phone = fd.get('phone'); c.city = fd.get('city'); c.status = fd.get('status');
    c.retainerFee = retainerFee;
    c.isRetainer = retainerFee > 0;
    c.portalEnabled = fd.get('portalEnabled') !== '0';
    c.portalPassword = (fd.get('portalPassword') || 'klien2026').trim() || 'klien2026';
    c.portalPermissions = {
      progress: fd.get('perm_progress') === 'on',
      hearings: fd.get('perm_hearings') === 'on',
      documents: fd.get('perm_documents') === 'on',
      expenses: fd.get('perm_expenses') === 'on',
      billing: fd.get('perm_billing') === 'on'
    };
    if (typeof updateToSheet === 'function') {
      updateToSheet('clients', c.id, [c.id, c.code, c.type, c.name, c.npwp, '', c.industry || '', c.email, c.phone, '-', c.city, c.isRetainer ? 1 : 0, c.retainerFee, c.status]);
    }
    saveState(); closeModal(); render(); showToast('Data klien diperbarui');
  });
}

function openEditConflictModal(id) {
  const cf = db.conflicts.find(x => x.id === id);
  if (!cf) return;
  openModal('Edit Riwayat Skrining Konflik', `
    <form id="editConflictForm" class="space-y-3">
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div><label class="block text-xs font-medium mb-1">Klien</label>
          <select name="clientId" class="w-full border border-slate-300 rounded-lg px-3 py-2">
            ${db.clients.map(c => `<option value="${c.id}" ${c.id === cf.clientId ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}
          </select>
        </div>
        <div><label class="block text-xs font-medium mb-1">Tanggal Skrining</label>
          <input name="date" type="date" value="${esc(cf.date)}" required class="w-full border border-slate-300 rounded-lg px-3 py-2" />
        </div>
      </div>
      <div><label class="block text-xs font-medium mb-1">Pihak Lawan</label>
        <input name="opposingParty" value="${esc(cf.opposingParty)}" required class="w-full border border-slate-300 rounded-lg px-3 py-2" />
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div><label class="block text-xs font-medium mb-1">Pemeriksa</label>
          <select name="checkedById" class="w-full border border-slate-300 rounded-lg px-3 py-2">
            ${db.lawyers.map(l => `<option value="${l.id}" ${l.id === cf.checkedById ? 'selected' : ''}>${esc(l.name.split(',')[0])}</option>`).join('')}
          </select>
        </div>
        <div><label class="block text-xs font-medium mb-1">Hasil Pemeriksaan</label>
          <select name="result" class="w-full border border-slate-300 rounded-lg px-3 py-2">
            <option value="clear" ${cf.result === 'clear' ? 'selected' : ''}>Clear (Bebas Konflik)</option>
            <option value="potential_conflict" ${cf.result === 'potential_conflict' ? 'selected' : ''}>Potential Conflict</option>
            <option value="blocked" ${cf.result === 'blocked' ? 'selected' : ''}>Blocked</option>
          </select>
        </div>
      </div>
      <div><label class="block text-xs font-medium mb-1">Catatan</label>
        <textarea name="notes" rows="2" class="w-full border border-slate-300 rounded-lg px-3 py-2">${esc(cf.notes || '')}</textarea>
      </div>
      <div class="flex justify-end gap-2 pt-2">
        <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-lg border border-slate-300">Batal</button>
        <button type="submit" class="px-4 py-2 rounded-lg bg-navy-700 text-white font-medium">Simpan Perubahan</button>
      </div>
    </form>
  `);
  document.getElementById('editConflictForm').addEventListener('submit', e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    cf.clientId = Number(fd.get('clientId'));
    cf.date = fd.get('date');
    cf.opposingParty = fd.get('opposingParty').trim();
    cf.checkedById = Number(fd.get('checkedById'));
    cf.result = fd.get('result');
    cf.notes = (fd.get('notes') || '').trim() || 'Terverifikasi.';
    if (typeof updateToSheet === 'function') {
      updateToSheet('conflicts', cf.id, [cf.id, cf.clientId, cf.opposingParty, cf.relatedParties || '-', cf.checkedById, cf.date, cf.result, cf.notes]);
    }
    saveState(); closeModal(); render(); showToast('Riwayat skrining konflik diperbarui');
  });
}

