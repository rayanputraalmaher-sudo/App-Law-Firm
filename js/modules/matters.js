// Modul matters.js
function renderMatters() {
  const q = searchQuery.toLowerCase();
  const rows = db.matters.filter(m =>
    !q || m.number.toLowerCase().includes(q) || m.title.toLowerCase().includes(q) ||
    getClient(m.clientId).name.toLowerCase().includes(q) || m.practiceArea.toLowerCase().includes(q)
  );
  return `
    <div class="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
      <div class="px-5 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 class="font-semibold text-navy-900">Daftar Perkara &amp; Proyek (${rows.length})</h3>
          <p class="text-xs text-slate-500">Klik baris perkara untuk melihat detail, jadwal sidang, dan dokumen terkait</p>
        </div>
        <button type="button" onclick="openAddMatterModal()" class="inline-flex items-center gap-1.5 px-3.5 py-2 bg-navy-700 hover:bg-navy-800 text-white text-sm font-medium rounded-lg">
          <i data-lucide="plus" class="w-4 h-4"></i> Buka Perkara Baru
        </button>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-sm text-left">
          <thead class="bg-slate-50 text-xs uppercase text-slate-500 border-b border-slate-200">
            <tr>
              <th class="px-4 py-3">No. Perkara</th>
              <th class="px-4 py-3">Judul &amp; Klien</th>
              <th class="px-4 py-3">Bidang Praktik</th>
              <th class="px-4 py-3">Forum / Register</th>
              <th class="px-4 py-3 text-right">Nilai Sengketa/Transaksi</th>
              <th class="px-4 py-3">Status</th>
              <th class="px-4 py-3 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            ${rows.map(m => `
              <tr onclick="openMatterDetail(${m.id})" class="hover:bg-slate-50 cursor-pointer transition">
                <td class="px-4 py-3 font-mono text-xs font-semibold text-navy-700 whitespace-nowrap">${esc(m.number)}</td>
                <td class="px-4 py-3">
                  <div class="font-medium text-slate-900">${esc(m.title)}</div>
                  <div class="text-xs text-slate-500">${esc(getClient(m.clientId).name)} · Lead: ${esc(getLawyer(m.leadPartnerId).name.split(',')[0])}</div>
                </td>
                <td class="px-4 py-3 text-xs text-slate-600">${esc(m.practiceArea)}</td>
                <td class="px-4 py-3 text-xs text-slate-600">
                  <div>${esc(m.forum)}</div>
                  <div class="text-slate-400">${esc(m.registerNo)}</div>
                </td>
                <td class="px-4 py-3 text-right font-medium whitespace-nowrap">${fmtIDR(m.estValue)}</td>
                <td class="px-4 py-3 whitespace-nowrap">${statusBadge(m.status)}</td>
                <td class="px-4 py-3 text-right whitespace-nowrap" onclick="event.stopPropagation()">
                  <button type="button" onclick="openEditMatterModal(${m.id})" class="p-1.5 rounded text-navy-700 hover:bg-navy-50" title="Edit"><i data-lucide="pencil" class="w-3.5 h-3.5"></i></button>
                  <button type="button" onclick="confirmDeleteRecord('matters', ${m.id}, '${esc(m.number)}')" class="p-1.5 rounded text-rose-600 hover:bg-rose-50" title="Hapus"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}


