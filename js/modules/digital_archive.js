// ============================================================================
// MODUL ARSIP DIGITAL KANTOR HUKUM MULTI-FORMAT (js/modules/digital_archive.js)
// Mendukung PDF, Word, Excel, PowerPoint, Gambar, Audio, Video, ZIP & Cloud Link
// Tersinkronisasi langsung dengan Portal Klien
// ============================================================================

const ARCHIVE_CATEGORIES = [
  { id: 'akta_korporasi', label: 'Akta & Legalitas Korporasi' },
  { id: 'surat_kuasa_kontrak', label: 'Surat Kuasa & Kontrak' },
  { id: 'berkas_litigasi', label: 'Berkas Litigasi & Putusan' },
  { id: 'alat_bukti_media', label: 'Alat Bukti, Foto & Rekaman' },
  { id: 'somasi_korespondensi', label: 'Somasi & Korespondensi' },
  { id: 'legal_opinion_ldd', label: 'Legal Opinion & LDD' },
  { id: 'keuangan_pajak', label: 'Keuangan, Pajak & PNBP' },
  { id: 'hki_pertanahan', label: 'Arsip HKI & Pertanahan' }
];

let archiveFilterCat = 'all';
let archiveFilterAccess = 'all'; // all | client | internal
let archiveFilterMatter = 'all';
let archiveSearch = '';

function getArchiveCatLabel(catId) {
  const found = ARCHIVE_CATEGORIES.find(c => c.id === catId);
  if (found) return found.label;
  const legacyMap = {
    surat_kuasa: 'Surat Kuasa & Kontrak',
    gugatan_permohonan: 'Berkas Litigasi & Putusan',
    legal_opinion: 'Legal Opinion & LDD',
    kontrak_perjanjian: 'Surat Kuasa & Kontrak'
  };
  return legacyMap[catId] || 'Arsip Umum';
}

function getFileFormatBadge(fileName) {
  const ext = String(fileName || '').split('.').pop().toLowerCase();
  if (['pdf'].includes(ext)) return { label: 'PDF', cls: 'bg-rose-50 text-rose-700 border-rose-200' };
  if (['doc', 'docx'].includes(ext)) return { label: ext.toUpperCase(), cls: 'bg-sky-50 text-sky-700 border-sky-200' };
  if (['xls', 'xlsx', 'csv'].includes(ext)) return { label: ext.toUpperCase(), cls: 'bg-emerald-50 text-emerald-700 border-emerald-200' };
  if (['ppt', 'pptx'].includes(ext)) return { label: ext.toUpperCase(), cls: 'bg-orange-50 text-orange-700 border-orange-200' };
  if (['jpg', 'jpeg', 'png', 'webp', 'gif'].includes(ext)) return { label: 'IMG', cls: 'bg-purple-50 text-purple-700 border-purple-200' };
  if (['mp3', 'wav', 'm4a', 'ogg'].includes(ext)) return { label: 'AUDIO', cls: 'bg-amber-50 text-amber-800 border-amber-200' };
  if (['mp4', 'mov', 'webm'].includes(ext)) return { label: 'VIDEO', cls: 'bg-indigo-50 text-indigo-700 border-indigo-200' };
  if (['zip', 'rar', '7z'].includes(ext)) return { label: 'ZIP', cls: 'bg-slate-100 text-slate-700 border-slate-300' };
  return { label: ext ? ext.toUpperCase() : 'FILE', cls: 'bg-slate-100 text-slate-700 border-slate-200' };
}

