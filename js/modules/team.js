// Modul team.js
function renderTeam() {
  return `
    <div class="space-y-6">
      <div class="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div class="px-5 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
          <h3 class="font-semibold text-navy-900">Tim Advokat &amp; Staf ACK Law Firm | ACK &amp; Partners (${db.lawyers.length})</h3>
          <button type="button" onclick="openAddLawyerModal()" class="inline-flex items-center gap-1 px-3 py-1.5 bg-navy-700 hover:bg-navy-800 text-white text-xs font-medium rounded-lg">
            <i data-lucide="user-plus" class="w-3.5 h-3.5"></i> Tambah Tim
          </button>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-sm text-left">
            <thead class="bg-slate-50 text-xs uppercase text-slate-500 border-b border-slate-200">
              <tr>
                <th class="px-4 py-3">Kode &amp; NIA PERADI</th>
                <th class="px-4 py-3">Nama &amp; Jabatan</th>
                <th class="px-4 py-3">Spesialisasi</th>
                <th class="px-4 py-3 text-right">Tarif / Jam</th>
                <th class="px-4 py-3 text-right">Jam Billable</th>
                <th class="px-4 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${db.lawyers.map(l => {
                const mins = db.timeEntries.filter(t => t.staffId === l.id && t.isBillable).reduce((s, t) => s + t.durationMins, 0);
                return `
                  <tr>
                    <td class="px-4 py-3 text-xs font-mono">
                      <div class="font-semibold text-navy-700">${esc(l.code)}</div>
                      <div class="text-slate-400">NIA: ${esc(l.nia)}</div>
                    </td>
                    <td class="px-4 py-3">
                      <div class="font-medium text-slate-900">${esc(l.name)}</div>
                      <div class="text-xs text-slate-500">${esc(l.title)}</div>
                    </td>
                    <td class="px-4 py-3 text-xs text-slate-600">${esc(l.spec)}</td>
                    <td class="px-4 py-3 text-right font-medium whitespace-nowrap">
                      <button type="button" onclick="openEditLawyerModal(${l.id})" class="inline-flex items-center gap-1 text-navy-700 hover:text-navy-900 hover:underline" title="Klik untuk edit tarif &amp; data tim">
                        ${l.rate ? fmtIDR(l.rate) : 'Rp 0'} <i data-lucide="pencil" class="w-3 h-3 text-slate-400"></i>
                      </button>
                    </td>
                    <td class="px-4 py-3 text-right font-semibold text-navy-700 whitespace-nowrap">${(mins / 60).toFixed(1)} jam</td>
                    <td class="px-4 py-3 text-right whitespace-nowrap">
                      <button type="button" onclick="openEditLawyerModal(${l.id})" class="p-1.5 rounded text-navy-700 hover:bg-navy-50" title="Edit Tim &amp; Tarif"><i data-lucide="pencil" class="w-3.5 h-3.5"></i></button>
                      <button type="button" onclick="confirmDeleteRecord('lawyers', ${l.id}, '${esc(l.name)}')" class="p-1.5 rounded text-rose-600 hover:bg-rose-50" title="Hapus"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div class="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div class="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
          <h3 class="font-semibold text-navy-900">Registri Dokumen Hukum (${db.documents.length})</h3>
          <button type="button" onclick="openAddDocModal()" class="inline-flex items-center gap-1 px-3 py-1.5 bg-navy-700 hover:bg-navy-800 text-white text-xs font-medium rounded-lg">
            <i data-lucide="plus" class="w-3.5 h-3.5"></i> Daftarkan Dokumen
          </button>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-sm text-left">
            <thead class="bg-slate-50 text-xs uppercase text-slate-500 border-b border-slate-200">
              <tr>
                <th class="px-4 py-3">No. Dokumen</th>
                <th class="px-4 py-3">Judul &amp; Nama File</th>
                <th class="px-4 py-3">Perkara</th>
                <th class="px-4 py-3">Versi</th>
                <th class="px-4 py-3">Kerahasiaan</th>
                <th class="px-4 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${db.documents.map(d => `
                <tr>
                  <td class="px-4 py-3 font-mono text-xs text-navy-700">${esc(d.docNumber)}</td>
                  <td class="px-4 py-3">
                    <div class="font-medium text-slate-900">${esc(d.title)}</div>
                    <div class="text-xs text-slate-400 font-mono flex flex-wrap items-center gap-1.5 mt-0.5">
                      <span>${esc(d.fileName)}</span>
                      ${d.fileDataUrl ? `<span class="px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 font-sans text-[10px] font-medium">File Tersedia${d.fileSize ? ' · ' + formatFileSize(d.fileSize) : ''}</span>` : `<span class="px-1.5 py-0.5 rounded bg-slate-100 text-slate-500 font-sans text-[10px]">Metadata</span>`}
                      ${d.sharedToClient !== false && d.confidentiality !== 'internal' ? `<span class="px-1.5 py-0.5 rounded bg-sky-50 text-sky-700 border border-sky-200 font-sans text-[10px] font-medium">Portal Klien</span>` : `<span class="px-1.5 py-0.5 rounded bg-amber-50 text-amber-700 border border-amber-200 font-sans text-[10px]">Internal</span>`}
                    </div>
                  </td>
                  <td class="px-4 py-3 text-xs font-mono text-slate-600">${esc(getMatter(d.matterId).number)}</td>
                  <td class="px-4 py-3 text-xs">v${esc(d.version)}</td>
                  <td class="px-4 py-3">${statusBadge(d.confidentiality)}</td>
                  <td class="px-4 py-3 text-right whitespace-nowrap">
                    <button type="button" onclick="previewDocument(${d.id})" class="p-1.5 rounded text-sky-700 hover:bg-sky-50" title="Lihat Dokumen"><i data-lucide="eye" class="w-3.5 h-3.5"></i></button>
                    <button type="button" onclick="downloadDocument(${d.id})" class="p-1.5 rounded text-emerald-700 hover:bg-emerald-50" title="Unduh Dokumen"><i data-lucide="download" class="w-3.5 h-3.5"></i></button>
                    <button type="button" onclick="openEditDocModal(${d.id})" class="p-1.5 rounded text-navy-700 hover:bg-navy-50" title="Edit / Upload"><i data-lucide="pencil" class="w-3.5 h-3.5"></i></button>
                    <button type="button" onclick="confirmDeleteRecord('documents', ${d.id}, '${esc(d.docNumber)}')" class="p-1.5 rounded text-rose-600 hover:bg-rose-50" title="Hapus"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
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


function openAddLawyerModal() {
  const nextNum = Math.max(0, ...db.lawyers.map(l => l.id)) + 1;
  const defaultCode = `ACK-EMP-${String(nextNum).padStart(3, '0')}`;
  openModal('Tambah Anggota Tim &amp; Tarif Advokat', `
    <form id="addLawyerForm" class="space-y-3">
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div><label class="block text-xs font-medium mb-1">Kode Staf</label><input name="code" value="${defaultCode}" required class="w-full border border-slate-300 rounded-lg px-3 py-2" /></div>
        <div><label class="block text-xs font-medium mb-1">NIA PERADI</label><input name="nia" placeholder="22.09145 atau -" value="-" class="w-full border border-slate-300 rounded-lg px-3 py-2" /></div>
      </div>
      <div><label class="block text-xs font-medium mb-1">Nama Lengkap &amp; Gelar</label><input name="name" required placeholder="Contoh: Budi Santoso, S.H., M.H." class="w-full border border-slate-300 rounded-lg px-3 py-2" /></div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div><label class="block text-xs font-medium mb-1">Jabatan / Peran</label><input name="title" required placeholder="Senior Associate / Partner / Paralegal" class="w-full border border-slate-300 rounded-lg px-3 py-2" /></div>
        <div><label class="block text-xs font-medium mb-1">Tarif / Jam (Rp)</label><input name="rate" type="number" min="0" step="50000" value="2500000" required class="w-full border border-slate-300 rounded-lg px-3 py-2" /></div>
      </div>
      <div><label class="block text-xs font-medium mb-1">Spesialisasi</label><input name="spec" required placeholder="Litigasi Perdata, Korporasi, HKI..." class="w-full border border-slate-300 rounded-lg px-3 py-2" /></div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div><label class="block text-xs font-medium mb-1">No. Telepon / WA</label><input name="phone" placeholder="+62-812-xxxx-xxxx" class="w-full border border-slate-300 rounded-lg px-3 py-2" /></div>
        <div><label class="block text-xs font-medium mb-1">Target Jam / Bulan</label><input name="targetHrs" type="number" min="0" value="140" class="w-full border border-slate-300 rounded-lg px-3 py-2" /></div>
      </div>
      <div class="flex justify-end gap-2 pt-2">
        <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-lg border border-slate-300">Batal</button>
        <button type="submit" class="px-4 py-2 rounded-lg bg-navy-700 text-white font-medium">Simpan Anggota Tim</button>
      </div>
    </form>
  `);
  document.getElementById('addLawyerForm').addEventListener('submit', e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const nextId = Math.max(0, ...db.lawyers.map(l => l.id)) + 1;
    const newLawyer = {
      id: nextId,
      code: fd.get('code').trim(),
      name: fd.get('name').trim(),
      title: fd.get('title').trim(),
      nia: (fd.get('nia') || '-').trim(),
      spec: fd.get('spec').trim(),
      phone: (fd.get('phone') || '-').trim(),
      rate: Number(fd.get('rate')) || 0,
      targetHrs: Number(fd.get('targetHrs')) || 140,
      status: 'active'
    };
    db.lawyers.push(newLawyer);
    appendToSheet('lawyers', [newLawyer.id, newLawyer.code, newLawyer.name, newLawyer.title, newLawyer.nia, newLawyer.spec, newLawyer.phone, newLawyer.rate, newLawyer.targetHrs, newLawyer.status]);
    saveState(); closeModal(); render(); showToast(`Tim "${newLawyer.name}" ditambahkan dengan tarif ${fmtIDR(newLawyer.rate)}/jam`);
  });
}