function openMatterDetail(id) {
  const m = getMatter(id);
  const c = getClient(m.clientId);
  const hearings = db.hearings.filter(h => h.matterId === id);
  const docs = db.documents.filter(d => d.matterId === id);
  openModal(`${m.number} — Detail Perkara`, `
    <div class="space-y-3">
      <div class="p-3.5 bg-slate-50 rounded-lg border border-slate-200 space-y-1">
        <div class="font-semibold text-navy-900">${esc(m.title)}</div>
        <div class="text-xs text-slate-600">Klien: <span class="font-medium">${esc(c.name)}</span> · Pihak Lawan: ${esc(m.opposingParty)}</div>
        <div class="text-xs text-slate-600">Forum: ${esc(m.forum)} (${esc(m.registerNo)}) · Nilai: <span class="font-semibold">${fmtIDR(m.estValue)}</span></div>
      </div>
      <div>
        <h4 class="font-semibold text-xs uppercase text-slate-500 mb-1.5">Jadwal Sidang / Tenggat (${hearings.length})</h4>
        ${hearings.map(h => `<div class="text-xs py-1 border-b border-slate-100 flex justify-between"><span>${esc(h.title)}</span><span class="font-mono text-navy-700">${esc(h.datetime)}</span></div>`).join('') || '<p class="text-xs text-slate-400">Belum ada jadwal.</p>'}
      </div>
      <div>
        <h4 class="font-semibold text-xs uppercase text-slate-500 mb-1.5">Dokumen Terdaftar (${docs.length})</h4>
        ${docs.map(d => `<div class="text-xs py-1 border-b border-slate-100 flex justify-between"><span>${esc(d.title)}</span><span class="font-mono text-slate-500">${esc(d.fileName)}</span></div>`).join('') || '<p class="text-xs text-slate-400">Belum ada dokumen.</p>'}
      </div>
    </div>
  `);
}


function openAddMatterModal() {
  openModal('Buka Perkara / Proyek Baru', `
    <form id="addMatterForm" class="space-y-3">
      <div><label class="block text-xs font-medium mb-1">Judul Perkara / Proyek</label><input name="title" required class="w-full border border-slate-300 rounded-lg px-3 py-2" /></div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div><label class="block text-xs font-medium mb-1">Klien</label>
          <select name="clientId" class="w-full border border-slate-300 rounded-lg px-3 py-2">
            ${db.clients.map(c => `<option value="${c.id}">${esc(c.name)}</option>`).join('')}
          </select>
        </div>
        <div><label class="block text-xs font-medium mb-1">Bidang Praktik</label>
          <select name="practiceArea" class="w-full border border-slate-300 rounded-lg px-3 py-2">
            <option>Litigasi Perdata &amp; Niaga</option>
            <option>Korporasi, M&amp;A &amp; Pasar Modal</option>
            <option>Hukum Ketenagakerjaan &amp; PHI</option>
            <option>Arbitrase &amp; APS</option>
            <option>Hak Kekayaan Intelektual</option>
          </select>
        </div>
        <div><label class="block text-xs font-medium mb-1">Lead Partner</label>
          <select name="leadPartnerId" class="w-full border border-slate-300 rounded-lg px-3 py-2">
            ${db.lawyers.slice(0, 3).map(l => `<option value="${l.id}">${esc(l.name.split(',')[0])}</option>`).join('')}
          </select>
        </div>
        <div><label class="block text-xs font-medium mb-1">Estimasi Nilai (IDR)</label><input name="estValue" type="number" required value="1000000000" class="w-full border border-slate-300 rounded-lg px-3 py-2" /></div>
        <div><label class="block text-xs font-medium mb-1">Forum / Pengadilan</label><input name="forum" required class="w-full border border-slate-300 rounded-lg px-3 py-2" placeholder="PN Jakarta Selatan" /></div>
        <div><label class="block text-xs font-medium mb-1">Pihak Lawan</label><input name="opposingParty" required class="w-full border border-slate-300 rounded-lg px-3 py-2" /></div>
      </div>
      <div class="flex justify-end gap-2 pt-2">
        <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-lg border border-slate-300">Batal</button>
        <button type="submit" class="px-4 py-2 rounded-lg bg-navy-700 text-white font-medium">Simpan Perkara</button>
      </div>
    </form>
  `);
  document.getElementById('addMatterForm').addEventListener('submit', e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const nextId = Math.max(0, ...db.matters.map(m => m.id)) + 1;
    db.matters.push({
      id: nextId,
      number: `ACK-2026-NEW-00${nextId}`,
      title: fd.get('title'),
      clientId: Number(fd.get('clientId')),
      practiceArea: fd.get('practiceArea'),
      leadPartnerId: Number(fd.get('leadPartnerId')),
      billingType: 'hourly',
      fixedFee: 0,
      estValue: Number(fd.get('estValue')) || 0,
      status: 'active',
      openDate: '2026-12-10',
      forum: fd.get('forum'),
      registerNo: 'Baru Terdaftar',
      opposingParty: fd.get('opposingParty')
    });
    const newM = db.matters[db.matters.length - 1];
    appendToSheet('matters', [newM.id, newM.number, newM.title, newM.clientId, newM.practiceArea, newM.leadPartnerId, '', newM.billingType, newM.fixedFee, newM.estValue, newM.status, newM.openDate, '', newM.forum, newM.registerNo, newM.opposingParty, '-']);
    saveState(); closeModal(); render(); showToast('Perkara baru berhasil dibuka');
  });
}