function getFilteredArchiveDocs() {
  const q = archiveSearch.trim().toLowerCase();
  return (db.documents || []).filter(d => {
    const isClientShared = d.sharedToClient !== false && d.confidentiality !== 'internal';
    if (archiveFilterAccess === 'client' && !isClientShared) return false;
    if (archiveFilterAccess === 'internal' && isClientShared) return false;
    if (archiveFilterMatter !== 'all' && String(d.matterId) !== String(archiveFilterMatter)) return false;
    if (archiveFilterCat !== 'all') {
      const catLabel = getArchiveCatLabel(d.category);
      const targetLabel = getArchiveCatLabel(archiveFilterCat);
      if (d.category !== archiveFilterCat && catLabel !== targetLabel) return false;
    }
    if (q) {
      const m = getMatter(d.matterId);
      const c = getClient(m.clientId);
      const hay = `${d.docNumber} ${d.title} ${d.fileName} ${m.number} ${m.title} ${c.name} ${getArchiveCatLabel(d.category)}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

function renderDigitalArchive() {
  const allDocs = db.documents || [];
  const sharedCount = allDocs.filter(d => d.sharedToClient !== false && d.confidentiality !== 'internal').length;
  const internalCount = allDocs.length - sharedCount;
  const withFileCount = allDocs.filter(d => d.fileDataUrl || d.cloudUrl).length;
  const filtered = getFilteredArchiveDocs();

  return `
    <div class="space-y-5">
      <!-- Header & KPI Arsip -->
      <div class="bg-gradient-to-r from-navy-900 via-navy-800 to-slate-900 rounded-2xl p-5 sm:p-6 text-white shadow-md">
        <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <div class="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-400/20 border border-emerald-300/30 text-emerald-200 text-[11px] font-semibold mb-2">
              <i data-lucide="folder-check" class="w-3.5 h-3.5"></i> MANAJEMEN · ADVOKAT · PORTAL KLIEN
            </div>
            <h2 class="text-lg sm:text-xl font-bold tracking-tight">Arsip Digital Terpadu Kantor Hukum</h2>
            <p class="text-xs sm:text-sm text-slate-300 mt-1">
              Unggah &amp; kelola multi-format (PDF, Word, Excel, PowerPoint, Foto/Scan, Audio, Video, ZIP) agar Manajemen, Advokat &amp; Klien selalu sinkron.
            </p>
          </div>
          <button type="button" onclick="openUploadArchiveModal()" class="shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-navy-950 text-xs font-bold shadow-sm transition">
            <i data-lucide="upload-cloud" class="w-4 h-4"></i> Upload Arsip Digital
          </button>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5 pt-4 border-t border-white/10 text-xs">
          <div class="bg-white/10 rounded-xl p-3">
            <div class="text-slate-300">Total Arsip Terdaftar</div>
            <div class="text-lg font-bold text-white mt-0.5">${allDocs.length} Berkas</div>
          </div>
          <div class="bg-white/10 rounded-xl p-3">
            <div class="text-slate-300">Tersedia di Portal Klien</div>
            <div class="text-lg font-bold text-sky-300 mt-0.5">${sharedCount} Berkas</div>
          </div>
          <div class="bg-white/10 rounded-xl p-3">
            <div class="text-slate-300">Khusus Internal Firma</div>
            <div class="text-lg font-bold text-amber-300 mt-0.5">${internalCount} Berkas</div>
          </div>
          <div class="bg-white/10 rounded-xl p-3">
            <div class="text-slate-300">File Siap Unduh / Cloud</div>
            <div class="text-lg font-bold text-emerald-300 mt-0.5">${withFileCount} Berkas</div>
          </div>
        </div>
      </div>

      <!-- Filter & Pencarian -->
      <div class="bg-white rounded-xl border border-slate-200 shadow-xs p-4 space-y-3">
        <div class="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
          <div class="sm:col-span-2">
            <input id="archiveSearchInput" type="text" value="${esc(archiveSearch)}" oninput="archiveSearch=this.value; updateArchiveTableOnly();" placeholder="Cari judul arsip, nomor dokumen, nama file, perkara, atau klien..." class="w-full px-3.5 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-navy-600" />
          </div>
          <select onchange="archiveFilterMatter=this.value; render();" class="px-3 py-2 border border-slate-300 rounded-lg bg-white">
            <option value="all">Semua Perkara &amp; Klien</option>
            ${(db.matters || []).map(m => `<option value="${m.id}" ${String(archiveFilterMatter) === String(m.id) ? 'selected' : ''}>${esc(m.number)} — ${esc(getClient(m.clientId).name)}</option>`).join('')}
          </select>
          <select onchange="archiveFilterAccess=this.value; render();" class="px-3 py-2 border border-slate-300 rounded-lg bg-white">
            <option value="all" ${archiveFilterAccess === 'all' ? 'selected' : ''}>Semua Akses (Internal &amp; Klien)</option>
            <option value="client" ${archiveFilterAccess === 'client' ? 'selected' : ''}>Dibagikan ke Portal Klien</option>
            <option value="internal" ${archiveFilterAccess === 'internal' ? 'selected' : ''}>Khusus Internal / Lawyer</option>
          </select>
        </div>

        <div class="flex flex-wrap gap-1.5 pt-1">
          <button type="button" onclick="archiveFilterCat='all'; render();" class="px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition ${archiveFilterCat === 'all' ? 'bg-navy-800 text-white border-navy-800' : 'bg-slate-50 text-slate-700 border-slate-200'}">Semua Kategori</button>
          ${ARCHIVE_CATEGORIES.map(c => `
            <button type="button" onclick="archiveFilterCat='${c.id}'; render();" class="px-2.5 py-1 rounded-lg text-[11px] font-medium border transition ${archiveFilterCat === c.id ? 'bg-navy-800 text-white border-navy-800' : 'bg-white text-slate-700 border-slate-200 hover:border-navy-400'}">
              ${esc(c.label)}
            </button>
          `).join('')}
        </div>
      </div>

      <!-- Tabel Arsip Digital -->
      <div class="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-sm text-left">
            <thead class="bg-slate-50 text-xs uppercase text-slate-500 border-b border-slate-200">
              <tr>
                <th class="px-4 py-3">No. Arsip &amp; Format</th>
                <th class="px-4 py-3">Judul &amp; Kategori Hukum</th>
                <th class="px-4 py-3">Perkara &amp; Klien</th>
                <th class="px-4 py-3">Akses &amp; Kerahasiaan</th>
                <th class="px-4 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody id="archiveTableBody" class="divide-y divide-slate-100">
              ${renderArchiveRowsHtml(filtered)}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

function renderArchiveRowsHtml(rows) {
  if (!rows || rows.length === 0) {
    return `<tr><td colspan="5" class="px-4 py-8 text-center text-sm text-slate-400">Belum ada arsip digital yang cocok dengan filter ini.</td></tr>`;
  }
  return rows.map(d => {
    const m = getMatter(d.matterId);
    const c = getClient(m.clientId);
    const fmt = getFileFormatBadge(d.fileName);
    const isClientShared = d.sharedToClient !== false && d.confidentiality !== 'internal';
    const uploader = getLawyer(d.uploadedById).name;
    return `
      <tr class="hover:bg-slate-50/70">
        <td class="px-4 py-3 align-top">
          <div class="font-mono text-xs font-semibold text-navy-800">${esc(d.docNumber)}</div>
          <div class="flex items-center gap-1.5 mt-1">
            <span class="px-1.5 py-0.5 rounded border text-[10px] font-bold ${fmt.cls}">${esc(fmt.label)}</span>
            <span class="text-[11px] text-slate-500">v${esc(d.version || '1.0')}</span>
          </div>
        </td>
        <td class="px-4 py-3 align-top">
          <div class="font-semibold text-slate-900">${esc(d.title)}</div>
          <div class="text-xs text-slate-500 mt-0.5">${esc(getArchiveCatLabel(d.category))}</div>
          <div class="text-[11px] font-mono text-slate-400 mt-0.5 flex flex-wrap items-center gap-1.5">
            <span>${esc(d.fileName)}</span>
            ${d.fileDataUrl ? `<span class="px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 font-sans text-[10px] font-medium">File Tersedia${d.fileSize ? ' · ' + formatFileSize(d.fileSize) : ''}</span>` : ''}
            ${d.cloudUrl ? `<a href="${esc(d.cloudUrl)}" target="_blank" rel="noopener noreferrer" class="px-1.5 py-0.5 rounded bg-sky-50 text-sky-700 border border-sky-200 font-sans text-[10px] font-semibold hover:underline">Link Cloud ↗</a>` : ''}
          </div>
        </td>
        <td class="px-4 py-3 align-top text-xs">
          <div class="font-mono font-semibold text-navy-700">${esc(m.number)}</div>
          <div class="text-slate-700 font-medium">${esc(c.name)}</div>
          <div class="text-[11px] text-slate-400">Pengunggah: ${esc(uploader)}</div>
        </td>
        <td class="px-4 py-3 align-top space-y-1">
          <div>${statusBadge(d.confidentiality)}</div>
          <div>
            ${isClientShared
              ? `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-sky-50 text-sky-700 border border-sky-200 text-[10px] font-semibold">Tampil di Portal Klien</span>`
              : `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 text-[10px] font-semibold">Khusus Internal Firma</span>`}
          </div>
        </td>
        <td class="px-4 py-3 align-top text-right whitespace-nowrap">
          <button type="button" onclick="toggleArchiveClientShare(${d.id})" class="p-1.5 rounded ${isClientShared ? 'text-sky-700 hover:bg-sky-50' : 'text-slate-400 hover:bg-slate-100'}" title="${isClientShared ? 'Sembunyikan dari Klien' : 'Bagikan ke Portal Klien'}">
            <i data-lucide="share-2" class="w-3.5 h-3.5"></i>
          </button>
          <button type="button" onclick="previewDocument(${d.id})" class="p-1.5 rounded text-sky-700 hover:bg-sky-50" title="Lihat / Pratinjau"><i data-lucide="eye" class="w-3.5 h-3.5"></i></button>
          <button type="button" onclick="downloadDocument(${d.id})" class="p-1.5 rounded text-emerald-700 hover:bg-emerald-50" title="Unduh Berkas"><i data-lucide="download" class="w-3.5 h-3.5"></i></button>
          <button type="button" onclick="openEditDocModal(${d.id})" class="p-1.5 rounded text-navy-700 hover:bg-navy-50" title="Edit / Ganti File"><i data-lucide="pencil" class="w-3.5 h-3.5"></i></button>
          <button type="button" onclick="confirmDeleteRecord('documents', ${d.id}, '${esc(d.docNumber)}')" class="p-1.5 rounded text-rose-600 hover:bg-rose-50" title="Hapus"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
        </td>
      </tr>
    `;
  }).join('');
}

function updateArchiveTableOnly() {
  const body = document.getElementById('archiveTableBody');
  if (!body) return;
  body.innerHTML = renderArchiveRowsHtml(getFilteredArchiveDocs());
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

function toggleArchiveClientShare(id) {
  const doc = db.documents.find(x => x.id === id);
  if (!doc) return;
  doc.sharedToClient = !(doc.sharedToClient !== false && doc.confidentiality !== 'internal');
  if (doc.sharedToClient && doc.confidentiality === 'internal') doc.confidentiality = 'confidential';
  saveState();
  render();
  showToast(doc.sharedToClient ? `Arsip "${doc.title}" kini tampil di Portal Klien` : `Arsip "${doc.title}" diubah menjadi Khusus Internal`);
}

function openUploadArchiveModal() {
  const nextNum = Math.max(0, ...db.documents.map(d => d.id)) + 1;
  const defaultNo = `ARS-ACK-${new Date().getFullYear()}-${String(nextNum).padStart(4, '0')}`;
  openModal('Upload Arsip Digital Multi-Format', `
    <form id="uploadArchiveForm" class="space-y-3 text-xs">
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label class="block font-medium mb-1">Nomor Arsip</label>
          <input name="docNumber" value="${defaultNo}" required class="w-full border border-slate-300 rounded-lg px-3 py-2 font-mono" />
        </div>
        <div>
          <label class="block font-medium mb-1">Perkara &amp; Klien Terkait</label>
          <select name="matterId" class="w-full border border-slate-300 rounded-lg px-3 py-2 bg-white">
            ${(db.matters || []).map(m => `<option value="${m.id}">${esc(m.number)} — ${esc(getClient(m.clientId).name)}</option>`).join('')}
          </select>
        </div>
      </div>

      <div>
        <label class="block font-medium mb-1">Judul Dokumen / Berkas Arsip</label>
        <input name="title" required placeholder="Mis. Akta Pendirian PT, Gugatan Final, Rekaman Mediasi, Bukti Transfer..." class="w-full border border-slate-300 rounded-lg px-3 py-2" />
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div>
          <label class="block font-medium mb-1">Kategori Arsip Hukum</label>
          <select name="category" class="w-full border border-slate-300 rounded-lg px-3 py-2 bg-white">
            ${ARCHIVE_CATEGORIES.map(c => `<option value="${c.id}">${esc(c.label)}</option>`).join('')}
          </select>
        </div>
        <div>
          <label class="block font-medium mb-1">Versi</label>
          <input name="version" value="1.0" required class="w-full border border-slate-300 rounded-lg px-3 py-2" />
        </div>
        <div>
          <label class="block font-medium mb-1">Tingkat Kerahasiaan</label>
          <select name="confidentiality" class="w-full border border-slate-300 rounded-lg px-3 py-2 bg-white">
            <option value="confidential">Confidential (Terbatas)</option>
            <option value="strictly_confidential">Strictly Confidential</option>
            <option value="internal">Internal Only (Tidak ke Klien)</option>
          </select>
        </div>
      </div>

      <div class="p-3.5 rounded-xl bg-slate-50 border-2 border-dashed border-navy-300 space-y-2">
        <label class="block font-bold text-navy-900">Pilih File Multi-Format (PDF, Word, Excel, PPT, Foto, Audio, Video, ZIP)</label>
        <input id="archiveFileInput" name="docFile" type="file" accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.csv,.jpg,.jpeg,.png,.webp,.mp3,.wav,.m4a,.mp4,.mov,.zip,.rar" class="w-full text-xs text-slate-700 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-navy-700 file:text-white hover:file:bg-navy-800" />
        <p class="text-[11px] text-slate-500">Maks. 3,5 MB untuk penyimpanan langsung di aplikasi. Untuk file video/bundel lebih besar, tempel tautan Google Drive di bawah ini.</p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label class="block font-medium mb-1">Nama File (Otomatis / Manual)</label>
          <input id="archiveFileNameInput" name="fileName" placeholder="Otomatis terisi saat pilih file..." class="w-full border border-slate-300 rounded-lg px-3 py-2 font-mono" />
        </div>
        <div>
          <label class="block font-medium mb-1">Tautan Google Drive / Cloud (Opsional)</label>
          <input name="cloudUrl" type="url" placeholder="https://drive.google.com/..." class="w-full border border-slate-300 rounded-lg px-3 py-2" />
        </div>
      </div>

      <label class="flex items-center gap-2 p-2.5 rounded-lg bg-sky-50 border border-sky-200 cursor-pointer">
        <input type="checkbox" name="sharedToClient" checked class="rounded border-slate-300 text-navy-700" />
        <span class="font-medium text-sky-900">Tampilkan &amp; bagikan arsip ini ke <b>Portal Klien</b> (agar klien dapat melihat &amp; mengunduh)</span>
      </label>

      <div class="flex justify-end gap-2 pt-2">
        <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-lg border border-slate-300">Batal</button>
        <button type="submit" class="px-4 py-2 rounded-lg bg-navy-700 hover:bg-navy-800 text-white font-semibold">Simpan &amp; Publikasikan Arsip</button>
      </div>
    </form>
  `);

  document.getElementById('archiveFileInput').addEventListener('change', e => {
    const f = e.target.files && e.target.files[0];
    if (f) document.getElementById('archiveFileNameInput').value = f.name;
  });

  document.getElementById('uploadArchiveForm').addEventListener('submit', async e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const fileObj = document.getElementById('archiveFileInput').files[0];
    let filePayload = null;
    if (fileObj) {
      try {
        filePayload = await readDocFileAsDataUrl(fileObj);
      } catch (err) {
        return showToast(err.message, 'error');
      }
    }
    const nextId = Math.max(0, ...db.documents.map(d => d.id)) + 1;
    const conf = fd.get('confidentiality');
    const shared = fd.get('sharedToClient') === 'on' && conf !== 'internal';
    const user = (typeof getAuthUser === 'function' && getAuthUser()) || { staffId: 1 };
    const newDoc = {
      id: nextId,
      matterId: Number(fd.get('matterId')),
      docNumber: fd.get('docNumber').trim(),
      title: fd.get('title').trim(),
      category: fd.get('category'),
      version: fd.get('version').trim() || '1.0',
      fileName: (filePayload?.fileName || fd.get('fileName') || 'Arsip_Hukum.pdf').trim(),
      fileMime: filePayload?.fileMime || '',
      fileSize: filePayload?.fileSize || 0,
      fileDataUrl: filePayload?.fileDataUrl || '',
      cloudUrl: (fd.get('cloudUrl') || '').trim(),
      confidentiality: conf,
      sharedToClient: shared,
      uploadedById: user.staffId || 1,
      date: new Date().toISOString().slice(0, 10)
    };
    db.documents.unshift(newDoc);
    appendToSheet('documents', [newDoc.id, newDoc.matterId, newDoc.docNumber, newDoc.title, newDoc.category, newDoc.version, newDoc.fileName, newDoc.confidentiality, newDoc.uploadedById]);
    saveState();
    closeModal();
    render();
    showToast(`Arsip "${newDoc.title}" berhasil disimpan${shared ? ' & dibagikan ke Portal Klien' : ''}`);
  });
}