function openEditLawyerModal(id) {
  const l = db.lawyers.find(x => x.id === id);
  if (!l) return;
  openModal(`Edit Tim &amp; Tarif — ${l.code}`, `
    <form id="editLawyerForm" class="space-y-3">
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div><label class="block text-xs font-medium mb-1">Kode Staf</label><input name="code" value="${esc(l.code)}" required class="w-full border border-slate-300 rounded-lg px-3 py-2" /></div>
        <div><label class="block text-xs font-medium mb-1">NIA PERADI</label><input name="nia" value="${esc(l.nia)}" class="w-full border border-slate-300 rounded-lg px-3 py-2" /></div>
      </div>
      <div><label class="block text-xs font-medium mb-1">Nama Lengkap &amp; Gelar</label><input name="name" value="${esc(l.name)}" required class="w-full border border-slate-300 rounded-lg px-3 py-2" /></div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div><label class="block text-xs font-medium mb-1">Jabatan / Peran</label><input name="title" value="${esc(l.title)}" required class="w-full border border-slate-300 rounded-lg px-3 py-2" /></div>
        <div><label class="block text-xs font-medium mb-1">Tarif / Jam (Rp)</label><input name="rate" type="number" min="0" step="50000" value="${Number(l.rate || 0)}" required class="w-full border border-slate-300 rounded-lg px-3 py-2 font-semibold text-navy-900" /></div>
      </div>
      <div><label class="block text-xs font-medium mb-1">Spesialisasi</label><input name="spec" value="${esc(l.spec)}" required class="w-full border border-slate-300 rounded-lg px-3 py-2" /></div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div><label class="block text-xs font-medium mb-1">No. Telepon / WA</label><input name="phone" value="${esc(l.phone || '')}" class="w-full border border-slate-300 rounded-lg px-3 py-2" /></div>
        <div><label class="block text-xs font-medium mb-1">Target Jam / Bulan</label><input name="targetHrs" type="number" min="0" value="${Number(l.targetHrs || 140)}" class="w-full border border-slate-300 rounded-lg px-3 py-2" /></div>
      </div>
      <div class="flex justify-end gap-2 pt-2">
        <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-lg border border-slate-300">Batal</button>
        <button type="submit" class="px-4 py-2 rounded-lg bg-navy-700 text-white font-medium">Simpan Perubahan</button>
      </div>
    </form>
  `);
  document.getElementById('editLawyerForm').addEventListener('submit', e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    l.code = fd.get('code').trim();
    l.nia = (fd.get('nia') || '-').trim();
    l.name = fd.get('name').trim();
    l.title = fd.get('title').trim();
    l.rate = Number(fd.get('rate')) || 0;
    l.spec = fd.get('spec').trim();
    l.phone = (fd.get('phone') || '-').trim();
    l.targetHrs = Number(fd.get('targetHrs')) || 140;
    if (typeof updateToSheet === 'function') {
      updateToSheet('lawyers', l.id, [l.id, l.code, l.name, l.title, l.nia, l.spec, l.phone, l.rate, l.targetHrs, l.status || 'active']);
    }
    saveState(); closeModal(); render(); showToast(`Tarif &amp; data ${l.name} diperbarui (${fmtIDR(l.rate)}/jam)`);
  });
}