function previewDocument(id) {
  const d = db.documents.find(x => x.id === id);
  if (!d) return;
  let bodyHtml = '';
  if (d.fileDataUrl) {
    const mime = (d.fileMime || '').toLowerCase();
    const isPdf = mime.includes('pdf') || (d.fileName || '').toLowerCase().endsWith('.pdf');
    const isImg = mime.startsWith('image/') || /\.(png|jpg|jpeg|webp|gif)$/i.test(d.fileName || '');
    if (isPdf) {
      bodyHtml = `<iframe src="${d.fileDataUrl}" class="w-full h-[65vh] rounded-lg border border-slate-200"></iframe>`;
    } else if (isImg) {
      bodyHtml = `<div class="bg-slate-50 p-3 rounded-lg border border-slate-200 flex justify-center"><img src="${d.fileDataUrl}" alt="${esc(d.title)}" class="max-h-[65vh] rounded shadow" /></div>`;
    } else {
      bodyHtml = `<div class="p-6 bg-slate-50 rounded-xl border border-slate-200 text-center space-y-2">
        <p class="text-sm font-semibold text-navy-900">${esc(d.fileName)}</p>
        <p class="text-xs text-slate-500">Pratinjau langsung tidak tersedia untuk format ini (${formatFileSize(d.fileSize) || 'File siap diunduh'}). Silakan klik tombol Unduh di bawah.</p>
      </div>`;
    }
  } else {
    bodyHtml = `<div class="p-5 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-800 space-y-1">
      <div class="font-semibold">File fisik belum diunggah</div>
      <p>Dokumen ini baru berisi metadata (${esc(d.fileName)}). Klik tombol <b>Edit / Upload</b> untuk mengunggah file PDF/DOCX/gambar agar bisa dilihat dan diunduh klien.</p>
    </div>`;
  }
  openModal(`Pratinjau — ${d.title}`, `
    <div class="space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 bg-slate-50 px-3 py-2 rounded-lg border border-slate-200">
        <span>No: <b class="text-slate-700">${esc(d.docNumber)}</b> · Versi <b>v${esc(d.version)}</b></span>
        <span>File: <b class="font-mono text-slate-700">${esc(d.fileName)}</b></span>
      </div>
      ${bodyHtml}
      <div class="flex justify-end gap-2 pt-2">
        <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-lg border border-slate-300 text-xs font-medium">Tutup</button>
        <button type="button" onclick="downloadDocument(${d.id})" class="px-4 py-2 rounded-lg bg-navy-700 hover:bg-navy-800 text-white text-xs font-medium inline-flex items-center gap-1.5"><i data-lucide="download" class="w-3.5 h-3.5"></i> Unduh File</button>
      </div>
    </div>
  `);
}

function downloadDocument(id) {
  const d = db.documents.find(x => x.id === id);
  if (!d) return;
  if (d.fileDataUrl) {
    const a = document.createElement('a');
    a.href = d.fileDataUrl;
    a.download = d.fileName || `${d.docNumber}.pdf`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    showToast(`Mengunduh ${d.fileName}...`);
  } else {
    showToast(`File fisik untuk ${d.docNumber} belum diunggah. Silakan upload via tombol Edit.`, 'error');
  }
}

function openAddDocModal() {
  openModal('Daftarkan & Upload Dokumen Hukum', `
    <form id="addDocForm" class="space-y-3">
      <div><label class="block text-xs font-medium mb-1">Perkara</label>
        <select name="matterId" class="w-full border border-slate-300 rounded-lg px-3 py-2">
          ${db.matters.map(m => `<option value="${m.id}">${esc(m.number)} — ${esc(m.title)}</option>`).join('')}
        </select>
      </div>
      <div><label class="block text-xs font-medium mb-1">Judul Dokumen</label><input name="title" required placeholder="Contoh: Surat Kuasa Khusus Revisi" class="w-full border border-slate-300 rounded-lg px-3 py-2" /></div>
      <div>
        <label class="block text-xs font-medium mb-1">Upload File Dokumen (PDF, DOCX, XLSX, Gambar · Maks 3,5 MB)</label>
        <input id="addDocFileInput" name="docFile" type="file" accept=".pdf,.doc,.docx,.xls,.xlsx,.png,.jpg,.jpeg,.txt" class="w-full text-xs border border-dashed border-navy-300 bg-navy-50/40 rounded-lg px-3 py-2 file:mr-3 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-navy-700 file:text-white hover:file:bg-navy-800 cursor-pointer" />
        <div id="addDocFileHint" class="text-[11px] text-slate-500 mt-1">Opsional — file yang diunggah dapat dilihat &amp; diunduh langsung oleh klien di Portal Klien.</div>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div><label class="block text-xs font-medium mb-1">Nama File</label><input id="addDocFileName" name="fileName" required placeholder="Dokumen_v1.pdf" class="w-full border border-slate-300 rounded-lg px-3 py-2" /></div>
        <div><label class="block text-xs font-medium mb-1">Kerahasiaan</label>
          <select name="confidentiality" class="w-full border border-slate-300 rounded-lg px-3 py-2">
            <option value="confidential">Rahasia</option><option value="strictly_confidential">Sangat Rahasia</option><option value="internal">Internal</option>
          </select>
        </div>
      </div>
      <label class="flex items-center gap-2 text-xs text-slate-700 bg-slate-50 px-3 py-2 rounded-lg border border-slate-200 cursor-pointer">
        <input type="checkbox" name="sharedToClient" checked class="rounded border-slate-300 text-navy-700 focus:ring-navy-600" />
        <span>Bagikan ke Portal Klien (Klien dapat melihat &amp; mengunduh dokumen ini)</span>
      </label>
      <div class="flex justify-end gap-2 pt-2">
        <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-lg border border-slate-300">Batal</button>
        <button type="submit" class="px-4 py-2 rounded-lg bg-navy-700 text-white font-medium">Simpan &amp; Upload</button>
      </div>
    </form>
  `);
  document.getElementById('addDocFileInput').addEventListener('change', ev => {
    const f = ev.target.files[0];
    if (f) {
      document.getElementById('addDocFileName').value = f.name;
      document.getElementById('addDocFileHint').textContent = `File dipilih: ${f.name} (${formatFileSize(f.size)})`;
    }
  });
  document.getElementById('addDocForm').addEventListener('submit', async e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const fileObj = document.getElementById('addDocFileInput').files[0];
    let uploaded = null;
    try {
      if (fileObj) uploaded = await readDocFileAsDataUrl(fileObj);
    } catch (err) {
      return showToast(err.message, 'error');
    }
    const nextId = Math.max(0, ...db.documents.map(d => d.id)) + 1;
    const conf = fd.get('confidentiality');
    const shared = !!fd.get('sharedToClient') && conf !== 'internal';
    const todayStr = new Date().toISOString().slice(0, 10);
    db.documents.push({
      id: nextId,
      matterId: Number(fd.get('matterId')),
      docNumber: `DOC-ACK-2026-000${nextId}`,
      title: fd.get('title'),
      category: 'lainnya',
      version: '1.0',
      date: todayStr,
      fileName: uploaded ? uploaded.fileName : fd.get('fileName'),
      fileMime: uploaded ? uploaded.fileMime : '',
      fileSize: uploaded ? uploaded.fileSize : 0,
      fileDataUrl: uploaded ? uploaded.fileDataUrl : '',
      confidentiality: conf,
      sharedToClient: shared,
      uploadedById: (getAuthUser() || { id: 1 }).id || 1
    });
    const newDoc = db.documents[db.documents.length - 1];
    appendToSheet('documents', [newDoc.id, newDoc.matterId, newDoc.docNumber, newDoc.title, newDoc.category, newDoc.version, newDoc.fileName, newDoc.confidentiality, newDoc.uploadedById]);
    saveState(); closeModal(); render(); showToast(uploaded ? 'Dokumen & file berhasil diunggah ke DMS' : 'Metadata dokumen terdaftar di DMS');
  });
}


function openEditMatterModal(id) {
  const m = db.matters.find(x => x.id === id);
  if (!m) return;
  openModal(`Edit Perkara — ${m.number}`, `
    <form id="editMatterForm" class="space-y-3">
      <div><label class="block text-xs font-medium mb-1">Judul Perkara</label><input name="title" value="${esc(m.title)}" required class="w-full border border-slate-300 rounded-lg px-3 py-2" /></div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div><label class="block text-xs font-medium mb-1">Status</label>
          <select name="status" class="w-full border border-slate-300 rounded-lg px-3 py-2">
            ${['intake','active','on_hold','closed_won'].map(st => `<option value="${st}" ${m.status===st?'selected':''}>${esc(statusLabel(st))}</option>`).join('')}
          </select>
        </div>
        <div><label class="block text-xs font-medium mb-1">Estimasi Nilai (IDR)</label><input name="estValue" type="number" value="${m.estValue}" required class="w-full border border-slate-300 rounded-lg px-3 py-2" /></div>
        <div><label class="block text-xs font-medium mb-1">Forum / Pengadilan</label><input name="forum" value="${esc(m.forum)}" required class="w-full border border-slate-300 rounded-lg px-3 py-2" /></div>
        <div><label class="block text-xs font-medium mb-1">No. Register</label><input name="registerNo" value="${esc(m.registerNo)}" class="w-full border border-slate-300 rounded-lg px-3 py-2" /></div>
      </div>
      <div class="flex justify-end gap-2 pt-2">
        <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-lg border border-slate-300">Batal</button>
        <button type="submit" class="px-4 py-2 rounded-lg bg-navy-700 text-white font-medium">Simpan Perubahan</button>
      </div>
    </form>
  `);
  document.getElementById('editMatterForm').addEventListener('submit', e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    m.title = fd.get('title');
    m.status = fd.get('status');
    m.estValue = Number(fd.get('estValue')) || 0;
    m.forum = fd.get('forum');
    m.registerNo = fd.get('registerNo');
    saveState(); closeModal(); render(); showToast('Perkara berhasil diperbarui');
  });
}


function openEditDocModal(id) {
  const d = db.documents.find(x => x.id === id);
  if (!d) return;
  openModal(`Edit & Upload Dokumen — ${d.docNumber}`, `
    <form id="editDocForm" class="space-y-3">
      <div><label class="block text-xs font-medium mb-1">Judul Dokumen</label><input name="title" value="${esc(d.title)}" required class="w-full border border-slate-300 rounded-lg px-3 py-2" /></div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div><label class="block text-xs font-medium mb-1">Versi</label><input name="version" value="${esc(d.version)}" required class="w-full border border-slate-300 rounded-lg px-3 py-2" /></div>
        <div><label class="block text-xs font-medium mb-1">Kerahasiaan</label>
          <select name="confidentiality" class="w-full border border-slate-300 rounded-lg px-3 py-2">
            ${['internal','confidential','strictly_confidential'].map(cf => `<option value="${cf}" ${d.confidentiality===cf?'selected':''}>${esc(statusLabel(cf))}</option>`).join('')}
          </select>
        </div>
      </div>
      <div class="p-3 rounded-lg border border-slate-200 bg-slate-50 space-y-2">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="text-xs font-semibold text-slate-700">File Saat Ini: <span class="font-mono font-normal text-navy-700">${esc(d.fileName)}</span></span>
          ${d.fileDataUrl ? `<div class="flex gap-1.5">
            <button type="button" onclick="previewDocument(${d.id})" class="px-2 py-1 text-[11px] rounded bg-sky-100 text-sky-800 font-medium hover:bg-sky-200">Lihat</button>
            <button type="button" onclick="downloadDocument(${d.id})" class="px-2 py-1 text-[11px] rounded bg-emerald-100 text-emerald-800 font-medium hover:bg-emerald-200">Unduh</button>
          </div>` : `<span class="text-[11px] text-amber-700 bg-amber-100 px-2 py-0.5 rounded">Belum ada file fisik</span>`}
        </div>
        <div>
          <label class="block text-xs font-medium mb-1 text-slate-700">Upload / Ganti File Dokumen (PDF, DOCX, XLSX, Gambar · Maks 3,5 MB)</label>
          <input id="editDocFileInput" name="docFile" type="file" accept=".pdf,.doc,.docx,.xls,.xlsx,.png,.jpg,.jpeg,.txt" class="w-full text-xs border border-dashed border-navy-300 bg-white rounded-lg px-3 py-2 file:mr-3 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-navy-700 file:text-white hover:file:bg-navy-800 cursor-pointer" />
          <div id="editDocFileHint" class="text-[11px] text-slate-500 mt-1">Biarkan kosong jika tidak ingin mengganti file.</div>
        </div>
      </div>
      <label class="flex items-center gap-2 text-xs text-slate-700 bg-slate-50 px-3 py-2 rounded-lg border border-slate-200 cursor-pointer">
        <input type="checkbox" name="sharedToClient" ${d.sharedToClient !== false && d.confidentiality !== 'internal' ? 'checked' : ''} class="rounded border-slate-300 text-navy-700 focus:ring-navy-600" />
        <span>Bagikan ke Portal Klien (Klien dapat melihat &amp; mengunduh dokumen ini)</span>
      </label>
      <div class="flex justify-end gap-2 pt-2">
        <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-lg border border-slate-300">Batal</button>
        <button type="submit" class="px-4 py-2 rounded-lg bg-navy-700 text-white font-medium">Simpan</button>
      </div>
    </form>
  `);
  document.getElementById('editDocFileInput').addEventListener('change', ev => {
    const f = ev.target.files[0];
    if (f) {
      document.getElementById('editDocFileHint').textContent = `File baru dipilih: ${f.name} (${formatFileSize(f.size)})`;
    }
  });
  document.getElementById('editDocForm').addEventListener('submit', async e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const fileObj = document.getElementById('editDocFileInput').files[0];
    if (fileObj) {
      try {
        const uploaded = await readDocFileAsDataUrl(fileObj);
        d.fileName = uploaded.fileName;
        d.fileMime = uploaded.fileMime;
        d.fileSize = uploaded.fileSize;
        d.fileDataUrl = uploaded.fileDataUrl;
        d.date = new Date().toISOString().slice(0, 10);
      } catch (err) {
        return showToast(err.message, 'error');
      }
    }
    d.title = fd.get('title');
    d.version = fd.get('version');
    d.confidentiality = fd.get('confidentiality');
    d.sharedToClient = !!fd.get('sharedToClient') && d.confidentiality !== 'internal';
    saveState(); closeModal(); render(); showToast(fileObj ? 'Dokumen & file berhasil diperbarui' : 'Metadata dokumen diperbarui');
  });
}

// --- Event Listeners ---
